import { sql } from "drizzle-orm";
import { integer, real, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const users = sqliteTable("users", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  username: text("username").notNull().unique(),
  displayName: text("display_name").notNull(),
  role: text("role", { enum: ["Admin", "Account"] }).notNull(),
  passwordSalt: text("password_salt").notNull(),
  passwordHash: text("password_hash").notNull(),
  active: integer("active", { mode: "boolean" }).notNull().default(true),
  createdAt: text("created_at").notNull().default(sql`CURRENT_TIMESTAMP`),
  updatedAt: text("updated_at").notNull().default(sql`CURRENT_TIMESTAMP`),
});

export const bills = sqliteTable("bills", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  serialNumber: text("serial_number").notNull().unique(),
  date: text("date").notNull(),
  billNumber: text("bill_number").notNull(),
  partyName: text("party_name").notNull(),
  gstNumber: text("gst_number").notNull().default(""),
  majorItem: text("major_item").notNull(),
  category: text("category").notNull(),
  area: text("area").notNull(),
  stateCode: text("state_code").notNull(),
  basePrice: real("base_price").notNull(),
  gstPercent: real("gst_percent").notNull(),
  gstAmount: real("gst_amount").notNull(),
  tdsType: text("tds_type", { enum: ["percent", "amount"] }).notNull(),
  tdsInput: real("tds_input").notNull(),
  tdsAmount: real("tds_amount").notNull(),
  finalAmount: real("final_amount").notNull(),
  paidAmount: real("paid_amount").notNull().default(0),
  status: text("status", { enum: ["Paid", "Due"] }).notNull().default("Due"),
  paymentMethod: text("payment_method", { enum: ["GPay", "Account Transfer", "Cheque", "Cash", "Other"] }).notNull().default("Account Transfer"),
  paymentMethodOther: text("payment_method_other").notNull().default(""),
  chequeNumber: text("cheque_number").notNull().default(""),
  chequeDate: text("cheque_date").notNull().default(""),
  prNumber: text("pr_number").notNull().default(""),
  notes: text("notes").notNull().default(""),
  createdBy: text("created_by").notNull(),
  createdAt: text("created_at").notNull().default(sql`CURRENT_TIMESTAMP`),
  updatedAt: text("updated_at").notNull().default(sql`CURRENT_TIMESTAMP`),
});

export const auditLogs = sqliteTable("audit_logs", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  username: text("username").notNull(),
  role: text("role").notNull(),
  action: text("action").notNull(),
  entityType: text("entity_type").notNull(),
  entityId: text("entity_id").notNull(),
  details: text("details").notNull(),
  previousHash: text("previous_hash").notNull(),
  hash: text("hash").notNull().unique(),
  createdAt: text("created_at").notNull().default(sql`CURRENT_TIMESTAMP`),
});

export const paymentHistory = sqliteTable("payment_history", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  billId: integer("bill_id").notNull(),
  serialNumber: text("serial_number").notNull(),
  billNumber: text("bill_number").notNull(),
  partyName: text("party_name").notNull(),
  majorItem: text("major_item").notNull(),
  amount: real("amount").notNull(),
  totalPaidAfter: real("total_paid_after").notNull(),
  balanceAfter: real("balance_after").notNull(),
  paymentMethod: text("payment_method", { enum: ["GPay", "Account Transfer", "Cheque", "Cash", "Other"] }).notNull(),
  paymentMethodOther: text("payment_method_other").notNull().default(""),
  chequeNumber: text("cheque_number").notNull().default(""),
  paymentDate: text("payment_date").notNull(),
  recordedBy: text("recorded_by").notNull(),
  sourceKey: text("source_key").notNull().unique(),
  createdAt: text("created_at").notNull().default(sql`CURRENT_TIMESTAMP`),
});

export const sessions = sqliteTable("sessions", {
  token: text("token").primaryKey(),
  userId: integer("user_id").notNull(),
  expiresAt: text("expires_at").notNull(),
  createdAt: text("created_at").notNull().default(sql`CURRENT_TIMESTAMP`),
});

export const appMeta = sqliteTable("app_meta", {
  key: text("key").primaryKey(),
  value: text("value").notNull(),
});
