import { requireUser, unauthorizedResponse } from "../../../lib/auth";
import { ensureSchema, getD1, mapBill, mapPaymentHistory, mapUser } from "../../../lib/db";

export async function GET() {
  try {
    await ensureSchema();
    const user = await requireUser();
    const db = getD1();
    const [billResult, historyResult, auditResult, userResult] = await Promise.all([
      db.prepare("SELECT * FROM bills ORDER BY date DESC,id DESC").all<Record<string, unknown>>(),
      db.prepare("SELECT * FROM payment_history ORDER BY payment_date DESC,created_at DESC,id DESC").all<Record<string, unknown>>(),
      user.role === "Admin"
        ? db.prepare("SELECT * FROM audit_logs ORDER BY id DESC LIMIT 250").all<Record<string, unknown>>()
        : Promise.resolve({ results: [] as Record<string, unknown>[] }),
      user.role === "Admin"
        ? db.prepare("SELECT id,username,display_name,role,active FROM users ORDER BY role,display_name").all<Record<string, unknown>>()
        : Promise.resolve({ results: [] as Record<string, unknown>[] }),
    ]);
    const bills = billResult.results.map(mapBill);
    const maxSerial = bills.reduce((max: number, bill) => {
      const parsed = Number(bill.serialNumber.replace(/\D/g, ""));
      return Number.isFinite(parsed) ? Math.max(max, parsed) : max;
    }, 0);
    return Response.json({
      user,
      bills,
      paymentHistory: historyResult.results.map(mapPaymentHistory),
      audit: auditResult.results.map((row: Record<string, unknown>) => ({
        id: Number(row.id),
        username: String(row.username),
        role: String(row.role),
        action: String(row.action),
        entityType: String(row.entity_type),
        entityId: String(row.entity_id),
        details: String(row.details),
        previousHash: String(row.previous_hash),
        hash: String(row.hash),
        createdAt: String(row.created_at),
      })),
      users: userResult.results.map(mapUser),
      nextSerial: `ALM-${String(maxSerial + 1).padStart(4, "0")}`,
    });
  } catch (error) {
    return unauthorizedResponse(error);
  }
}
