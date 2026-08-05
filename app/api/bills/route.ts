import { requireUser, unauthorizedResponse } from "../../../lib/auth";
import { appendAudit, appendPaymentHistory, ensureSchema, getD1, mapBill } from "../../../lib/db";
import type { PaymentMethod, PaymentStatus, TdsType } from "../../../lib/types";

type BillInput = {
  date?: string;
  billNumber?: string;
  partyName?: string;
  gstNumber?: string;
  majorItem?: string;
  category?: string;
  area?: string;
  stateCode?: string;
  basePrice?: number;
  gstPercent?: number;
  tdsType?: TdsType;
  tdsInput?: number;
  paidAmount?: number;
  status?: PaymentStatus;
  paymentMethod?: PaymentMethod;
  paymentMethodOther?: string;
  chequeNumber?: string;
  chequeDate?: string;
  prNumber?: string;
  notes?: string;
};

function clean(input: unknown, fallback = "") {
  return typeof input === "string" ? input.trim() : fallback;
}

const paymentMethods: PaymentMethod[] = ["GPay", "Account Transfer", "Cheque", "Cash", "Other"];

export async function POST(request: Request) {
  try {
    await ensureSchema();
    const user = await requireUser();
    const input = (await request.json()) as BillInput;
    const basePrice = Number(input.basePrice);
    const gstPercent = Number(input.gstPercent ?? 0);
    const tdsInput = Number(input.tdsInput ?? 0);
    const tdsType = input.tdsType === "amount" ? "amount" : "percent";
    const paymentMethod = paymentMethods.includes(input.paymentMethod as PaymentMethod)
      ? input.paymentMethod as PaymentMethod
      : "Account Transfer";
    const required = [input.date, input.billNumber, input.partyName, input.majorItem, input.category, input.area, input.stateCode];
    if (required.some((value) => !clean(value)) || !Number.isFinite(basePrice) || basePrice < 0) {
      return Response.json({ error: "Complete all required bill fields with valid values." }, { status: 400 });
    }
    if (![0, 5, 18, 40].includes(gstPercent) || !Number.isFinite(tdsInput) || tdsInput < 0) {
      return Response.json({ error: "Choose a valid GST rate and TDS value." }, { status: 400 });
    }
    if (paymentMethod === "Other" && !clean(input.paymentMethodOther)) {
      return Response.json({ error: "Enter the additional payment method." }, { status: 400 });
    }
    const db = getD1();
    const maxRow = await db.prepare("SELECT MAX(id) AS max_id FROM bills").first<{ max_id: number | null }>();
    const serialNumber = `ALM-${String((maxRow?.max_id ?? 0) + 1).padStart(4, "0")}`;
    const gstAmount = Math.round(basePrice * gstPercent) / 100;
    const tdsAmount = tdsType === "percent" ? Math.round(basePrice * tdsInput) / 100 : tdsInput;
    const finalAmount = Math.round((basePrice + gstAmount - tdsAmount) * 100) / 100;
    const requestedPaidAmount = input.paidAmount === undefined
      ? (input.status === "Paid" ? finalAmount : 0)
      : Number(input.paidAmount);
    if (!Number.isFinite(requestedPaidAmount) || requestedPaidAmount < 0 || requestedPaidAmount > finalAmount) {
      return Response.json({ error: "Amount paid must be between zero and the final bill amount." }, { status: 400 });
    }
    const paidAmount = Math.round(requestedPaidAmount * 100) / 100;
    const status: PaymentStatus = paidAmount >= finalAmount ? "Paid" : "Due";
    const result = await db.prepare(`INSERT INTO bills (
      serial_number,date,bill_number,party_name,gst_number,major_item,category,area,state_code,
      base_price,gst_percent,gst_amount,tds_type,tds_input,tds_amount,final_amount,paid_amount,status,
      payment_method,payment_method_other,cheque_number,cheque_date,pr_number,notes,created_by
    ) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?) RETURNING *`)
      .bind(
        serialNumber,
        clean(input.date),
        clean(input.billNumber),
        clean(input.partyName),
        clean(input.gstNumber),
        clean(input.majorItem),
        clean(input.category),
        clean(input.area),
        clean(input.stateCode),
        basePrice,
        gstPercent,
        gstAmount,
        tdsType,
        tdsInput,
        tdsAmount,
        finalAmount,
        paidAmount,
        status,
        paymentMethod,
        paymentMethod === "Other" ? clean(input.paymentMethodOther) : "",
        clean(input.chequeNumber),
        clean(input.chequeDate),
        clean(input.prNumber),
        clean(input.notes),
        user.username,
      )
      .first<Record<string, unknown>>();
    if (!result) throw new Error("The bill could not be saved.");
    const bill = mapBill(result);
    if (bill.paidAmount > 0) {
      await appendPaymentHistory(user, bill, bill.paidAmount, `bill:${bill.id}:initial`);
    }
    await appendAudit(
      user,
      "BILL_CREATED",
      "bill",
      String(bill.id),
      `${bill.serialNumber} · ${bill.partyName} · ₹${bill.finalAmount.toFixed(2)} · ${bill.status}`,
    );
    return Response.json({ bill }, { status: 201 });
  } catch (error) {
    return unauthorizedResponse(error);
  }
}

