import { env } from "cloudflare:workers";
import type { AppUser, Bill, PaymentHistory, Role } from "./types";

type RuntimeEnv = {
  DB: D1Database;
};

function runtime() {
  const runtimeEnv = env as unknown as RuntimeEnv;
  if (!runtimeEnv.DB) throw new Error("Local billing database is unavailable.");
  return runtimeEnv.DB;
}

let schemaReady: Promise<void> | null = null;

function bytesToHex(bytes: ArrayBuffer) {
  return [...new Uint8Array(bytes)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

export async function hashText(value: string) {
  return bytesToHex(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value)));
}

export async function hashPassword(password: string, salt: string) {
  return hashText(`${salt}:${password}:almerio-local-billing`);
}

export function makeSalt() {
  return crypto.randomUUID().replaceAll("-", "");
}

async function createSchema() {
  const db = runtime();
  await db.batch([
    db.prepare(`CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT NOT NULL UNIQUE,
      display_name TEXT NOT NULL,
      role TEXT NOT NULL CHECK(role IN ('Admin','Account')),
      password_salt TEXT NOT NULL,
      password_hash TEXT NOT NULL,
      active INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    )`),
    db.prepare(`CREATE TABLE IF NOT EXISTS bills (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      serial_number TEXT NOT NULL UNIQUE,
      date TEXT NOT NULL,
      bill_number TEXT NOT NULL,
      party_name TEXT NOT NULL,
      gst_number TEXT NOT NULL DEFAULT '',
      major_item TEXT NOT NULL,
      category TEXT NOT NULL,
      area TEXT NOT NULL,
      state_code TEXT NOT NULL,
      base_price REAL NOT NULL,
      gst_percent REAL NOT NULL,
      gst_amount REAL NOT NULL,
      tds_type TEXT NOT NULL CHECK(tds_type IN ('percent','amount')),
      tds_input REAL NOT NULL,
      tds_amount REAL NOT NULL,
      final_amount REAL NOT NULL,
      paid_amount REAL NOT NULL DEFAULT 0,
      status TEXT NOT NULL DEFAULT 'Due' CHECK(status IN ('Paid','Due')),
      payment_method TEXT NOT NULL DEFAULT 'Account Transfer',
      payment_method_other TEXT NOT NULL DEFAULT '',
      cheque_number TEXT NOT NULL DEFAULT '',
      cheque_date TEXT NOT NULL DEFAULT '',
      pr_number TEXT NOT NULL DEFAULT '',
      notes TEXT NOT NULL DEFAULT '',
      created_by TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    )`),
    db.prepare(`CREATE TABLE IF NOT EXISTS audit_logs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT NOT NULL,
      role TEXT NOT NULL,
      action TEXT NOT NULL,
      entity_type TEXT NOT NULL,
      entity_id TEXT NOT NULL,
      details TEXT NOT NULL,
      previous_hash TEXT NOT NULL,
      hash TEXT NOT NULL UNIQUE,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    )`),
    db.prepare(`CREATE TABLE IF NOT EXISTS payment_history (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      bill_id INTEGER NOT NULL,
      serial_number TEXT NOT NULL,
      bill_number TEXT NOT NULL,
      party_name TEXT NOT NULL,
      major_item TEXT NOT NULL,
      amount REAL NOT NULL,
      total_paid_after REAL NOT NULL,
      balance_after REAL NOT NULL,
      payment_method TEXT NOT NULL,
      payment_method_other TEXT NOT NULL DEFAULT '',
      cheque_number TEXT NOT NULL DEFAULT '',
      payment_date TEXT NOT NULL,
      recorded_by TEXT NOT NULL,
      source_key TEXT NOT NULL UNIQUE,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    )`),
    db.prepare(`CREATE TABLE IF NOT EXISTS sessions (
      token TEXT PRIMARY KEY,
      user_id INTEGER NOT NULL,
      expires_at TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY(user_id) REFERENCES users(id)
    )`),
    db.prepare(`CREATE TABLE IF NOT EXISTS app_meta (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL
    )`),
    db.prepare("CREATE INDEX IF NOT EXISTS bills_date_idx ON bills(date)"),
    db.prepare("CREATE INDEX IF NOT EXISTS bills_status_idx ON bills(status)"),
    db.prepare("CREATE INDEX IF NOT EXISTS audit_created_idx ON audit_logs(created_at)"),
    db.prepare("CREATE INDEX IF NOT EXISTS payment_history_party_idx ON payment_history(party_name)"),
    db.prepare("CREATE INDEX IF NOT EXISTS payment_history_date_idx ON payment_history(payment_date)"),
    db.prepare(`CREATE TRIGGER IF NOT EXISTS audit_logs_no_update
      BEFORE UPDATE ON audit_logs BEGIN SELECT RAISE(ABORT, 'Audit entries are immutable'); END`),
    db.prepare(`CREATE TRIGGER IF NOT EXISTS audit_logs_no_delete
      BEFORE DELETE ON audit_logs BEGIN SELECT RAISE(ABORT, 'Audit entries are immutable'); END`),
  ]);

  const billColumns = await db.prepare("PRAGMA table_info(bills)").all<{ name: string }>();
  const billColumnNames = new Set(billColumns.results.map((column) => column.name));
  if (!billColumnNames.has("payment_method")) {
    await db.prepare("ALTER TABLE bills ADD COLUMN payment_method TEXT NOT NULL DEFAULT 'Account Transfer'").run();
  }
  if (!billColumnNames.has("payment_method_other")) {
    await db.prepare("ALTER TABLE bills ADD COLUMN payment_method_other TEXT NOT NULL DEFAULT ''").run();
  }
  if (!billColumnNames.has("gst_number")) {
    await db.prepare("ALTER TABLE bills ADD COLUMN gst_number TEXT NOT NULL DEFAULT ''").run();
  }
  if (!billColumnNames.has("paid_amount")) {
    await db.prepare("ALTER TABLE bills ADD COLUMN paid_amount REAL NOT NULL DEFAULT 0").run();
  }

  const usersCount = await db.prepare("SELECT COUNT(*) AS count FROM users").first<{ count: number }>();
  if (!usersCount?.count) {
    const adminSalt = makeSalt();
    const accountSalt = makeSalt();
    await db.batch([
      db.prepare("INSERT INTO users (username, display_name, role, password_salt, password_hash) VALUES (?, ?, ?, ?, ?)")
        .bind("admin", "System Administrator", "Admin", adminSalt, await hashPassword("admin123", adminSalt)),
      db.prepare("INSERT INTO users (username, display_name, role, password_salt, password_hash) VALUES (?, ?, ?, ?, ?)")
        .bind("accounts", "Accounts Department", "Account", accountSalt, await hashPassword("account123", accountSalt)),
    ]);
  }

  const seedMarker = await db.prepare("SELECT value FROM app_meta WHERE key='demo_seed_completed'").first<{ value: string }>();
  if (!seedMarker) {
    const billCount = await db.prepare("SELECT COUNT(*) AS count FROM bills").first<{ count: number }>();
    if (!billCount?.count) {
    const today = new Date();
    const iso = (daysAgo: number) => {
      const date = new Date(today);
      date.setDate(date.getDate() - daysAgo);
      return date.toISOString().slice(0, 10);
    };
    const seed = [
      ["ALM-0001", iso(74), "AIS/24-25/184", "Zenith Fabrication Pvt. Ltd.", "Aircraft tooling fixtures", "Engineering", "Mohali", "03", 186000, 18, 33480, "percent", 2, 3720, 215760, "Paid", "620481", iso(61), "PR-2087"],
      ["ALM-0002", iso(52), "AIS/24-25/209", "Northstar Avionics", "Control panel assemblies", "Avionics", "Chandigarh", "04", 94000, 18, 16920, "amount", 5000, 5000, 105920, "Paid", "882190", iso(44), "PR-2156"],
      ["ALM-0003", iso(35), "AIS/25-26/014", "Punjab Aero Works", "Surface treatment service", "Services", "Ludhiana", "03", 54000, 5, 2700, "percent", 1, 540, 56160, "Due", "", "", "PR-2214"],
      ["ALM-0004", iso(21), "AIS/25-26/032", "Orion Defence Systems", "Precision machined parts", "Engineering", "Panchkula", "06", 275000, 18, 49500, "percent", 2, 5500, 319000, "Paid", "440815", iso(12), "PR-2252"],
      ["ALM-0005", iso(9), "AIS/25-26/047", "Skyline Composites", "Composite material supply", "Materials", "Mohali", "03", 128000, 18, 23040, "amount", 3500, 3500, 147540, "Due", "", "", "PR-2296"],
      ["ALM-0006", iso(2), "AIS/25-26/053", "Horizon Aerospace Labs", "Calibration and inspection", "Services", "Chandigarh", "04", 76000, 5, 3800, "percent", 2, 1520, 78280, "Due", "", "", "PR-2310"],
    ] as const;
      for (const row of seed) {
        await db.prepare(`INSERT INTO bills (
          serial_number,date,bill_number,party_name,major_item,category,area,state_code,
          base_price,gst_percent,gst_amount,tds_type,tds_input,tds_amount,final_amount,status,
          cheque_number,cheque_date,pr_number,created_by
        ) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`).bind(...row, "admin").run();
      }
      await appendAudit(
        { id: 1, username: "admin", displayName: "System Administrator", role: "Admin", active: true },
        "SYSTEM_SEED",
        "database",
        "initial",
        "Initialized local billing register with demonstration records",
      );
    }
    await db.prepare("INSERT INTO app_meta (key,value) VALUES ('demo_seed_completed',?)")
      .bind(new Date().toISOString())
      .run();
  }
  await db.prepare("UPDATE bills SET paid_amount=final_amount WHERE status='Paid' AND paid_amount=0").run();

  const historyBackfill = await db.prepare("SELECT value FROM app_meta WHERE key='payment_history_backfill_v1'").first<{ value: string }>();
  if (!historyBackfill) {
    const [billRows, paymentAuditRows] = await Promise.all([
      db.prepare("SELECT * FROM bills WHERE paid_amount > 0").all<Record<string, unknown>>(),
      db.prepare("SELECT id,entity_id,details,created_at,username FROM audit_logs WHERE action='PAYMENT_AMOUNT_CHANGED' ORDER BY id").all<Record<string, unknown>>(),
    ]);
    for (const row of billRows.results) {
      const bill = mapBill(row);
      const audits = paymentAuditRows.results.flatMap((audit) => {
        if (String(audit.entity_id) !== String(bill.id)) return [];
        const match = String(audit.details).match(/(?:received|paid) ₹([\d,.]+) now/i);
        const amount = Number(match?.[1].replaceAll(",", "") ?? 0);
        return amount > 0 ? [{ ...audit, amount }] : [];
      });
      const auditedTotal = audits.reduce((sum, audit) => sum + audit.amount, 0);
      const openingAmount = Math.max(0, Math.round((bill.paidAmount - auditedTotal) * 100) / 100);
      let runningTotal = openingAmount;
      if (openingAmount > 0) {
        await insertPaymentHistory(
          bill,
          openingAmount,
          runningTotal,
          bill.chequeDate || bill.date,
          bill.createdBy,
          `bill:${bill.id}:initial`,
          bill.createdAt,
        );
      }
      for (const audit of audits) {
        runningTotal = Math.min(bill.paidAmount, Math.round((runningTotal + audit.amount) * 100) / 100);
        await insertPaymentHistory(
          bill,
          audit.amount,
          runningTotal,
          String(audit.created_at).slice(0, 10),
          String(audit.username),
          `audit:${audit.id}`,
          String(audit.created_at),
        );
      }
    }
    await db.prepare("INSERT INTO app_meta (key,value) VALUES ('payment_history_backfill_v1',?)")
      .bind(new Date().toISOString())
      .run();
  }
}

