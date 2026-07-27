import { requireUser, unauthorizedResponse } from "../../../lib/auth";
import { appendAudit, ensureSchema, getD1, hashPassword, makeSalt, mapUser } from "../../../lib/db";
import type { Role } from "../../../lib/types";

function clean(input: unknown) {
  return typeof input === "string" ? input.trim() : "";
}

export async function POST(request: Request) {
  try {
    await ensureSchema();
    const admin = await requireUser("Admin");
    const input = (await request.json()) as {
      username?: string;
      displayName?: string;
      role?: Role;
      password?: string;
    };
    const username = clean(input.username).toLowerCase();
    const displayName = clean(input.displayName);
    const password = input.password ?? "";
    const role: Role = input.role === "Admin" ? "Admin" : "Account";
    if (!/^[a-z0-9._-]{3,30}$/.test(username) || displayName.length < 2 || password.length < 6) {
      return Response.json({ error: "Use a valid username, display name, and password of at least 6 characters." }, { status: 400 });
    }
    const salt = makeSalt();
    const row = await getD1().prepare(`INSERT INTO users
      (username,display_name,role,password_salt,password_hash) VALUES (?,?,?,?,?)
      RETURNING id,username,display_name,role,active`)
      .bind(username, displayName, role, salt, await hashPassword(password, salt))
      .first<Record<string, unknown>>();
    if (!row) throw new Error("User could not be created.");
    const user = mapUser(row);
    await appendAudit(admin, "USER_CREATED", "user", String(user.id), `${user.username} added as ${user.role}`);
    return Response.json({ user }, { status: 201 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "";
    if (message.includes("UNIQUE")) return Response.json({ error: "That username already exists." }, { status: 409 });
    return unauthorizedResponse(error);
  }
}

export async function PATCH(request: Request) {
  try {
    await ensureSchema();
    const admin = await requireUser("Admin");
    const input = (await request.json()) as {
      id?: number;
      username?: string;
      displayName?: string;
      role?: Role;
      active?: boolean;
      password?: string;
    };
    if (!input.id) return Response.json({ error: "A user is required." }, { status: 400 });
    if (input.id === admin.id && input.active === false) {
      return Response.json({ error: "You cannot deactivate your current administrator account." }, { status: 400 });
    }
    if (input.id === admin.id && input.role === "Account") {
      return Response.json({ error: "You cannot remove the Admin role from your current account." }, { status: 400 });
    }
    const existing = await getD1().prepare("SELECT * FROM users WHERE id=?").bind(input.id).first<Record<string, unknown>>();
    if (!existing) return Response.json({ error: "User not found." }, { status: 404 });
    const username = input.username === undefined ? String(existing.username) : clean(input.username).toLowerCase();
    const displayName = clean(input.displayName) || String(existing.display_name);
    if (!/^[a-z0-9._-]{3,30}$/.test(username) || displayName.length < 2) {
      return Response.json({ error: "Use a valid username and a display name of at least 2 characters." }, { status: 400 });
    }
    const role: Role = input.role === "Admin" ? "Admin" : input.role === "Account" ? "Account" : String(existing.role) as Role;
    const active = input.active === undefined ? Boolean(existing.active) : input.active;
    let salt = String(existing.password_salt);
    let passwordHash = String(existing.password_hash);
    if (input.password) {
      if (input.password.length < 6) return Response.json({ error: "Password must contain at least 6 characters." }, { status: 400 });
      salt = makeSalt();
      passwordHash = await hashPassword(input.password, salt);
    }
    const row = await getD1().prepare(`UPDATE users SET username=?,display_name=?,role=?,active=?,password_salt=?,password_hash=?,updated_at=?
      WHERE id=? RETURNING id,username,display_name,role,active`)
      .bind(username, displayName, role, active ? 1 : 0, salt, passwordHash, new Date().toISOString(), input.id)
      .first<Record<string, unknown>>();
    if (!row) throw new Error("User could not be updated.");
    const user = mapUser(row);
    await appendAudit(
      admin,
      "USER_UPDATED",
      "user",
      String(user.id),
      `${user.username} updated · ${user.role} · ${user.active ? "Active" : "Inactive"}${input.password ? " · password reset" : ""}`,
    );
    return Response.json({ user });
  } catch (error) {
    const message = error instanceof Error ? error.message : "";
    if (message.includes("UNIQUE")) return Response.json({ error: "That username already exists." }, { status: 409 });
    return unauthorizedResponse(error);
  }
}