export async function PATCH(request: Request) {
  try {
    await ensureSchema();
    const user = await requireUser();
    const input = (await request.json()) as BillInput & { id?: number };
    if (!input.id) {
      return Response.json({ error: "A valid bill is required." }, { status: 400 });
    }
    const db = getD1();
    const before = await db.prepare("SELECT * FROM bills WHERE id=?").bind(input.id).first<Record<string, unknown>>();
    if (!before) return Response.json({ error: "Bill not found." }, { status: 404 });

    const fullEdit = input.date !== undefined || input.billNumber !== undefined || input.partyName !== undefined
      || input.majorItem !== undefined || input.basePrice !== undefined;

    if (fullEdit) {
      const basePrice = Number(input.basePrice);
      const gstPercent = Number(input.gstPercent ?? 0);
      const tdsInput = Number(input.tdsInput ?? 0);
      const tdsType = input.tdsType === "amount" ? "amount" : "percent";
      const paymentMethod = paymentMethods.includes(input.paymentMethod as PaymentMethod)
        ? input.paymentMethod as PaymentMethod
        : "Account Transfer";
      const required = [input.date, input.billNumber, input.partyName, input.majorItem, input.category, input.area, input.stateCode];
      if (required.some((value) => !clean(value)) || !Number.isFinite(basePrice) || basePrice < 0) {
        return Response.json({ error: "Complete all required chart cells with valid values." }, { status: 400 });
      }
      if (![0, 5, 18, 40].includes(gstPercent) || !Number.isFinite(tdsInput) || tdsInput < 0) {
        return Response.json({ error: "Choose valid GST, TDS and payment values." }, { status: 400 });
      }
      if (paymentMethod === "Other" && !clean(input.paymentMethodOther)) {
        return Response.json({ error: "Enter the additional payment method." }, { status: 400 });
      }
      const gstAmount = Math.round(basePrice * gstPercent) / 100;
      const tdsAmount = tdsType === "percent" ? Math.round(basePrice * tdsInput) / 100 : tdsInput;
      const finalAmount = Math.round((basePrice + gstAmount - tdsAmount) * 100) / 100;
      const requestedPaidAmount = input.paidAmount === undefined
        ? Number(before.paid_amount ?? (before.status === "Paid" ? before.final_amount : 0))
        : Number(input.paidAmount);
      if (!Number.isFinite(requestedPaidAmount) || requestedPaidAmount < 0 || requestedPaidAmount > finalAmount) {
        return Response.json({ error: "Amount paid must be between zero and the final bill amount." }, { status: 400 });
      }
      const paidAmount = Math.round(requestedPaidAmount * 100) / 100;
      const status: PaymentStatus = paidAmount >= finalAmount ? "Paid" : "Due";
      const updated = await db.prepare(`UPDATE bills SET
        date=?,bill_number=?,party_name=?,gst_number=?,major_item=?,category=?,area=?,state_code=?,
        base_price=?,gst_percent=?,gst_amount=?,tds_type=?,tds_input=?,tds_amount=?,final_amount=?,paid_amount=?,
        status=?,payment_method=?,payment_method_other=?,cheque_number=?,cheque_date=?,pr_number=?,notes=?,updated_at=?
        WHERE id=? RETURNING *`)
        .bind(
          clean(input.date), clean(input.billNumber), clean(input.partyName), clean(input.gstNumber), clean(input.majorItem),
          clean(input.category), clean(input.area), clean(input.stateCode), basePrice, gstPercent,
          gstAmount, tdsType, tdsInput, tdsAmount, finalAmount, paidAmount, status, paymentMethod,
          paymentMethod === "Other" ? clean(input.paymentMethodOther) : "", clean(input.chequeNumber),
          clean(input.chequeDate), clean(input.prNumber), clean(input.notes), new Date().toISOString(), input.id,
        )
        .first<Record<string, unknown>>();
      if (!updated) throw new Error("The bill could not be updated.");
      const bill = mapBill(updated);
      const previouslyPaid = Number(before.paid_amount ?? (before.status === "Paid" ? before.final_amount : 0));
      const paidNow = Math.max(0, bill.paidAmount - previouslyPaid);
      if (paidNow > 0) {
        await appendPaymentHistory(user, bill, paidNow, `chart-edit:${crypto.randomUUID()}`);
      }
      await appendAudit(
        user,
        "BILL_UPDATED",
        "bill",
        String(bill.id),
        `${bill.serialNumber} edited in Excel chart · ${bill.partyName} · ₹${bill.finalAmount.toFixed(2)} · ${bill.status}`,
      );
      return Response.json({ bill });
    }

    const gstNumber = input.gstNumber === undefined ? String(before.gst_number ?? "") : clean(input.gstNumber);
    const gstPercent = input.gstPercent === undefined ? Number(before.gst_percent) : Number(input.gstPercent);
    const tdsType: TdsType = input.tdsType === undefined
      ? String(before.tds_type) as TdsType
      : input.tdsType === "amount" ? "amount" : "percent";
    const tdsInput = input.tdsInput === undefined ? Number(before.tds_input) : Number(input.tdsInput);
    if (![0, 5, 18, 40].includes(gstPercent) || !Number.isFinite(tdsInput) || tdsInput < 0) {
      return Response.json({ error: "Choose a valid optional GST rate and TDS value." }, { status: 400 });
    }
    const basePrice = Number(before.base_price);
    const gstAmount = Math.round(basePrice * gstPercent) / 100;
    const tdsAmount = tdsType === "percent" ? Math.round(basePrice * tdsInput) / 100 : tdsInput;
    const finalAmount = Math.max(0, Math.round((basePrice + gstAmount - tdsAmount) * 100) / 100);
    const paidAmount = Number(input.paidAmount);
    if (!Number.isFinite(paidAmount) || paidAmount < 0 || paidAmount > finalAmount) {
      return Response.json({ error: "Amount paid must be between zero and the final bill amount." }, { status: 400 });
    }
    const status: PaymentStatus = paidAmount >= finalAmount ? "Paid" : "Due";
    const previousMethod = String(before.payment_method || "Account Transfer") as PaymentMethod;
    const paymentMethod = paymentMethods.includes(input.paymentMethod as PaymentMethod)
      ? input.paymentMethod as PaymentMethod
      : previousMethod;
    if (paymentMethod === "Other" && !clean(input.paymentMethodOther, String(before.payment_method_other ?? ""))) {
      return Response.json({ error: "Enter the additional payment method." }, { status: 400 });
    }
    const updated = await db.prepare(`UPDATE bills SET gst_number=?,gst_percent=?,gst_amount=?,tds_type=?,tds_input=?,tds_amount=?,final_amount=?,paid_amount=?,status=?,payment_method=?,payment_method_other=?,cheque_number=?,cheque_date=?,updated_at=?
      WHERE id=? RETURNING *`)
      .bind(
        gstNumber, gstPercent, gstAmount, tdsType, tdsInput, tdsAmount, finalAmount,
        Math.round(paidAmount * 100) / 100, status, paymentMethod,
        paymentMethod === "Other" ? clean(input.paymentMethodOther, String(before.payment_method_other ?? "")) : "",
        clean(input.chequeNumber, String(before.cheque_number ?? "")),
        clean(input.chequeDate, String(before.cheque_date ?? "")), new Date().toISOString(), input.id,
      )
      .first<Record<string, unknown>>();
    if (!updated) throw new Error("The bill status could not be updated.");
    const bill = mapBill(updated);
    const previouslyPaid = Number(before.paid_amount ?? (before.status === "Paid" ? before.final_amount : 0));
    const paidNow = Math.max(0, bill.paidAmount - previouslyPaid);
    if (paidNow > 0) {
      await appendPaymentHistory(user, bill, paidNow, `payment:${crypto.randomUUID()}`);
    }
    const balanceLeft = Math.max(0, bill.finalAmount - bill.paidAmount);
    const paymentPosition = balanceLeft === 0 ? "Fully paid" : `Part-paid · ₹${balanceLeft.toFixed(2)} outstanding`;
    await appendAudit(
      user,
      "PAYMENT_AMOUNT_CHANGED",
      "bill",
      String(bill.id),
      `${bill.serialNumber} · ${paymentPosition} · ₹${paidNow.toFixed(2)} paid now · ₹${bill.paidAmount.toFixed(2)} paid in total · GST ${bill.gstPercent}% · TDS ₹${bill.tdsAmount.toFixed(2)}`,
    );
    return Response.json({ bill });
  } catch (error) {
    return unauthorizedResponse(error);
  }
}