export async function ensureSchema() {
  schemaReady ??= createSchema();
  await schemaReady;
}

export function getD1() {
  return runtime();
}

async function insertPaymentHistory(
  bill: Bill,
  amount: number,
  totalPaidAfter: number,
  paymentDate: string,
  recordedBy: string,
  sourceKey: string,
  createdAt = new Date().toISOString(),
) {
  if (amount <= 0) return;
  await runtime().prepare(`INSERT OR IGNORE INTO payment_history (
    bill_id,serial_number,bill_number,party_name,major_item,amount,total_paid_after,balance_after,
    payment_method,payment_method_other,cheque_number,payment_date,recorded_by,source_key,created_at
  ) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`)
    .bind(
      bill.id, bill.serialNumber, bill.billNumber, bill.partyName, bill.majorItem,
      Math.round(amount * 100) / 100, Math.round(totalPaidAfter * 100) / 100,
      Math.max(0, Math.round((bill.finalAmount - totalPaidAfter) * 100) / 100),
      bill.paymentMethod, bill.paymentMethodOther, bill.chequeNumber,
      paymentDate || new Date().toISOString().slice(0, 10), recordedBy, sourceKey, createdAt,
    )
    .run();
}

export async function appendPaymentHistory(user: AppUser, bill: Bill, amount: number, sourceKey: string) {
  await insertPaymentHistory(
    bill,
    amount,
    bill.paidAmount,
    bill.chequeDate || new Date().toISOString().slice(0, 10),
    user.username,
    sourceKey,
  );
}

