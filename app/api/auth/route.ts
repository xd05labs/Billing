import { cookies } from "next/headers";
import { appendAudit, ensureSchema, getD1, hashPassword, mapUser } from "../../../lib/db";
import { currentUser, SESSION_COOKIE, unauthorizedResponse } from "../../../lib/auth";

export async function POST(request: Request) {
  try {
    await ensureSchema();
    const body = (await request.json()) as { username?: string; password?: string };
    const username = body.username?.trim().toLowerCase() ?? "";
    const row = await getD1().prepare(`SELECT id,username,display_name,role,active,password_salt,password_hash
      FROM users WHERE username=? AND active=1`).bind(username).first<Record<string, unknown>>();

    if (!row || (await hashPassword(body.password ?? "", String(row.password_salt))) !== row.password_hash) {
      return Response.json({ error: "Incorrect username or password." }, { status: 401 });
    }

    const token = `${crypto.randomUUID()}${crypto.randomUUID()}`.replaceAll("-", "");
    const expires = new Date(Date.now() + 12 * 60 * 60 * 1000);
    await getD1().prepare("INSERT INTO sessions (token,user_id,expires_at) VALUES (?,?,?)")
      .bind(token, row.id, expires.toISOString()).run();
    const cookieStore = await cookies();
    cookieStore.set(SESSION_COOKIE, token, {
      httpOnly: true,
      sameSite: "strict",
      path: "/",
      expires,
    });

    const user = mapUser(row);
    await appendAudit(user, "SIGN_IN", "session", token.slice(0, 8), "Signed in to the local billing system");
    return Response.json({ user });
  } catch (error) {
    return unauthorizedResponse(error);
  }
}

export async function DELETE() {
  try {
    const user = await currentUser();
    const cookieStore = await cookies();
    const token = cookieStore.get(SESSION_COOKIE)?.value;
    if (token) {
      if (user) await appendAudit(user, "SIGN_OUT", "session", token.slice(0, 8), "Signed out");
      await getD1().prepare("DELETE FROM sessions WHERE token=?").bind(token).run();
    }
    cookieStore.set(SESSION_COOKIE, "", { httpOnly: true, sameSite: "strict", path: "/", maxAge: 0 });
    return Response.json({ ok: true });
  } catch (error) {
    return unauthorizedResponse(error);
  }
}