export async function DELETE(request: Request) {
  try {
    await ensureSchema();
    const admin = await requireUser("Admin");
    const url = new URL(request.url);
    const clearAll = url.searchParams.get("all") === "1";
    const id = Number(url.searchParams.get("id"));
    const db = getD1();

    if (clearAll) {
      const countRow = await db.prepare("SELECT COUNT(*) AS count FROM bills").first<{ count: number }>();
      const count = Number(countRow?.count ?? 0);
      if (count) await db.prepare("DELETE FROM bills").run();
      await appendAudit(
        admin,
        "BILLS_CLEARED",
        "bill",
        "all",
        `Cleared ${count} billing ${count === 1 ? "record" : "records"} from the ledger`,
      );
      return Response.json({ deleted: count });
    }

    if (!Number.isInteger(id) || id < 1) {
      return Response.json({ error: "A valid bill is required." }, { status: 400 });
    }
    const row = await db.prepare("SELECT * FROM bills WHERE id=?").bind(id).first<Record<string, unknown>>();
    if (!row) return Response.json({ error: "Bill not found." }, { status: 404 });
    const bill = mapBill(row);
    await db.prepare("DELETE FROM bills WHERE id=?").bind(id).run();
    await appendAudit(
      admin,
      "BILL_DELETED",
      "bill",
      String(id),
      `${bill.serialNumber} · ${bill.partyName} · ₹${bill.finalAmount.toFixed(2)} deleted from the ledger`,
    );
    return Response.json({ deleted: 1 });
  } catch (error) {
    return unauthorizedResponse(error);
  }
}