export async function appendAudit(
  user: AppUser,
  action: string,
  entityType: string,
  entityId: string,
  details: string,
) {
  const db = runtime();
  const previous = await db.prepare("SELECT hash FROM audit_logs ORDER BY id DESC LIMIT 1").first<{ hash: string }>();
  const previousHash = previous?.hash ?? "GENESIS";
  const createdAt = new Date().toISOString();
  const hash = await hashText(
    [previousHash, user.username, user.role, action, entityType, entityId, details, createdAt].join("|"),
  );
  await db.prepare(`INSERT INTO audit_logs
    (username,role,action,entity_type,entity_id,details,previous_hash,hash,created_at)
    VALUES (?,?,?,?,?,?,?,?,?)`)
    .bind(user.username, user.role, action, entityType, entityId, details, previousHash, hash, createdAt)
    .run();
}

export function mapUser(row: Record<string, unknown>): AppUser {
  return {
    id: Number(row.id),
    username: String(row.username),
    displayName: String(row.display_name),
    role: String(row.role) as Role,
    active: Boolean(row.active),
  };
}

export function mapBill(row: Record<string, unknown>): Bill {
  return {
    id: Number(row.id),
    serialNumber: String(row.serial_number),
    date: String(row.date),
    billNumber: String(row.bill_number),
    partyName: String(row.party_name),
    gstNumber: String(row.gst_number ?? ""),
    majorItem: String(row.major_item),
    category: String(row.category),
    area: String(row.area),
    stateCode: String(row.state_code),
    basePrice: Number(row.base_price),
    gstPercent: Number(row.gst_percent),
    gstAmount: Number(row.gst_amount),
    tdsType: String(row.tds_type) as Bill["tdsType"],
    tdsInput: Number(row.tds_input),
    tdsAmount: Number(row.tds_amount),
    finalAmount: Number(row.final_amount),
    paidAmount: Number(row.paid_amount ?? (row.status === "Paid" ? row.final_amount : 0)),
    status: String(row.status) as Bill["status"],
    paymentMethod: String(row.payment_method || "Account Transfer") as Bill["paymentMethod"],
    paymentMethodOther: String(row.payment_method_other ?? ""),
    chequeNumber: String(row.cheque_number ?? ""),
    chequeDate: String(row.cheque_date ?? ""),
    prNumber: String(row.pr_number ?? ""),
    notes: String(row.notes ?? ""),
    createdBy: String(row.created_by),
    createdAt: String(row.created_at),
    updatedAt: String(row.updated_at),
  };
}

export function mapPaymentHistory(row: Record<string, unknown>): PaymentHistory {
  return {
    id: Number(row.id),
    billId: Number(row.bill_id),
    serialNumber: String(row.serial_number),
    billNumber: String(row.bill_number),
    partyName: String(row.party_name),
    majorItem: String(row.major_item),
    amount: Number(row.amount),
    totalPaidAfter: Number(row.total_paid_after),
    balanceAfter: Number(row.balance_after),
    paymentMethod: String(row.payment_method) as PaymentHistory["paymentMethod"],
    paymentMethodOther: String(row.payment_method_other ?? ""),
    chequeNumber: String(row.cheque_number ?? ""),
    paymentDate: String(row.payment_date),
    recordedBy: String(row.recorded_by),
    createdAt: String(row.created_at),
  };
}
