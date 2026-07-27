import { cookies } from "next/headers";
import { ensureSchema, getD1, mapUser } from "./db";
import type { AppUser, Role } from "./types";

export const SESSION_COOKIE = "almerio_session";

export async function currentUser(): Promise<AppUser | null> {
  await ensureSchema();
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;
  if (!token) return null;
  const row = await getD1().prepare(`SELECT u.id,u.username,u.display_name,u.role,u.active
    FROM sessions s JOIN users u ON u.id=s.user_id
    WHERE s.token=? AND s.expires_at > ? AND u.active=1`)
    .bind(token, new Date().toISOString())
    .first<Record<string, unknown>>();
  return row ? mapUser(row) : null;
}

export async function requireUser(role?: Role) {
  const user = await currentUser();
  if (!user) throw new Response("Unauthorized", { status: 401 });
  if (role && user.role !== role) throw new Response("Forbidden", { status: 403 });
  return user;
}

export function unauthorizedResponse(error: unknown) {
  if (error instanceof Response) return error;
  const message = error instanceof Error ? error.message : "Unexpected error";
  return Response.json({ error: message }, { status: 500 });
}
