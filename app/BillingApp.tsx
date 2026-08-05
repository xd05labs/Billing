"use client";

import {
  Activity, BadgeIndianRupee, BookOpen, CalendarDays, Check, ChevronDown, ChevronLeft, ChevronRight, CircleAlert, Clock3,
  Download, FilePlus2, FileSpreadsheet, FileText, Filter, Fingerprint,
  History, LayoutDashboard, LockKeyhole, LogOut, Menu, Pencil, Plus, Printer, ReceiptIndianRupee,
  RefreshCw, Save, Search, ShieldCheck, Trash2, TrendingUp, TriangleAlert, UserCog, Users, WalletCards, X,
} from "lucide-react";
import { FormEvent, useEffect, useMemo, useState } from "react";
import type { AppUser, Bill, DashboardPayload, PaymentHistory, PaymentMethod, PaymentStatus, Role, TdsType } from "../lib/types";

type View = "dashboard" | "new-bill" | "vouchers" | "ledger" | "history" | "excel-chart" | "audit" | "users";
type PaymentState = PaymentStatus | "Partial";
type FilterState = {
  search: string; status: "All" | PaymentState; category: string; area: string;
  month: string; year: string; date: string; sort: "newest" | "oldest";
};
type BillDraft = {
  date: string; billNumber: string; partyName: string; gstNumber: string; majorItem: string;
  category: string; area: string; stateCode: string; basePrice: string;
  gstPercent: "0" | "5" | "18" | "40"; tdsType: TdsType; tdsInput: string;
  status: PaymentStatus; paidAmount: string; paymentMethod: PaymentMethod; paymentMethodOther: string;
  chequeNumber: string; chequeDate: string; prNumber: string; notes: string;
};
type PaymentUpdateInput = {
  paidAmount: number; paymentMethod: PaymentMethod; paymentMethodOther: string; chequeNumber: string; chequeDate: string;
};

const inr = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });
const today = new Date().toISOString().slice(0, 10);
const emptyDraft: BillDraft = {
  date: today, billNumber: "", partyName: "", gstNumber: "", majorItem: "", category: "", area: "",
  stateCode: "03", basePrice: "", gstPercent: "0", tdsType: "percent", tdsInput: "",
  status: "Due", paidAmount: "0", paymentMethod: "Account Transfer", paymentMethodOther: "",
  chequeNumber: "", chequeDate: "", prNumber: "", notes: "",
};
const defaultFilters: FilterState = {
  search: "", status: "All", category: "", area: "", month: "", year: "", date: "", sort: "newest",
};
const indianStateCodes = [
  ["01", "Jammu and Kashmir"], ["02", "Himachal Pradesh"], ["03", "Punjab"], ["04", "Chandigarh"],
  ["05", "Uttarakhand"], ["06", "Haryana"], ["07", "Delhi"], ["08", "Rajasthan"],
  ["09", "Uttar Pradesh"], ["10", "Bihar"], ["11", "Sikkim"], ["12", "Arunachal Pradesh"],
  ["13", "Nagaland"], ["14", "Manipur"], ["15", "Mizoram"], ["16", "Tripura"],
  ["17", "Meghalaya"], ["18", "Assam"], ["19", "West Bengal"], ["20", "Jharkhand"],
  ["21", "Odisha"], ["22", "Chhattisgarh"], ["23", "Madhya Pradesh"], ["24", "Gujarat"],
  ["26", "Dadra and Nagar Haveli and Daman and Diu"], ["27", "Maharashtra"],
  ["29", "Karnataka"], ["30", "Goa"],
  ["31", "Lakshadweep"], ["32", "Kerala"], ["33", "Tamil Nadu"], ["34", "Puducherry"],
  ["35", "Andaman and Nicobar Islands"], ["36", "Telangana"], ["37", "Andhra Pradesh"],
  ["38", "Ladakh"],
] as const;
const nav: { id: View; label: string; icon: typeof LayoutDashboard; adminOnly?: boolean }[] = [
  { id: "dashboard", label: "Overview", icon: LayoutDashboard },
  { id: "new-bill", label: "New bill", icon: FilePlus2 },
  { id: "vouchers", label: "Payment vouchers", icon: ReceiptIndianRupee },
  { id: "ledger", label: "Billing ledger", icon: BookOpen },
  { id: "history", label: "Payment history", icon: History },
  { id: "excel-chart", label: "Excel bill chart", icon: FileSpreadsheet },
  { id: "audit", label: "Audit chain", icon: Fingerprint, adminOnly: true },
  { id: "users", label: "User access", icon: UserCog, adminOnly: true },
];

function dateLabel(value: string) {
  if (!value) return "—";
  return new Intl.DateTimeFormat("en-IN", { day: "2-digit", month: "short", year: "numeric" })
    .format(new Date(`${value.slice(0, 10)}T12:00:00`));
}

function dateTimeLabel(value: string) {
  const date = new Date(value.endsWith("Z") || value.includes("+") ? value : `${value.replace(" ", "T")}Z`);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit",
  }).format(date);
}

function auditDetailsLabel(entry: { action: string; details: string }) {
  return entry.action === "PAYMENT_AMOUNT_CHANGED"
    ? entry.details.replace(/\breceived\b/gi, "paid")
    : entry.details;
}

function billPaymentState(bill: Bill): PaymentState {
  if (bill.finalAmount > 0 && bill.paidAmount >= bill.finalAmount) return "Paid";
  if (bill.paidAmount > 0) return "Partial";
  return "Due";
}

function outstandingAmount(bill: Bill) {
  return Math.max(0, bill.finalAmount - bill.paidAmount);
}

function amountWords(amount: number) {
  const small = ["", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen", "Sixteen", "Seventeen", "Eighteen", "Nineteen"];
  const tens = ["", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"];
  const underThousand = (n: number): string => {
    if (n < 20) return small[n];
    if (n < 100) return `${tens[Math.floor(n / 10)]}${n % 10 ? ` ${small[n % 10]}` : ""}`;
    return `${small[Math.floor(n / 100)]} Hundred${n % 100 ? ` ${underThousand(n % 100)}` : ""}`;
  };
  let value = Math.round(amount);
  if (!value) return "Zero Rupees Only";
  const parts: string[] = [];
  for (const group of [{ value: 10000000, name: "Crore" }, { value: 100000, name: "Lakh" }, { value: 1000, name: "Thousand" }]) {
    if (value >= group.value) {
      parts.push(`${underThousand(Math.floor(value / group.value))} ${group.name}`);
      value %= group.value;
    }
  }
  if (value) parts.push(underThousand(value));
  return `${parts.join(" ")} Rupees Only`;
}

function downloadBlob(content: BlobPart, type: string, filename: string) {
  const href = URL.createObjectURL(new Blob([content], { type }));
  const anchor = document.createElement("a");
  anchor.href = href;
  anchor.download = filename;
  anchor.click();
  URL.revokeObjectURL(href);
}

function openBillPrintTab(bills: Bill[]) {
  if (!bills.length) return;
  const ids = bills.map((bill) => bill.id).join(",");
  window.open(`/print-bills?ids=${encodeURIComponent(ids)}`, "_blank", "noopener,noreferrer");
}

function StateCodePicker({ value, onChange }: { value: string; onChange: (code: string) => void }) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const selected = indianStateCodes.find(([code]) => code === value);
  const selectedLabel = selected ? `${selected[0]} · ${selected[1]}` : "";
  const normalizedQuery = query.trim().toLowerCase();
  const suggestions = indianStateCodes.filter(([code, state]) =>
    !normalizedQuery || code.includes(normalizedQuery) || state.toLowerCase().includes(normalizedQuery));
  function choose(code: string) {
    onChange(code);
    setQuery("");
    setOpen(false);
  }
  return (
    <div className="state-picker" onBlur={(event) => {
      if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setOpen(false);
    }}>
      <div className="state-picker-input"><Search size={15} /><input id="state-code-search" role="combobox" aria-autocomplete="list" aria-controls="state-code-suggestions" aria-expanded={open} required placeholder="Search state, UT or code" value={open ? query : selectedLabel} onFocus={() => { setQuery(""); setOpen(true); }} onChange={(event) => { setQuery(event.target.value); onChange(""); setOpen(true); }} onKeyDown={(event) => {
        if (event.key === "Escape") setOpen(false);
        if (event.key === "Enter" && open && suggestions[0]) { event.preventDefault(); choose(suggestions[0][0]); }
      }} /><ChevronDown size={15} /></div>
      {open && <div className="state-suggestions" id="state-code-suggestions" role="listbox">
        {suggestions.map(([code, state]) => <button type="button" role="option" aria-selected={code === value} key={code} onClick={() => choose(code)}><strong>{code}</strong><span>{state}</span>{code === value && <Check size={14} />}</button>)}
        {!suggestions.length && <p>No matching State or Union Territory</p>}
      </div>}
    </div>
  );
}

function Login({ onLogin }: { onLogin: (user: AppUser) => void }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function submit(event: FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      const response = await fetch("/api/auth", {
        method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ username, password }),
      });
      const result = (await response.json()) as { user?: AppUser; error?: string };
      if (!response.ok || !result.user) throw new Error(result.error ?? "Unable to sign in.");
      onLogin(result.user);
    } catch (loginError) {
      setError(loginError instanceof Error ? loginError.message : "Unable to sign in.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="login-page">
      <section className="login-story">
        <div className="brand-lockup light"><span className="brand-mark">AD</span><span><strong>Almerio</strong><small>Defence & Aerospace</small></span></div>
        <div className="story-copy">
          <p className="eyebrow">LOCAL BILLING CONTROL</p>
          <h1>Every bill.<br />Clearly accounted for.</h1>
          <p>A secure, LAN-ready workspace for vouchers, payments, exports and a tamper-evident activity trail.</p>
          <div className="story-points">
            <span><ShieldCheck size={18} /> Two-role access control</span>
            <span><Fingerprint size={18} /> Immutable audit chain</span>
            <span><ReceiptIndianRupee size={18} /> Print-ready vouchers</span>
          </div>
        </div>
        <p className="login-footnote">Plot No. C-28, Phase-2, Industrial Area, Mohali</p>
      </section>
      <section className="login-panel">
        <form className="login-card" onSubmit={submit}>
          <div className="login-heading"><span className="round-icon"><LockKeyhole size={22} /></span><div><p className="eyebrow">AUTHORISED ACCESS</p><h2>Sign in to Billing Desk</h2></div></div>
          <p className="muted">Use your assigned local account. Sessions expire automatically after 12 hours.</p>
          <label>Username<input autoComplete="username" value={username} onChange={(e) => setUsername(e.target.value)} /></label>
          <label>Password<input autoComplete="current-password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} /></label>
          {error && <div className="form-error"><CircleAlert size={16} />{error}</div>}
          <button className="primary-button wide" disabled={busy}>{busy ? <RefreshCw className="spin" size={18} /> : <LockKeyhole size={18} />}{busy ? "Signing in…" : "Secure sign in"}</button>
          <p className="security-note"><ShieldCheck size={15} /> Credentials and billing records stay in the local database.</p>
        </form>
      </section>
    </main>
  );
}

function StatusPill({ status }: { status: PaymentState }) {
  return <span className={`status-pill ${status.toLowerCase()}`}><i />{status === "Partial" ? "Part-paid" : status}</span>;
}

function MetricCard({ label, value, detail, icon: Icon, tone }: {
  label: string; value: string; detail: string; icon: typeof BadgeIndianRupee; tone: string;
}) {
  return <article className={`metric-card ${tone}`}><span className="metric-icon"><Icon size={20} /></span><div><p>{label}</p><h3>{value}</h3><small>{detail}</small></div></article>;
}

function Filters({ filters, setFilters, bills, compact = false }: {
  filters: FilterState; setFilters: (value: FilterState) => void; bills: Bill[]; compact?: boolean;
}) {
  const [dateOpen, setDateOpen] = useState(false);
  const categories = [...new Set(bills.map((bill) => bill.category))].sort();
  const areas = [...new Set(bills.map((bill) => bill.area))].sort();
  const update = <K extends keyof FilterState>(key: K, value: FilterState[K]) => setFilters({ ...filters, [key]: value });
  const hasFilters = Boolean(filters.search || filters.status !== "All" || filters.category || filters.area || filters.month || filters.year || filters.date || filters.sort !== "newest");
  const monthName = filters.month
    ? new Date(2024, Number(filters.month) - 1).toLocaleString("en", { month: "long" })
    : "";
  const dateSummary = filters.date
    ? dateLabel(filters.date)
    : filters.month || filters.year
      ? [monthName || "All months", filters.year || "All years"].join(" · ")
      : "Choose date";
  return <>
    <div className={`filters ${compact ? "compact" : ""}`}>
      <label className="search-field"><Search size={17} /><input aria-label="Search bills" placeholder="Search party, bill or item…" value={filters.search} onChange={(e) => update("search", e.target.value)} /></label>
      <label className="filter-select"><span>Status</span><strong>{filters.status === "All" ? "All statuses" : filters.status === "Partial" ? "Part-paid" : filters.status}</strong><select aria-label="Filter by status" value={filters.status} onChange={(e) => update("status", e.target.value as FilterState["status"])}><option>All</option>{!compact && <option>Paid</option>}<option value="Partial">Part-paid</option><option>Due</option></select><ChevronDown size={14} /></label>
      {!compact && <>
        <button type="button" className={`filter-select filter-date-dropdown ${dateOpen ? "open" : ""}`} aria-label="Choose billing date" aria-expanded={dateOpen} onClick={() => setDateOpen((current) => !current)}><strong>{dateSummary}</strong><ChevronDown size={14} /></button>
        <label className="filter-select"><span>Category</span><strong>{filters.category || (categories.length ? "All categories" : "No categories")}</strong><select aria-label="Filter by category" value={filters.category} onChange={(e) => update("category", e.target.value)}><option value="">{categories.length ? "All categories" : "No categories"}</option>{categories.map((category) => <option key={category}>{category}</option>)}</select><ChevronDown size={14} /></label>
        <label className="filter-select"><span>Area</span><strong>{filters.area || (areas.length ? "All areas" : "No areas")}</strong><select aria-label="Filter by area" value={filters.area} onChange={(e) => update("area", e.target.value)}><option value="">{areas.length ? "All areas" : "No areas"}</option>{areas.map((area) => <option key={area}>{area}</option>)}</select><ChevronDown size={14} /></label>
      </>}
      <label className="filter-select order-filter"><span>Order</span><strong>{filters.sort === "newest" ? "New to old" : "Old to new"}</strong><select aria-label="Sort bills" value={filters.sort} onChange={(e) => update("sort", e.target.value as FilterState["sort"])}><option value="newest">New to old</option><option value="oldest">Old to new</option></select><ChevronDown size={14} /></label>
      {hasFilters && <button className="clear-filter" onClick={() => { setFilters(defaultFilters); setDateOpen(false); }}><X size={15} />Clear</button>}
    </div>
    {!compact && dateOpen && <BillingActivityCalendar bills={bills} filters={filters} onChange={setFilters} onDateSelected={() => setDateOpen(false)} />}
  </>;
}

function BillingActivityCalendar({ bills, filters, onChange, onDateSelected }: {
  bills: Bill[]; filters: FilterState; onChange: (value: FilterState) => void; onDateSelected: () => void;
}) {
  const initialMonth = filters.date
    ? filters.date.slice(0, 7)
    : `${filters.year || today.slice(0, 4)}-${filters.month || today.slice(5, 7)}`;
  const [visibleMonth, setVisibleMonth] = useState(initialMonth);
  const [year, month] = visibleMonth.split("-").map(Number);
  const firstDayOffset = (new Date(year, month - 1, 1).getDay() + 6) % 7;
  const daysInMonth = new Date(year, month, 0).getDate();
  const billCounts = useMemo(() => {
    const counts = new Map<string, number>();
    bills.forEach((bill) => counts.set(bill.date.slice(0, 10), (counts.get(bill.date.slice(0, 10)) ?? 0) + 1));
    return counts;
  }, [bills]);
  const calendarYears = [...new Set([
    String(new Date().getFullYear()),
    String(year),
    ...bills.map((bill) => bill.date.slice(0, 4)),
  ])].sort().reverse();
  const monthLabel = new Date(year, month - 1, 1).toLocaleString("en-IN", { month: "long", year: "numeric" });
  function moveMonth(offset: number) {
    const next = new Date(year, month - 1 + offset, 1);
    setVisibleMonth(`${next.getFullYear()}-${String(next.getMonth() + 1).padStart(2, "0")}`);
  }
  function changeMonth(value: string) {
    if (value) setVisibleMonth(`${year}-${value}`);
    onChange({ ...filters, date: "", month: value });
  }
  function changeYear(value: string) {
    if (value) setVisibleMonth(`${value}-${String(month).padStart(2, "0")}`);
    onChange({ ...filters, date: "", year: value });
  }
  function selectDate(date: string) {
    onChange({ ...filters, date, month: "", year: "" });
    onDateSelected();
  }
  return (
    <section className="panel billing-calendar">
      <header><div><p className="eyebrow">BILL CREATION DATES</p><h2>{monthLabel}</h2><small>Green dates contain bills; gray dates have no billing activity.</small></div><div><button aria-label="Previous month" onClick={() => moveMonth(-1)}><ChevronLeft size={17} /></button><button aria-label="Next month" onClick={() => moveMonth(1)}><ChevronRight size={17} /></button></div></header>
      <div className="calendar-controls">
        <label className="calendar-select"><span>Month</span><select aria-label="Filter bills by month" value={filters.month} onChange={(event) => changeMonth(event.target.value)}><option value="">All months</option>{Array.from({ length: 12 }, (_, index) => <option key={index} value={String(index + 1).padStart(2, "0")}>{new Date(2024, index).toLocaleString("en", { month: "long" })}</option>)}</select><ChevronDown size={14} /></label>
        <label className="calendar-select"><span>Year</span><select aria-label="Filter bills by year" value={filters.year} onChange={(event) => changeYear(event.target.value)}><option value="">All years</option>{calendarYears.map((calendarYear) => <option key={calendarYear}>{calendarYear}</option>)}</select><ChevronDown size={14} /></label>
        <div className="calendar-actions">
          <button type="button" className="calendar-action" onClick={() => selectDate(today)}><CalendarDays size={14} />Today</button>
          <button type="button" className="calendar-action" onClick={() => onChange({ ...filters, date: "", month: "", year: "" })}><X size={14} />Show all dates</button>
        </div>
      </div>
      <div className="calendar-weekdays">{["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day) => <span key={day}>{day}</span>)}</div>
      <div className="calendar-days">{Array.from({ length: firstDayOffset }, (_, index) => <i key={`blank-${index}`} />)}{Array.from({ length: daysInMonth }, (_, index) => {
        const day = index + 1;
        const date = `${visibleMonth}-${String(day).padStart(2, "0")}`;
        const count = billCounts.get(date) ?? 0;
        return <button key={date} className={`${count ? "has-bills" : "no-bills"} ${filters.date === date ? "selected" : ""}`} aria-label={`${date}: ${count ? `${count} ${count === 1 ? "bill" : "bills"}` : "no bills"}`} onClick={() => selectDate(date)}><strong>{day}</strong><small>{count ? count : "—"}</small></button>;
      })}</div>
    </section>
  );
}

export function VoucherPaper({ bill }: { bill: Bill }) {
  const paymentLabel = bill.paymentMethod === "Other"
    ? bill.paymentMethodOther || "Other"
    : bill.paymentMethod;
  return (
    <article className="voucher print-voucher">
          <header className="voucher-header">
            <div><strong>GST:- 03AMUFA6355C1ZD</strong></div>
            <div className="voucher-company"><h2>ALMERIO DEFENCE &amp; AEROSPACE LLP</h2><p>Plot No. C-28, Phase-2, Industrial Area, Mohali, SAS Nagar · Punjab 160055</p><p>E-mail: info@almerio.in · mrinaltayal@gmail.com</p></div>
            <div className="voucher-phone"><strong>Phone: 8288091993</strong></div>
          </header>
          <div className="voucher-meta"><span>Voucher No. <b>{bill.serialNumber.replace("ALM-", "")}</b></span><span>Dated <b>{dateLabel(bill.date)}</b></span></div>
          <div className="voucher-address"><p>To</p><p>Ms <span className="fill-line">{bill.partyName}</span></p><p><span className="fill-line">{bill.area}, State code {bill.stateCode}</span></p>{bill.gstNumber && <p>GSTIN <span className="fill-line">{bill.gstNumber}</span></p>}</div>
          <h3><u>SUB :- PAYMENT OF YOUR BILLS</u></h3>
          <p>Dear Sir,</p>
          <p className="voucher-prose">Payment method <span>{paymentLabel}</span>{bill.paymentMethod === "Cheque" && <> &nbsp; Cheque No. <span>{bill.chequeNumber || "________________"}</span></>} &nbsp; date <span>{bill.chequeDate ? dateLabel(bill.chequeDate) : "____________"}</span> for</p>
          <p className="voucher-prose">Rs. <span>{inr.format(bill.finalAmount).replace("₹", "")}</span> (Rupees <span>{amountWords(bill.finalAmount).replace(" Rupees Only", "")}</span>) drawn</p>
          <p className="voucher-prose">on <span>our authorised banking branch</span> on account of payment of following Bills.</p>
          <table className="voucher-table"><thead><tr><th>Date</th><th>Bill No.</th><th>P.R. No.</th><th>Amount</th></tr></thead><tbody><tr><td>{dateLabel(bill.date)}</td><td>{bill.billNumber}</td><td>{bill.prNumber || "—"}</td><td>{inr.format(bill.finalAmount)}</td></tr></tbody></table>
          <div className="voucher-payment-summary"><span>Total bill <strong>{inr.format(bill.finalAmount)}</strong></span><span>Paid <strong>{inr.format(bill.paidAmount)}</strong></span><span className={outstandingAmount(bill) ? "balance-due" : "balance-clear"}>Balance <strong>{inr.format(outstandingAmount(bill))}</strong></span></div>
          <p className="voucher-thanks">Kindly acknowledge the receipt.<br />Yours faithfully,</p>
          <p className="voucher-for">For <strong>ALMERIO DEFENCE &amp; AEROSPACE LLP</strong></p>
          <div className="voucher-signatures"><span>Prepared by</span><span>Checked by</span><span>Authorised Signatory</span></div>
          <div className={`voucher-watermark ${billPaymentState(bill).toLowerCase()}`}>{billPaymentState(bill) === "Partial" ? "PART-PAID" : billPaymentState(bill).toUpperCase()}</div>
    </article>
  );
}

function VoucherWorkspace({
  bills,
  selectedId,
  onSelect,
  onCreate,
}: {
  bills: Bill[];
  selectedId: number | null;
  onSelect: (id: number) => void;
  onCreate: () => void;
}) {
  const [query, setQuery] = useState("");
  const [billDate, setBillDate] = useState("");
  const normalizedQuery = query.trim().toLowerCase();
  const matches = bills.filter((bill) =>
    (!normalizedQuery || [bill.billNumber, bill.serialNumber, bill.partyName].some((value) => value.toLowerCase().includes(normalizedQuery)))
    && (!billDate || bill.date.slice(0, 10) === billDate)
  );
  const selected = matches.find((bill) => bill.id === selectedId) ?? matches[0];
  if (!bills.length) {
    return (
      <div className="page-content">
        <section className="panel overview-empty">
          <span className="overview-empty-icon"><ReceiptIndianRupee size={30} /></span>
          <p className="eyebrow">PAYMENT VOUCHERS</p>
          <h2>No vouchers available</h2>
          <p>Create a bill first. Its payment voucher will appear automatically in this section.</p>
          <div><button className="primary-button" onClick={onCreate}><Plus size={17} />Create a bill</button></div>
        </section>
      </div>
    );
  }
  return (
    <div className="page-content voucher-workspace">
      <aside className="panel voucher-index">
        <div className="panel-heading"><div><p className="eyebrow">FIND A BILL</p><h2>Bill lookup</h2></div><Search size={19} /></div>
        <div className="voucher-search">
          <label><Search size={16} /><input aria-label="Search by bill number or identity" placeholder="Bill no., serial or party…" value={query} onChange={(event) => setQuery(event.target.value)} /></label>
          <label><CalendarDays size={16} /><input aria-label="Search bill by date" type="date" value={billDate} onChange={(event) => setBillDate(event.target.value)} /></label>
          {(query || billDate) && <button onClick={() => { setQuery(""); setBillDate(""); }}><X size={14} />Clear search</button>}
        </div>
        <div className="voucher-result-count"><span>{matches.length} matching {matches.length === 1 ? "bill" : "bills"}</span></div>
        <div className="voucher-index-list">
          {matches.map((bill) => (
            <button key={bill.id} className={bill.id === selected?.id ? "active" : ""} onClick={() => onSelect(bill.id)}>
              <span><strong>{bill.billNumber}</strong><small>{bill.serialNumber}</small></span>
              <span><strong>{dateLabel(bill.date)}</strong><small>Bill date</small></span>
              <StatusPill status={billPaymentState(bill)} />
            </button>
          ))}
          {!matches.length && <div className="voucher-no-results"><Search size={23} /><strong>No matching bill</strong><small>Try another bill number, identity or date.</small></div>}
        </div>
      </aside>
      <section className="voucher-page-panel">
        {selected ? <><div className="voucher-page-toolbar no-print">
          <div><p className="eyebrow">PAYMENT VOUCHER</p><strong>{selected.serialNumber} · {selected.partyName}</strong></div>
          <button className="primary-button" onClick={() => openBillPrintTab([selected])}><Printer size={17} />Open print view</button>
        </div>
        <VoucherPaper bill={selected} />
        </> : <div className="voucher-preview-empty"><ReceiptIndianRupee size={32} /><p className="eyebrow">VOUCHER PREVIEW</p><h2>No bill selected</h2><p>Search by bill number, identity or date. The matching voucher will fill automatically.</p></div>}
      </section>
    </div>
  );
}

function BillTable({ bills, onVoucher, onStatus, onDelete, onPrint, selectedIds, onSelect, onSelectAll, showDueAmount = false, dense = false }: {
  bills: Bill[]; onVoucher: (bill: Bill) => void; onStatus: (bill: Bill) => void;
  onDelete?: (bill: Bill) => void; onPrint?: (bill: Bill) => void;
  selectedIds?: Set<number>; onSelect?: (bill: Bill) => void; onSelectAll?: (bills: Bill[]) => void; showDueAmount?: boolean; dense?: boolean;
}) {
  if (!bills.length) return <div className="empty-state"><FileText size={28} /><h3>No bills match these filters</h3><p>Clear a filter or add a new billing entry.</p></div>;
  const selectable = Boolean(selectedIds && onSelect && onSelectAll);
  const allSelected = selectable && bills.every((bill) => selectedIds?.has(bill.id));
  return (
    <div className="table-wrap"><table className={`data-table ${dense ? "dense" : ""}`}>
      <thead><tr>{selectable && <th className="select-column"><input aria-label="Select all visible bills" type="checkbox" checked={allSelected} onChange={() => onSelectAll?.(bills)} /></th>}<th>Serial / Bill</th><th>Date &amp; time</th><th>Party &amp; item</th><th>Category / Area</th><th>Final amount</th>{showDueAmount && <th>Due amount</th>}<th>Status / payment</th><th aria-label="Actions" /></tr></thead>
      <tbody>{bills.map((bill) => <tr key={bill.id}>
        {selectable && <td className="select-column"><input aria-label={`Select ${bill.serialNumber}`} type="checkbox" checked={selectedIds?.has(bill.id) ?? false} onChange={() => onSelect?.(bill)} /></td>}
        <td><strong>{bill.serialNumber}</strong><small>{bill.billNumber}</small></td>
        <td><span>{dateLabel(bill.date)}</span><small><Clock3 size={12} />{dateTimeLabel(bill.createdAt).split(",").pop()}</small></td>
        <td><strong>{bill.partyName}</strong><small>{bill.majorItem}</small></td>
        <td><span>{bill.category}</span><small>{bill.area} · {bill.stateCode}</small></td>
        <td><strong>{inr.format(bill.finalAmount)}</strong><small>Paid {inr.format(bill.paidAmount)} · Left {inr.format(outstandingAmount(bill))}</small></td>
        {showDueAmount && <td><strong className={outstandingAmount(bill) > 0 ? "due-amount due-amount-pending" : "due-amount due-amount-clear"}>{outstandingAmount(bill) > 0 ? inr.format(outstandingAmount(bill)) : "No due amount"}</strong></td>}
        <td><StatusPill status={billPaymentState(bill)} /><small>{bill.paymentMethod === "Other" ? bill.paymentMethodOther || "Other" : bill.paymentMethod}</small></td>
        <td><div className="row-actions">{onPrint && <button title="Print bill" aria-label={`Print ${bill.serialNumber}`} onClick={() => onPrint(bill)}><Printer size={16} /></button>}<button title="Open voucher" aria-label={`Open voucher ${bill.serialNumber}`} onClick={() => onVoucher(bill)}><FileText size={16} /></button><button title="Update payment" aria-label={`Update payment for ${bill.serialNumber}`} onClick={() => onStatus(bill)}><WalletCards size={16} /></button>{onDelete && <button className="delete-action" title="Delete bill" aria-label={`Delete ${bill.serialNumber}`} onClick={() => onDelete(bill)}><Trash2 size={16} /></button>}</div></td>
      </tr>)}</tbody>
    </table></div>
  );
}

function paymentHistoryTotals(payments: PaymentHistory[]) {
  const latestByBill = new Map<number, PaymentHistory>();
  payments.forEach((payment) => {
    const current = latestByBill.get(payment.billId);
    if (!current || payment.id > current.id) latestByBill.set(payment.billId, payment);
  });
  return [...latestByBill.values()].reduce((totals, payment) => ({
    payable: totals.payable + payment.totalPaidAfter + payment.balanceAfter,
    paid: totals.paid + payment.totalPaidAfter,
    left: totals.left + payment.balanceAfter,
  }), { payable: 0, paid: 0, left: 0 });
}

function PaymentHistoryView({ payments, bills }: { payments: PaymentHistory[]; bills: Bill[] }) {
  const [query, setQuery] = useState("");
  const normalizedQuery = query.trim().toLowerCase();
  const filteredPayments = useMemo(() => payments.filter((payment) => !normalizedQuery || [
    payment.partyName,
    payment.majorItem,
    payment.billNumber,
    payment.serialNumber,
    payment.paymentMethod,
    payment.paymentMethodOther,
    payment.paymentDate,
  ].some((value) => value.toLowerCase().includes(normalizedQuery))), [payments, normalizedQuery]);
  const matchingPaymentBillIds = useMemo(() => new Set(filteredPayments.map((payment) => payment.billId)), [filteredPayments]);
  const filteredBills = useMemo(() => bills.filter((bill) => !normalizedQuery || matchingPaymentBillIds.has(bill.id) || [
    bill.partyName, bill.majorItem, bill.billNumber, bill.serialNumber, bill.category, bill.area, bill.date,
  ].some((value) => value.toLowerCase().includes(normalizedQuery))), [bills, matchingPaymentBillIds, normalizedQuery]);
  const paymentsByBill = useMemo(() => {
    const grouped = new Map<number, PaymentHistory[]>();
    payments.forEach((payment) => grouped.set(payment.billId, [...(grouped.get(payment.billId) ?? []), payment]));
    return grouped;
  }, [payments]);
  const partyGroups = useMemo(() => {
    const groups = new Map<string, PaymentHistory[]>();
    filteredPayments.forEach((payment) => groups.set(payment.partyName, [...(groups.get(payment.partyName) ?? []), payment]));
    return [...groups.entries()].sort(([, left], [, right]) =>
      (right[0]?.paymentDate ?? "").localeCompare(left[0]?.paymentDate ?? ""));
  }, [filteredPayments]);
  const historyTotals = useMemo(() => filteredBills.reduce((totals, bill) => ({
    payable: totals.payable + bill.finalAmount,
    paid: totals.paid + Math.min(bill.finalAmount, bill.paidAmount),
    left: totals.left + outstandingAmount(bill),
  }), { payable: 0, paid: 0, left: 0 }), [filteredBills]);
  const latestPayment = filteredPayments[0];

  return (
    <div className="page-content payment-history-layout">
      <section className="history-overview">
        <article><span><ReceiptIndianRupee size={19} /></span><div><small>Total amount to be paid</small><strong>{inr.format(historyTotals.payable)}</strong></div></article>
        <article><span><BadgeIndianRupee size={19} /></span><div><small>Total amount paid</small><strong>{inr.format(historyTotals.paid)}</strong></div></article>
        <article><span><Clock3 size={19} /></span><div><small>Total left amount</small><strong>{inr.format(historyTotals.left)}</strong></div></article>
        <article><span><History size={19} /></span><div><small>Bills tracked</small><strong>{filteredBills.length}</strong></div></article>
      </section>

      <section className="panel history-toolbar">
        <label><Search size={17} /><input aria-label="Search payment history" placeholder="Search party, item, bill, method or date…" value={query} onChange={(event) => setQuery(event.target.value)} />{query && <button aria-label="Clear history search" onClick={() => setQuery("")}><X size={15} /></button>}</label>
        <span>{partyGroups.length} {partyGroups.length === 1 ? "party" : "parties"}{latestPayment ? ` · Last paid ${dateLabel(latestPayment.paymentDate)}` : ""}</span>
      </section>

      <section className="panel history-bill-register">
        <div className="panel-heading"><div><p className="eyebrow">ALL BILL ACTIVITY</p><h2>Complete bill register</h2></div><span>{filteredBills.length} bills · {filteredPayments.length} payment entries</span></div>
        {filteredBills.length ? <div className="table-wrap"><table className="history-bills-table"><thead><tr><th>Created</th><th>Party &amp; item</th><th>Bill reference</th><th>Final amount</th><th>Paid / balance</th><th>Status</th><th>Activity</th></tr></thead><tbody>{filteredBills.map((bill) => {
          const billPayments = paymentsByBill.get(bill.id) ?? [];
          return <tr key={bill.id}><td><strong>{dateLabel(bill.date)}</strong><small>{dateTimeLabel(bill.createdAt)}</small></td><td><strong>{bill.partyName}</strong><small>{bill.majorItem}</small></td><td><strong>{bill.billNumber}</strong><small>{bill.serialNumber}</small></td><td><strong>{inr.format(bill.finalAmount)}</strong></td><td><strong>{inr.format(bill.paidAmount)} paid</strong><small>{inr.format(outstandingAmount(bill))} balance</small></td><td><StatusPill status={billPaymentState(bill)} /></td><td><strong>Bill created</strong><small>{billPayments.length ? `${billPayments.length} payment ${billPayments.length === 1 ? "entry" : "entries"}` : "No payments yet"}</small></td></tr>;
        })}</tbody></table></div> : <div className="history-register-empty">No bills match this search.</div>}
      </section>

      {partyGroups.length ? <div className="history-party-list"><div className="history-section-label"><p className="eyebrow">PAYMENT ACTIVITY</p><span>Every full and part payment</span></div>{partyGroups.map(([partyName, partyPayments]) => {
        const partyTotals = paymentHistoryTotals(partyPayments);
        const items = new Set(partyPayments.map((payment) => payment.majorItem)).size;
        return <section className="panel history-party" key={partyName}>
          <header>
            <div><span className="history-party-mark">{partyName.split(" ").map((part) => part[0]).join("").slice(0, 2)}</span><div><p className="eyebrow">PARTY PAYMENT RECORD</p><h2>{partyName}</h2><small>{items} {items === 1 ? "item" : "items"} across {partyPayments.length} {partyPayments.length === 1 ? "payment" : "payments"}</small></div></div>
            <div className="history-party-totals">
              <span><small>Total payable</small><strong>{inr.format(partyTotals.payable)}</strong></span>
              <span><small>Total paid</small><strong>{inr.format(partyTotals.paid)}</strong></span>
              <span><small>Total left</small><strong>{inr.format(partyTotals.left)}</strong></span>
            </div>
          </header>
          <div className="table-wrap"><table className="history-table">
            <thead><tr><th>Payment date</th><th>Item</th><th>Bill reference</th><th>Amount paid</th><th>Method</th><th>Position after payment</th><th>Recorded by</th></tr></thead>
            <tbody>{partyPayments.map((payment) => <tr key={payment.id}>
              <td><strong>{dateLabel(payment.paymentDate)}</strong><small>{dateTimeLabel(payment.createdAt)}</small></td>
              <td><strong>{payment.majorItem}</strong></td>
              <td><strong>{payment.billNumber}</strong><small>{payment.serialNumber}</small></td>
              <td className="history-amount"><strong>{inr.format(payment.amount)}</strong><small>Payment #{partyPayments.length - partyPayments.indexOf(payment)}</small></td>
              <td><strong>{payment.paymentMethod === "Other" ? payment.paymentMethodOther || "Other" : payment.paymentMethod}</strong>{payment.chequeNumber && <small>Cheque {payment.chequeNumber}</small>}</td>
              <td><strong>{inr.format(payment.totalPaidAfter)} total paid</strong><small>{inr.format(payment.balanceAfter)} balance left</small></td>
              <td><strong>{payment.recordedBy}</strong></td>
            </tr>)}</tbody>
          </table></div>
        </section>;
      })}</div> : <section className="panel history-payment-empty"><History size={24} /><div><strong>{payments.length ? "No matching payment activity" : "No payments recorded yet"}</strong><small>Every bill remains listed above, including unpaid bills.</small></div></section>}
    </div>
  );
}

function ExcelBillChart({ bills, onSave }: { bills: Bill[]; onSave: (bill: Bill) => Promise<void> }) {
  const [rows, setRows] = useState<Bill[]>(() => bills.map((bill) => ({ ...bill })));
  const [dirtyIds, setDirtyIds] = useState<Set<number>>(() => new Set());
  const [savingId, setSavingId] = useState<number | null>(null);
  const [search, setSearch] = useState("");

  function edit(id: number, patch: Partial<Bill>) {
    setRows((current) => current.map((row) => row.id === id ? { ...row, ...patch } : row));
    setDirtyIds((current) => new Set(current).add(id));
  }

  function calculated(row: Bill) {
    const gstAmount = Math.round(row.basePrice * row.gstPercent) / 100;
    const tdsAmount = row.tdsType === "percent"
      ? Math.round(row.basePrice * row.tdsInput) / 100
      : row.tdsInput;
    return { gstAmount, tdsAmount, finalAmount: Math.round((row.basePrice + gstAmount - tdsAmount) * 100) / 100 };
  }

  async function save(row: Bill) {
    setSavingId(row.id);
    try {
      await onSave({ ...row, ...calculated(row) });
      setDirtyIds((current) => {
        const next = new Set(current);
        next.delete(row.id);
        return next;
      });
    } finally {
      setSavingId(null);
    }
  }

  const query = search.trim().toLowerCase();
  const visibleRows = rows.filter((row) => !query || [
    row.serialNumber, row.billNumber, row.partyName, row.gstNumber, row.majorItem, row.category, row.area,
  ].some((value) => value.toLowerCase().includes(query)));

  return (
    <div className="page-content excel-chart-layout">
      <section className="excel-chart-intro">
        <div><span className="excel-chart-icon"><FileSpreadsheet size={23} /></span><div><p className="eyebrow">EDITABLE BILL REGISTER</p><h2>Excel-style bill chart</h2><p>Edit a cell, then save its row. Tax totals are recalculated automatically.</p></div></div>
        <span className="edit-count">{dirtyIds.size ? `${dirtyIds.size} unsaved ${dirtyIds.size === 1 ? "row" : "rows"}` : "All changes saved"}</span>
      </section>
      <section className="panel excel-chart-panel">
        <div className="excel-chart-toolbar">
          <label><Search size={16} /><input aria-label="Search editable bill chart" placeholder="Search chart…" value={search} onChange={(event) => setSearch(event.target.value)} /></label>
          <div><strong>{visibleRows.length}</strong><span>of {rows.length} bills shown</span></div>
        </div>
        {!visibleRows.length ? <div className="empty-state"><FileSpreadsheet size={28} /><h3>No bills found</h3><p>Add a bill or clear the chart search.</p></div> :
          <div className="excel-grid-wrap"><table className="excel-grid">
            <thead><tr>
              <th><span>A</span>Serial</th><th><span>B</span>Date</th><th><span>C</span>Bill no.</th><th><span>D</span>Party name</th>
              <th><span>E</span>Major item</th><th><span>F</span>Category</th><th><span>G</span>Area</th><th><span>H</span>State</th>
              <th><span>I</span>Base price</th><th><span>J</span>GST</th><th><span>K</span>TDS type</th><th><span>L</span>TDS value</th>
              <th><span>M</span>Status</th><th><span>N</span>Payment</th><th><span>O</span>Other method</th><th><span>P</span>Cheque no.</th>
              <th><span>Q</span>Payment date</th><th><span>R</span>P.R. no.</th><th><span>S</span>GSTIN</th><th><span>T</span>Paid</th>
              <th><span>U</span>Balance</th><th><span>V</span>Final amount</th><th><span>W</span>Save</th>
            </tr></thead>
            <tbody>{visibleRows.map((row) => {
              const amounts = calculated(row);
              const dirty = dirtyIds.has(row.id);
              return <tr key={row.id} className={dirty ? "dirty" : ""}>
                <td className="locked-cell"><strong>{row.serialNumber}</strong></td>
                <td><input aria-label={`${row.serialNumber} date`} type="date" value={row.date.slice(0, 10)} onChange={(event) => edit(row.id, { date: event.target.value })} /></td>
                <td><input aria-label={`${row.serialNumber} bill number`} value={row.billNumber} onChange={(event) => edit(row.id, { billNumber: event.target.value })} /></td>
                <td><input aria-label={`${row.serialNumber} party name`} value={row.partyName} onChange={(event) => edit(row.id, { partyName: event.target.value })} /></td>
                <td><input aria-label={`${row.serialNumber} major item`} value={row.majorItem} onChange={(event) => edit(row.id, { majorItem: event.target.value })} /></td>
                <td><input aria-label={`${row.serialNumber} category`} value={row.category} onChange={(event) => edit(row.id, { category: event.target.value })} /></td>
                <td><input aria-label={`${row.serialNumber} area`} value={row.area} onChange={(event) => edit(row.id, { area: event.target.value })} /></td>
                <td><input aria-label={`${row.serialNumber} state code`} value={row.stateCode} onChange={(event) => edit(row.id, { stateCode: event.target.value })} /></td>
                <td><input aria-label={`${row.serialNumber} base price`} type="number" min="0" step="0.01" value={row.basePrice} onChange={(event) => edit(row.id, { basePrice: Number(event.target.value) })} /></td>
                <td><select aria-label={`${row.serialNumber} GST rate`} value={row.gstPercent} onChange={(event) => edit(row.id, { gstPercent: Number(event.target.value) })}><option value="0">No GST</option><option value="5">5%</option><option value="18">18%</option><option value="40">40%</option></select></td>
                <td><select aria-label={`${row.serialNumber} TDS type`} value={row.tdsType} onChange={(event) => edit(row.id, { tdsType: event.target.value as TdsType })}><option value="percent">Percent</option><option value="amount">Amount</option></select></td>
                <td><input aria-label={`${row.serialNumber} TDS value`} type="number" min="0" step="0.01" value={row.tdsInput} onChange={(event) => edit(row.id, { tdsInput: Number(event.target.value) })} /></td>
                <td className="sheet-status"><StatusPill status={billPaymentState({ ...row, ...amounts })} /></td>
                <td><select aria-label={`${row.serialNumber} payment method`} value={row.paymentMethod} onChange={(event) => edit(row.id, { paymentMethod: event.target.value as PaymentMethod, paymentMethodOther: event.target.value === "Other" ? row.paymentMethodOther : "" })}><option>GPay</option><option>Account Transfer</option><option>Cheque</option><option>Cash</option><option>Other</option></select></td>
                <td><input aria-label={`${row.serialNumber} other payment method`} disabled={row.paymentMethod !== "Other"} placeholder={row.paymentMethod === "Other" ? "Enter method" : "—"} value={row.paymentMethodOther} onChange={(event) => edit(row.id, { paymentMethodOther: event.target.value })} /></td>
                <td><input aria-label={`${row.serialNumber} cheque number`} value={row.chequeNumber} onChange={(event) => edit(row.id, { chequeNumber: event.target.value })} /></td>
                <td><input aria-label={`${row.serialNumber} cheque date`} type="date" value={row.chequeDate?.slice(0, 10) ?? ""} onChange={(event) => edit(row.id, { chequeDate: event.target.value })} /></td>
                <td><input aria-label={`${row.serialNumber} PR number`} value={row.prNumber} onChange={(event) => edit(row.id, { prNumber: event.target.value })} /></td>
                <td><input aria-label={`${row.serialNumber} GST number`} value={row.gstNumber} onChange={(event) => edit(row.id, { gstNumber: event.target.value.toUpperCase() })} /></td>
                <td><input aria-label={`${row.serialNumber} amount paid`} type="number" min="0" max={amounts.finalAmount} step="0.01" value={row.paidAmount} onChange={(event) => edit(row.id, { paidAmount: Number(event.target.value) })} /></td>
                <td className="formula-cell"><strong>{inr.format(Math.max(0, amounts.finalAmount - row.paidAmount))}</strong><small>Outstanding</small></td>
                <td className="formula-cell"><strong>{inr.format(amounts.finalAmount)}</strong><small>GST {inr.format(amounts.gstAmount)} · TDS {inr.format(amounts.tdsAmount)}</small></td>
                <td className="save-cell"><button title={`Save ${row.serialNumber}`} aria-label={`Save changes to ${row.serialNumber}`} disabled={!dirty || savingId !== null} onClick={() => save(row)}>{savingId === row.id ? <RefreshCw className="spin" size={15} /> : <Save size={15} />}{savingId === row.id ? "Saving" : "Save"}</button></td>
              </tr>;
            })}</tbody>
          </table></div>}
      </section>
    </div>
  );
}

function ExportDialog({ bills, onClose }: { bills: Bill[]; onClose: () => void }) {
  const rows = bills.map((bill) => ({
    "Serial Number": bill.serialNumber, Date: bill.date, "Bill Number": bill.billNumber,
    "Party Name": bill.partyName, GSTIN: bill.gstNumber, "Major Item": bill.majorItem, Category: bill.category,
    Area: bill.area, "State Code": bill.stateCode, "Base Price": bill.basePrice,
    "GST %": bill.gstPercent, "GST Amount": bill.gstAmount, "TDS Type": bill.tdsType,
    "TDS Input": bill.tdsInput, "TDS Amount": bill.tdsAmount, "Final Amount": bill.finalAmount,
    "Amount Paid": bill.paidAmount, "Outstanding Amount": outstandingAmount(bill), "Payment State": billPaymentState(bill),
    Status: billPaymentState(bill) === "Partial" ? "Part-paid" : billPaymentState(bill), "Payment Method": bill.paymentMethod === "Other" ? bill.paymentMethodOther : bill.paymentMethod,
    "Cheque Number": bill.chequeNumber, "Payment Date": bill.chequeDate,
    "P.R. Number": bill.prNumber, "Created By": bill.createdBy, "Created At": bill.createdAt,
  }));

  async function exportXlsx() {
    const XLSX = await import("xlsx");
    const sheet = XLSX.utils.json_to_sheet(rows);
    const book = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(book, sheet, "Billing Ledger");
    sheet["!cols"] = Object.keys(rows[0] ?? {}).map((key) => ({ wch: Math.max(key.length + 2, 15) }));
    XLSX.writeFile(book, `almerio-billing-${today}.xlsx`);
    onClose();
  }
  async function exportCsv() {
    const XLSX = await import("xlsx");
    const csv = XLSX.utils.sheet_to_csv(XLSX.utils.json_to_sheet(rows));
    downloadBlob(`\uFEFF${csv}`, "text/csv;charset=utf-8", `almerio-google-sheets-import-${today}.csv`);
    onClose();
  }
  async function exportPdf() {
    const { jsPDF } = await import("jspdf");
    const doc = new jsPDF({ orientation: "landscape", unit: "mm", format: "a4" });
    doc.setTextColor(21, 55, 45); doc.setFont("helvetica", "bold"); doc.setFontSize(18);
    doc.text("ALMERIO DEFENCE & AEROSPACE LLP", 14, 16);
    doc.setFontSize(10); doc.setFont("helvetica", "normal");
    doc.text(`Billing ledger · ${dateLabel(today)} · ${bills.length} records`, 14, 23);
    const columns = [14, 38, 65, 113, 162, 198, 228, 268];
    const headers = ["Serial", "Date", "Bill no.", "Party", "Item", "Base", "Final", "Status"];
    doc.setFillColor(21, 55, 45); doc.rect(12, 29, 273, 9, "F");
    doc.setTextColor(255, 255, 255); doc.setFont("helvetica", "bold");
    headers.forEach((header, index) => doc.text(header, columns[index], 35));
    let y = 44; doc.setFont("helvetica", "normal"); doc.setTextColor(35, 41, 39); doc.setFontSize(8.5);
    for (const bill of bills) {
      if (y > 190) { doc.addPage(); y = 18; }
      const paymentState = billPaymentState(bill);
      const line = [bill.serialNumber, dateLabel(bill.date), bill.billNumber.slice(0, 18), bill.partyName.slice(0, 28), bill.majorItem.slice(0, 23), inr.format(bill.basePrice).replace("₹", "Rs. "), inr.format(bill.finalAmount).replace("₹", "Rs. "), paymentState === "Partial" ? "Part-paid" : paymentState];
      line.forEach((value, index) => doc.text(String(value), columns[index], y));
      doc.setDrawColor(226, 226, 218); doc.line(12, y + 3, 285, y + 3); y += 8;
    }
    doc.save(`almerio-billing-${today}.pdf`);
    onClose();
  }

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="Choose export format"><div className="export-dialog">
      <div className="dialog-header"><div><p className="eyebrow">EXPORT ENGINE</p><h2>Choose an output format</h2></div><button className="icon-button" aria-label="Close export dialog" onClick={onClose}><X size={18} /></button></div>
      <p className="muted">Exporting {bills.length} currently filtered billing {bills.length === 1 ? "record" : "records"}.</p>
      <div className="export-options">
        <button onClick={exportXlsx}><span className="export-icon excel"><FileSpreadsheet size={25} /></span><strong>Microsoft Excel</strong><small>Formatted .xlsx workbook</small><Download size={18} /></button>
        <button onClick={exportCsv}><span className="export-icon sheets"><FileSpreadsheet size={25} /></span><strong>Google Sheets</strong><small>Import-ready CSV mapping</small><Download size={18} /></button>
        <button onClick={exportPdf}><span className="export-icon pdf"><FileText size={25} /></span><strong>PDF document</strong><small>Landscape billing ledger</small><Download size={18} /></button>
      </div>
    </div></div>
  );
}

function DeleteConfirm({
  target,
  totalBills,
  busy,
  onCancel,
  onConfirm,
}: {
  target: Bill | "all";
  totalBills: number;
  busy: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}) {
  const clearAll = target === "all";
  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label={clearAll ? "Confirm clear ledger" : "Confirm bill deletion"}>
      <div className="delete-dialog">
        <span className="danger-icon"><TriangleAlert size={24} /></span>
        <p className="eyebrow">ADMIN CONFIRMATION</p>
        <h2>{clearAll ? "Clear the entire billing ledger?" : `Delete ${target.serialNumber}?`}</h2>
        <p>
          {clearAll
            ? `This will permanently remove all ${totalBills} billing records, including the sample bills.`
            : `${target.partyName} · ${target.billNumber} · ${inr.format(target.finalAmount)} will be permanently removed.`}
        </p>
        <div className="audit-retained"><Fingerprint size={16} /><span>The immutable audit history will be retained, including this deletion.</span></div>
        <div className="delete-dialog-actions">
          <button className="secondary-button" disabled={busy} onClick={onCancel}>Cancel</button>
          <button className="danger-button" disabled={busy} onClick={onConfirm}>
            {busy ? <RefreshCw className="spin" size={17} /> : <Trash2 size={17} />}
            {busy ? "Deleting…" : clearAll ? `Clear all ${totalBills} bills` : "Delete bill"}
          </button>
        </div>
      </div>
    </div>
  );
}

function PaymentUpdateDialog({ bill, busy, onClose, onSave }: {
  bill: Bill;
  busy: boolean;
  onClose: () => void;
  onSave: (value: PaymentUpdateInput) => void;
}) {
  const [paymentNow, setPaymentNow] = useState(outstandingAmount(bill) ? "" : "0");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>(bill.paymentMethod);
  const [paymentMethodOther, setPaymentMethodOther] = useState(bill.paymentMethodOther);
  const [chequeNumber, setChequeNumber] = useState(bill.chequeNumber);
  const [chequeDate, setChequeDate] = useState(bill.chequeDate || today);
  const remaining = outstandingAmount(bill);
  const amountNow = Math.max(0, Number(paymentNow) || 0);
  const totalPaid = bill.paidAmount + amountNow;
  const leftAfter = Math.max(0, bill.finalAmount - totalPaid);
  const invalid = amountNow > remaining || (paymentMethod === "Other" && !paymentMethodOther.trim());

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label={`Update payment for ${bill.serialNumber}`}>
      <div className="payment-dialog">
        <div className="dialog-header"><div><p className="eyebrow">RECORD PAYMENT</p><h2>{bill.serialNumber} · {bill.partyName}</h2></div><button className="icon-button" aria-label="Close payment dialog" onClick={onClose}><X size={18} /></button></div>
        <div className="payment-accounting-grid">
          <span><small>Bill total</small><strong>{inr.format(bill.finalAmount)}</strong></span>
          <span><small>Previously sent</small><strong>{inr.format(bill.paidAmount)}</strong></span>
          <span className="outstanding"><small>Currently left</small><strong>{inr.format(remaining)}</strong></span>
        </div>
        {remaining > 0 && <>
          <label className="payment-amount-field">Payment sent (₹)<input autoFocus type="number" min="0" max={remaining} step="0.01" placeholder="Enter this payment" value={paymentNow} onChange={(event) => setPaymentNow(event.target.value)} /></label>
          <div className="payment-quick-actions"><button type="button" onClick={() => setPaymentNow(String(remaining))}>Send full balance</button><button type="button" onClick={() => setPaymentNow("")}>Clear amount</button></div>
        </>}
        <div className="payment-after-grid"><span><small>Total sent</small><strong>{inr.format(totalPaid)}</strong></span><span className={leftAfter ? "left" : "clear"}><small>Balance after payment</small><strong>{inr.format(leftAfter)}</strong></span></div>
        <div className="payment-dialog-fields">
          <label>Payment method<select value={paymentMethod} onChange={(event) => setPaymentMethod(event.target.value as PaymentMethod)}><option>GPay</option><option>Account Transfer</option><option>Cheque</option><option>Cash</option><option>Other</option></select></label>
          {paymentMethod === "Other" && <label>Another method *<input value={paymentMethodOther} onChange={(event) => setPaymentMethodOther(event.target.value)} /></label>}
          {paymentMethod === "Cheque" && <label>Cheque number<input value={chequeNumber} onChange={(event) => setChequeNumber(event.target.value)} /></label>}
          <label>Payment date<input type="date" value={chequeDate} onChange={(event) => setChequeDate(event.target.value)} /></label>
        </div>
        {amountNow > remaining && <div className="form-error"><CircleAlert size={16} />Payment cannot exceed the outstanding balance.</div>}
        <div className="payment-dialog-actions"><button className="secondary-button" onClick={onClose}>Cancel</button><button className="primary-button" disabled={busy || invalid || amountNow <= 0} onClick={() => onSave({ paidAmount: totalPaid, paymentMethod, paymentMethodOther, chequeNumber, chequeDate })}>{busy ? <RefreshCw className="spin" size={17} /> : <WalletCards size={17} />}{busy ? "Saving…" : leftAfter ? "Record part payment" : "Mark fully paid"}</button></div>
      </div>
    </div>
  );
}

export default function BillingApp() {
  const [data, setData] = useState<DashboardPayload | null>(null);
  const [checking, setChecking] = useState(true);
  const [view, setView] = useState<View>("dashboard");
  const [mobileNav, setMobileNav] = useState(false);
  const [filters, setFilters] = useState<FilterState>(defaultFilters);
  const [draft, setDraft] = useState<BillDraft>(emptyDraft);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState("");
  const [error, setError] = useState("");
  const [voucherPageBillId, setVoucherPageBillId] = useState<number | null>(null);
  const [exportOpen, setExportOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<Bill | "all" | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [paymentTarget, setPaymentTarget] = useState<Bill | null>(null);
  const [paymentSaving, setPaymentSaving] = useState(false);
  const [selectedBillIds, setSelectedBillIds] = useState<Set<number>>(() => new Set());

  async function loadData() {
    const response = await fetch("/api/bootstrap", { cache: "no-store" });
    if (response.status === 401) { setData(null); return; }
    const result = (await response.json()) as DashboardPayload & { error?: string };
    if (!response.ok) throw new Error(result.error ?? "Unable to load billing data.");
    setData(result);
  }
  useEffect(() => {
    // Initial authentication/bootstrap synchronization is intentionally performed once on mount.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadData().catch((loadError) => setError(loadError instanceof Error ? loadError.message : "Unable to load data.")).finally(() => setChecking(false));
  }, []);
  useEffect(() => {
    if (!toast) return;
    const timeout = window.setTimeout(() => setToast(""), 3200);
    return () => window.clearTimeout(timeout);
  }, [toast]);

  const filteredBills = useMemo(() => {
    if (!data) return [];
    const query = filters.search.trim().toLowerCase();
    return data.bills.filter((bill) => {
      const date = bill.date.slice(0, 10);
      return (!query || [bill.serialNumber, bill.billNumber, bill.partyName, bill.gstNumber, bill.majorItem, bill.category, bill.area].some((value) => value.toLowerCase().includes(query)))
        && (filters.status === "All" || billPaymentState(bill) === filters.status)
        && (!filters.category || bill.category === filters.category)
        && (!filters.area || bill.area === filters.area)
        && (!filters.month || date.slice(5, 7) === filters.month)
        && (!filters.year || date.slice(0, 4) === filters.year)
        && (!filters.date || date === filters.date);
    }).sort((a, b) => filters.sort === "newest" ? b.date.localeCompare(a.date) || b.id - a.id : a.date.localeCompare(b.date) || a.id - b.id);
  }, [data, filters]);
  const totals = useMemo(() => {
    const total = filteredBills.reduce((sum, bill) => sum + bill.finalAmount, 0);
    const paid = filteredBills.reduce((sum, bill) => sum + Math.min(bill.finalAmount, bill.paidAmount), 0);
    const due = filteredBills.reduce((sum, bill) => sum + outstandingAmount(bill), 0);
    return { total, paid, due, count: filteredBills.length };
  }, [filteredBills]);
  const activeLedgerBills = useMemo(() => filteredBills.filter((bill) => outstandingAmount(bill) > 0), [filteredBills]);
  const selectedLedgerBills = useMemo(() => activeLedgerBills.filter((bill) => selectedBillIds.has(bill.id)), [activeLedgerBills, selectedBillIds]);
  const exportBills = view === "ledger" ? activeLedgerBills : filteredBills;
  const partyGstNumbers = useMemo(() => {
    const gstByParty = new Map<string, string>();
    data?.bills.forEach((bill) => {
      const key = bill.partyName.trim().toLowerCase();
      if (key && bill.gstNumber.trim() && !gstByParty.has(key)) gstByParty.set(key, bill.gstNumber);
    });
    return gstByParty;
  }, [data]);
  const categoryStats = useMemo(() => {
    const groups = new Map<string, number>();
    filteredBills.forEach((bill) => groups.set(bill.category, (groups.get(bill.category) ?? 0) + bill.finalAmount));
    const max = Math.max(...groups.values(), 1);
    return [...groups.entries()].sort((a, b) => b[1] - a[1]).map(([name, value]) => ({ name, value, width: `${Math.max(8, (value / max) * 100)}%` }));
  }, [filteredBills]);

  const base = Number(draft.basePrice) || 0;
  const gstAmount = (base * Number(draft.gstPercent)) / 100;
  const tdsAmount = draft.tdsType === "percent" ? (base * (Number(draft.tdsInput) || 0)) / 100 : Number(draft.tdsInput) || 0;
  const finalAmount = Math.max(0, base + gstAmount - tdsAmount);
  const draftPaidAmount = Math.min(finalAmount, Math.max(0, Number(draft.paidAmount) || 0));
  const draftPaymentState: PaymentState = draftPaidAmount >= finalAmount && finalAmount > 0 ? "Paid" : draftPaidAmount > 0 ? "Partial" : "Due";
  const partialPaymentSelected = draft.paidAmount === "" || draftPaymentState === "Partial";
  const paymentDetailsVisible = draftPaymentState === "Paid" || partialPaymentSelected;

  function updateDraftParty(partyName: string) {
    const savedGstNumber = partyGstNumbers.get(partyName.trim().toLowerCase());
    setDraft({ ...draft, partyName, gstNumber: savedGstNumber ?? draft.gstNumber });
  }

  async function signOut() {
    await fetch("/api/auth", { method: "DELETE" }); setData(null); setView("dashboard");
  }
  async function saveBill(event: FormEvent) {
    event.preventDefault(); setSaving(true); setError("");
    try {
      const response = await fetch("/api/bills", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...draft, basePrice: Number(draft.basePrice), gstPercent: Number(draft.gstPercent), tdsInput: Number(draft.tdsInput), paidAmount: draft.status === "Paid" ? finalAmount : draftPaidAmount }),
      });
      const result = (await response.json()) as { bill?: Bill; error?: string };
      if (!response.ok || !result.bill) throw new Error(result.error ?? "Unable to save bill.");
      setDraft({ ...emptyDraft, date: today }); await loadData(); setVoucherPageBillId(result.bill.id); setView("vouchers"); setToast(`${result.bill.serialNumber} saved to the ledger`);
    } catch (saveError) { setError(saveError instanceof Error ? saveError.message : "Unable to save bill."); }
    finally { setSaving(false); }
  }
  async function recordPayment(value: PaymentUpdateInput) {
    if (!paymentTarget) return;
    setPaymentSaving(true);
    setError("");
    try {
      const response = await fetch("/api/bills", {
        method: "PATCH", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: paymentTarget.id, ...value }),
      });
      const result = (await response.json()) as { bill?: Bill; error?: string };
      if (!response.ok || !result.bill) throw new Error(result.error ?? "Unable to record payment.");
      const paidNow = Math.max(0, result.bill.paidAmount - paymentTarget.paidAmount);
      setPaymentTarget(null);
      await loadData();
      setToast(`${inr.format(paidNow)} paid for ${result.bill.serialNumber}; ${inr.format(outstandingAmount(result.bill))} left`);
    } catch (paymentError) {
      setError(paymentError instanceof Error ? paymentError.message : "Unable to record payment.");
    } finally {
      setPaymentSaving(false);
    }
  }
  async function updateBill(bill: Bill) {
    setError("");
    try {
      const response = await fetch("/api/bills", {
        method: "PATCH", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: bill.id, date: bill.date, billNumber: bill.billNumber, partyName: bill.partyName, gstNumber: bill.gstNumber,
          majorItem: bill.majorItem, category: bill.category, area: bill.area, stateCode: bill.stateCode,
          basePrice: bill.basePrice, gstPercent: bill.gstPercent, tdsType: bill.tdsType, tdsInput: bill.tdsInput,
          status: bill.status, paidAmount: bill.paidAmount, paymentMethod: bill.paymentMethod, paymentMethodOther: bill.paymentMethodOther,
          chequeNumber: bill.chequeNumber, chequeDate: bill.chequeDate,
          prNumber: bill.prNumber, notes: bill.notes,
        }),
      });
      const result = (await response.json()) as { bill?: Bill; error?: string };
      if (!response.ok || !result.bill) throw new Error(result.error ?? "Unable to update bill.");
      await loadData();
      setToast(`${bill.serialNumber} updated from the Excel chart`);
    } catch (updateError) {
      const message = updateError instanceof Error ? updateError.message : "Unable to update bill.";
      setError(message);
      throw updateError;
    }
  }
  async function confirmDelete() {
    if (!deleteTarget || !data || data.user.role !== "Admin") return;
    setDeleting(true);
    setError("");
    const clearAll = deleteTarget === "all";
    try {
      const response = await fetch(clearAll ? "/api/bills?all=1" : `/api/bills?id=${deleteTarget.id}`, { method: "DELETE" });
      const result = (await response.json()) as { deleted?: number; error?: string };
      if (!response.ok) throw new Error(result.error ?? "Unable to delete billing records.");
      setDeleteTarget(null);
      await loadData();
      setToast(clearAll
        ? `${result.deleted ?? 0} bills cleared from the ledger`
        : `${deleteTarget.serialNumber} deleted`);
    } catch (deleteError) {
      setError(deleteError instanceof Error ? deleteError.message : "Unable to delete billing records.");
    } finally {
      setDeleting(false);
    }
  }
  function go(next: View) {
    if (next === "audit" && data?.user.role !== "Admin") return;
    if (next === "ledger") setFilters(defaultFilters);
    setView(next); setMobileNav(false); setError("");
  }
  function openVoucherPage(bill: Bill) {
    setVoucherPageBillId(bill.id);
    go("vouchers");
  }
  function toggleBillSelection(bill: Bill) {
    setSelectedBillIds((current) => {
      const next = new Set(current);
      if (next.has(bill.id)) next.delete(bill.id); else next.add(bill.id);
      return next;
    });
  }
  function toggleAllVisible(bills: Bill[]) {
    setSelectedBillIds((current) => {
      const next = new Set(current);
      const allSelected = bills.every((bill) => next.has(bill.id));
      bills.forEach((bill) => allSelected ? next.delete(bill.id) : next.add(bill.id));
      return next;
    });
  }

  if (checking) return <div className="loading-page"><span className="brand-mark">AD</span><RefreshCw className="spin" /><p>Opening your local billing desk…</p></div>;
  if (!data) return <Login onLogin={() => { setChecking(true); loadData().finally(() => setChecking(false)); }} />;

  const pageTitle: Record<View, [string, string]> = {
    dashboard: ["Billing overview", "A live view of collections, dues and billing activity."],
    "new-bill": ["Create a new bill", "Enter billing details and generate a payment voucher."],
    vouchers: ["Payment vouchers", "Select, review and print vouchers from a dedicated workspace."],
    ledger: ["Billing ledger", "Search, filter, export and update every transaction."],
    history: ["Payment history", "See every payment grouped by party, item, bill and date."],
    "excel-chart": ["Excel bill chart", "Review and edit billing records in a familiar spreadsheet layout."],
    audit: ["Immutable audit chain", "A tamper-evident record of every important system action."],
    users: ["User access", "Manage Admin and Account department credentials."],
  };

  return (
    <div className="app-shell">
      <aside className={`sidebar ${mobileNav ? "open" : ""}`}>
        <div className="brand-lockup"><span className="brand-mark">AD</span><span><strong>Almerio</strong><small>Billing Desk</small></span></div>
        <nav><p>WORKSPACE</p>{nav.filter((item) => !item.adminOnly || data.user.role === "Admin").map(({ id, label, icon: Icon }) => (
          <button key={id} className={view === id ? "active" : ""} onClick={() => go(id)}><Icon size={18} />{label}{id === "ledger" && <em>{data.bills.filter((bill) => outstandingAmount(bill) > 0).length}</em>}{id === "history" && <em>{data.bills.length}</em>}</button>
        ))}</nav>
        <div className="sidebar-foot">
          <div className="security-card"><ShieldCheck size={19} /><div><strong>Local &amp; protected</strong><small>{data.user.role === "Admin" ? "Audit chain enabled" : "Role protection enabled"}</small></div></div>
          <div className="user-chip"><span>{data.user.displayName.split(" ").map((part) => part[0]).join("").slice(0, 2)}</span><div><strong>{data.user.displayName}</strong><small>{data.user.role}</small></div><button aria-label="Sign out" title="Sign out" onClick={signOut}><LogOut size={17} /></button></div>
        </div>
      </aside>
      {mobileNav && <button className="nav-scrim" aria-label="Close navigation" onClick={() => setMobileNav(false)} />}
      <main className="workspace">
        <header className="topbar">
          <button className="mobile-menu" aria-label="Open navigation" onClick={() => setMobileNav(true)}><Menu size={21} /></button>
          <div><h1>{pageTitle[view][0]}</h1><p>{pageTitle[view][1]}</p></div>
          <div className="top-actions"><span className="role-badge"><ShieldCheck size={15} />{data.user.role}</span><button className="secondary-button hide-mobile" onClick={() => setExportOpen(true)} disabled={!exportBills.length}><Download size={17} />Export</button><button className="primary-button" onClick={() => go("new-bill")}><Plus size={18} />New bill</button></div>
        </header>
        {error && <div className="page-alert"><CircleAlert size={17} /><span>{error}</span><button aria-label="Dismiss error" onClick={() => setError("")}><X size={16} /></button></div>}

        {view === "dashboard" && <div className="page-content">
          <Filters filters={filters} setFilters={setFilters} bills={data.bills} />
          <section className="metrics-grid">
            <MetricCard label="Gross billed" value={totals.count ? inr.format(totals.total) : "—"} detail={totals.count ? `${totals.count} filtered records` : "No billing data"} icon={BadgeIndianRupee} tone="green" />
            <MetricCard label="Paid & settled" value={totals.count ? inr.format(totals.paid) : "—"} detail={totals.count ? `${totals.total ? Math.round((totals.paid / totals.total) * 100) : 0}% paid` : "No billing data"} icon={WalletCards} tone="blue" />
            <MetricCard label="Pending dues" value={totals.count ? inr.format(totals.due) : "—"} detail={totals.count ? `${filteredBills.filter((bill) => outstandingAmount(bill) > 0).length} bills with balance` : "No billing data"} icon={Clock3} tone="amber" />
            <MetricCard label="Average bill" value={totals.count ? inr.format(totals.total / totals.count) : "—"} detail={totals.count ? "Across current view" : "No billing data"} icon={TrendingUp} tone="plum" />
          </section>
          <section className="dashboard-grid">
            <article className="panel category-panel">
              <div className="panel-heading"><div><p className="eyebrow">BILLING MIX</p><h2>Value by category</h2></div><Activity size={19} /></div>
              <div className="bar-list">{categoryStats.length ? categoryStats.map((stat) => <div className="bar-row" key={stat.name}><div><span>{stat.name}</span><strong>{inr.format(stat.value)}</strong></div><i><b style={{ width: stat.width }} /></i></div>) : <p className="muted">No category data in this view.</p>}</div>
              <div className="collection-ring" style={{ "--progress": `${totals.total ? (totals.paid / totals.total) * 360 : 0}deg` } as React.CSSProperties}><div><strong>{totals.count ? `${totals.total ? Math.round((totals.paid / totals.total) * 100) : 0}%` : "—"}</strong><small>{totals.count ? "paid" : "no data"}</small></div></div>
            </article>
            {data.user.role === "Admin" ? <article className="panel activity-panel">
              <div className="panel-heading"><div><p className="eyebrow">RECENT CONTROL EVENTS</p><h2>Audit activity</h2></div><button onClick={() => go("audit")}>View chain</button></div>
              <div className="activity-list">{data.audit.length ? data.audit.slice(0, 5).map((entry) => <div key={entry.id}><span className={`activity-dot ${entry.action.includes("STATUS") ? "amber" : entry.action.includes("USER") ? "blue" : ""}`}><Fingerprint size={15} /></span><div><strong>{auditDetailsLabel(entry)}</strong><small>{entry.username} · {dateTimeLabel(entry.createdAt)}</small></div></div>) : <div className="panel-blank"><Fingerprint size={20} /><span>No audit activity</span></div>}</div>
            </article> : <article className="panel activity-panel">
              <div className="panel-heading"><div><p className="eyebrow">PAYMENT SNAPSHOT</p><h2>Billing status</h2></div><WalletCards size={19} /></div>
              <div className="payment-snapshot"><div><StatusPill status="Paid" /><strong>{totals.count ? filteredBills.filter((bill) => billPaymentState(bill) === "Paid").length : "—"}</strong></div><div><StatusPill status="Partial" /><strong>{totals.count ? filteredBills.filter((bill) => billPaymentState(bill) === "Partial").length : "—"}</strong></div><div><StatusPill status="Due" /><strong>{totals.count ? filteredBills.filter((bill) => billPaymentState(bill) === "Due").length : "—"}</strong></div><p>{totals.count ? `${totals.count} bills in the current view` : "No billing data in the current view"}</p></div>
            </article>}
          </section>
          <section className="panel recent-panel"><div className="panel-heading"><div><p className="eyebrow">LATEST RECORDS</p><h2>Recent billing activity</h2></div><button onClick={() => go("ledger")}>Open full ledger</button></div><BillTable bills={filteredBills.slice(0, 5)} onVoucher={openVoucherPage} onStatus={setPaymentTarget} dense /></section>
        </div>}

        {view === "new-bill" && <div className="page-content bill-layout">
          <form className="panel bill-form" onSubmit={saveBill}>
            <div className="form-section-title"><span>01</span><div><h2>Bill identity</h2><p>Reference and party information</p></div></div>
            <div className="form-grid">
              <label>Date *<input required type="date" value={draft.date} onChange={(e) => setDraft({ ...draft, date: e.target.value })} /></label>
              <label>Serial number<input disabled value={data.nextSerial} /></label>
              <label>Bill number *<input required placeholder="e.g. AIS/25-26/054" value={draft.billNumber} onChange={(e) => setDraft({ ...draft, billNumber: e.target.value })} /></label>
              <label>P.R. number<input placeholder="e.g. PR-2311" value={draft.prNumber} onChange={(e) => setDraft({ ...draft, prNumber: e.target.value })} /></label>
              <label>Party name *<input required list="party-name-list" placeholder="Search or enter party" value={draft.partyName} onChange={(e) => updateDraftParty(e.target.value)} /><datalist id="party-name-list">{[...new Set(data.bills.map((bill) => bill.partyName))].sort().map((party) => <option key={party} value={party} />)}</datalist></label>
              <label>GST number (optional)<input list="gst-number-list" placeholder="Auto-filled for saved parties" value={draft.gstNumber} onChange={(e) => setDraft({ ...draft, gstNumber: e.target.value.toUpperCase() })} /><small className="field-help">Suggested from the party&apos;s latest bill and always editable.</small><datalist id="gst-number-list">{[...new Set(data.bills.map((bill) => bill.gstNumber).filter(Boolean))].sort().map((gstNumber) => <option key={gstNumber} value={gstNumber} />)}</datalist></label>
              <label className="span-2">Major item *<input required placeholder="Primary product, good or service" value={draft.majorItem} onChange={(e) => setDraft({ ...draft, majorItem: e.target.value })} /></label>
              <label>Category *<input required list="category-list" placeholder="Engineering" value={draft.category} onChange={(e) => setDraft({ ...draft, category: e.target.value })} /><datalist id="category-list"><option>Engineering</option><option>Avionics</option><option>Materials</option><option>Services</option><option>Logistics</option></datalist></label>
              <label>Area *<input required placeholder="Mohali" value={draft.area} onChange={(e) => setDraft({ ...draft, area: e.target.value })} /></label>
              <div className="state-field"><label htmlFor="state-code-search">State / Union territory *</label><StateCodePicker value={draft.stateCode} onChange={(stateCode) => setDraft({ ...draft, stateCode })} /></div>
            </div>
            <div className="form-section-title"><span>02</span><div><h2>Tax computation</h2><p>GST, TDS and final payable amount</p></div></div>
            <div className="form-grid">
              <label>Base price (₹) *<input required min="0" step="0.01" type="number" placeholder="0.00" value={draft.basePrice} onChange={(e) => setDraft({ ...draft, basePrice: e.target.value })} /></label>
              <label>GST bracket (optional)<select value={draft.gstPercent} onChange={(e) => setDraft({ ...draft, gstPercent: e.target.value as BillDraft["gstPercent"] })}><option value="0">No GST</option><option value="5">5%</option><option value="18">18%</option><option value="40">40%</option></select></label>
              <label>TDS method (optional)<select value={draft.tdsType} onChange={(e) => setDraft({ ...draft, tdsType: e.target.value as TdsType })}><option value="percent">Percentage of base</option><option value="amount">Manual amount</option></select></label>
              <label>TDS {draft.tdsType === "percent" ? "(%)" : "(₹)"} (optional)<input min="0" step="0.01" type="number" placeholder="0" value={draft.tdsInput} onChange={(e) => setDraft({ ...draft, tdsInput: e.target.value })} /></label>
            </div>
            <div className="calculation-strip"><div><span>Base price</span><strong>{inr.format(base)}</strong></div><b>+</b><div><span>GST ({draft.gstPercent}%)</span><strong>{inr.format(gstAmount)}</strong></div><b>−</b><div><span>TDS</span><strong>{inr.format(tdsAmount)}</strong></div><b>=</b><div className="final"><span>Final amount</span><strong>{inr.format(finalAmount)}</strong></div></div>
            <div className="form-section-title"><span>03</span><div><h2>Payment &amp; voucher</h2><p>Status, payment method and reference details</p></div></div>
            <div className="status-choice">
              <button type="button" className={draftPaymentState === "Paid" ? "selected paid" : ""} onClick={() => setDraft({ ...draft, status: "Paid", paidAmount: String(finalAmount) })}><Check size={19} /><span><strong>Fully paid</strong><small>Pay the complete bill amount</small></span></button>
              <button type="button" className={partialPaymentSelected ? "selected partial" : ""} onClick={() => setDraft({ ...draft, status: "Due", paidAmount: draftPaidAmount > 0 && draftPaidAmount < finalAmount ? draft.paidAmount : "" })}><WalletCards size={19} /><span><strong>Part payment</strong><small>Pay only part of the amount</small></span></button>
              <button type="button" className={draftPaymentState === "Due" && draft.paidAmount !== "" ? "selected due" : ""} onClick={() => setDraft({ ...draft, status: "Due", paidAmount: "0" })}><Clock3 size={19} /><span><strong>Not paid</strong><small>The complete amount remains due</small></span></button>
            </div>
            <div className="form-grid">
              {partialPaymentSelected && <label>Amount pay (₹)<input min="0" max={finalAmount} step="0.01" type="number" value={draft.paidAmount} onChange={(e) => { const paid = Number(e.target.value) || 0; setDraft({ ...draft, paidAmount: e.target.value, status: paid >= finalAmount && finalAmount > 0 ? "Paid" : "Due" }); }} /><small className="field-help">Balance left: {inr.format(Math.max(0, finalAmount - draftPaidAmount))}</small></label>}
              {paymentDetailsVisible && <>
                <label>Payment method<select value={draft.paymentMethod} onChange={(e) => setDraft({ ...draft, paymentMethod: e.target.value as PaymentMethod, paymentMethodOther: e.target.value === "Other" ? draft.paymentMethodOther : "" })}><option>GPay</option><option>Account Transfer</option><option>Cheque</option><option>Cash</option><option>Other</option></select></label>
                {draft.paymentMethod === "Other" && <label>Another method *<input required placeholder="Enter payment method" value={draft.paymentMethodOther} onChange={(e) => setDraft({ ...draft, paymentMethodOther: e.target.value })} /></label>}
                {draft.paymentMethod === "Cheque" && <label>Cheque number<input placeholder="Optional" value={draft.chequeNumber} onChange={(e) => setDraft({ ...draft, chequeNumber: e.target.value })} /></label>}
                <label>Payment date<input type="date" value={draft.chequeDate} onChange={(e) => setDraft({ ...draft, chequeDate: e.target.value })} /></label>
              </>}
              <label className="span-2">Internal notes<textarea rows={3} placeholder="Optional private note" value={draft.notes} onChange={(e) => setDraft({ ...draft, notes: e.target.value })} /></label>
            </div>
            <div className="form-actions"><button type="button" className="secondary-button" onClick={() => setDraft(emptyDraft)}>Reset form</button><button className="primary-button" disabled={saving}>{saving ? <RefreshCw className="spin" size={18} /> : <ReceiptIndianRupee size={18} />}{saving ? "Saving…" : "Save & generate voucher"}</button></div>
          </form>
          <aside className="bill-summary">
            <div className="summary-card"><p className="eyebrow">LIVE SUMMARY</p><h2>{draft.partyName || "New billing entry"}</h2><span>{draft.majorItem || "Major item will appear here"}</span><dl><div><dt>Serial</dt><dd>{data.nextSerial}</dd></div><div><dt>Bill date</dt><dd>{dateLabel(draft.date)}</dd></div><div><dt>GST</dt><dd>{draft.gstPercent === "0" ? "Not applied" : `${draft.gstPercent}%`}</dd></div><div><dt>Payment</dt><dd>{draft.paymentMethod === "Other" ? draft.paymentMethodOther || "Other" : draft.paymentMethod}</dd></div><div><dt>Status</dt><dd><StatusPill status={draftPaymentState} /></dd></div><div><dt>Paid</dt><dd>{inr.format(draftPaidAmount)}</dd></div><div><dt>Balance left</dt><dd>{inr.format(Math.max(0, finalAmount - draftPaidAmount))}</dd></div></dl><div className="summary-total"><span>Amount payable</span><strong>{inr.format(finalAmount)}</strong><small>{amountWords(finalAmount)}</small></div></div>
            <div className="summary-tip"><ShieldCheck size={19} /><div><strong>Recorded with accountability</strong><p>Saving creates a chained audit record attributed to {data.user.username}.</p></div></div>
          </aside>
        </div>}

        {view === "vouchers" && <VoucherWorkspace bills={data.bills} selectedId={voucherPageBillId} onSelect={setVoucherPageBillId} onCreate={() => go("new-bill")} />}

        {view === "history" && <PaymentHistoryView payments={data.paymentHistory} bills={data.bills} />}

        {view === "ledger" && <div className="page-content">
          <div className="ledger-toolbar"><Filters compact filters={filters} setFilters={setFilters} bills={data.bills} /><div>{data.user.role === "Admin" && <button className="danger-outline-button" onClick={() => setDeleteTarget("all")} disabled={!data.bills.length}><Trash2 size={17} />Clear ledger</button>}<button className="secondary-button" onClick={() => setFilters(defaultFilters)}><Filter size={17} />Reset</button><button className="primary-button" onClick={() => setExportOpen(true)} disabled={!activeLedgerBills.length}><Download size={17} />Export {activeLedgerBills.length}</button></div></div>
          <div className="ledger-printbar"><div><Printer size={17} /><span><strong>Active bills only</strong><small>Fully paid bills move out of the ledger and remain available in Payment History.</small></span></div><div><button className="primary-button" disabled={!selectedLedgerBills.length} onClick={() => openBillPrintTab(selectedLedgerBills)}><Printer size={16} />Print selected ({selectedLedgerBills.length})</button><button className="secondary-button" disabled={!activeLedgerBills.length} onClick={() => openBillPrintTab(activeLedgerBills)}><Printer size={16} />Print current view ({activeLedgerBills.length})</button></div></div>
          <div className="ledger-stats"><span><b>{activeLedgerBills.length}</b> active records</span><span><i className="partial-dot" /><b>{activeLedgerBills.filter((bill) => billPaymentState(bill) === "Partial").length}</b> part-paid</span><span><i className="due-dot" /><b>{activeLedgerBills.filter((bill) => billPaymentState(bill) === "Due").length}</b> unpaid</span><span className="ledger-total">Outstanding {inr.format(activeLedgerBills.reduce((sum, bill) => sum + outstandingAmount(bill), 0))}</span></div>
          <section className="panel ledger-panel"><BillTable bills={activeLedgerBills} onVoucher={openVoucherPage} onStatus={setPaymentTarget} onPrint={(bill) => openBillPrintTab([bill])} selectedIds={selectedBillIds} onSelect={toggleBillSelection} onSelectAll={toggleAllVisible} onDelete={data.user.role === "Admin" ? setDeleteTarget : undefined} showDueAmount /></section>
        </div>}

        {view === "excel-chart" && <ExcelBillChart bills={data.bills} onSave={updateBill} />}

        {view === "audit" && data.user.role === "Admin" && <div className="page-content audit-layout">
          <section className="audit-hero"><div><span className="round-icon"><Fingerprint size={23} /></span><p className="eyebrow">CHAIN STATUS</p><h2>Audit trail verified</h2><p>Each event includes the fingerprint of the previous event. Database triggers prevent edits or deletion.</p></div><div className="chain-stat"><strong>{data.audit.length}</strong><span>events loaded</span><small><Check size={14} />Chain protection active</small></div></section>
          <section className="panel audit-panel"><div className="panel-heading"><div><p className="eyebrow">ACTIVITY LEDGER</p><h2>Most recent system events</h2></div><span className="hash-key"><Fingerprint size={14} />SHA-256 fingerprints</span></div><div className="audit-list">{data.audit.map((entry, index) => <article key={entry.id}><div className="chain-line"><span>{data.audit.length - index}</span><i /></div><div className="audit-event"><div className="audit-top"><span className="action-tag">{entry.action.replaceAll("_", " ")}</span><time>{dateTimeLabel(entry.createdAt)}</time></div><h3>{auditDetailsLabel(entry)}</h3><p><b>{entry.username}</b> · {entry.role} · {entry.entityType} #{entry.entityId}</p><div className="hash-row"><Fingerprint size={13} /><span>{entry.hash}</span></div></div></article>)}</div></section>
        </div>}
        {view === "users" && data.user.role === "Admin" && <UserManagement data={data} reload={loadData} notify={setToast} />}
      </main>
      {toast && <div className="toast"><Check size={17} />{toast}</div>}
      {exportOpen && <ExportDialog bills={exportBills} onClose={() => setExportOpen(false)} />}
      {paymentTarget && <PaymentUpdateDialog bill={paymentTarget} busy={paymentSaving} onClose={() => setPaymentTarget(null)} onSave={recordPayment} />}
      {deleteTarget && <DeleteConfirm target={deleteTarget} totalBills={data.bills.length} busy={deleting} onCancel={() => setDeleteTarget(null)} onConfirm={confirmDelete} />}
    </div>
  );
}

function UserManagement({ data, reload, notify }: { data: DashboardPayload; reload: () => Promise<void>; notify: (value: string) => void }) {
  const [form, setForm] = useState({ username: "", displayName: "", role: "Account" as Role, password: "" });
  const [editing, setEditing] = useState<AppUser | null>(null);
  const [editForm, setEditForm] = useState({ username: "", displayName: "", role: "Account" as Role, active: true, password: "" });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  async function createUser(event: FormEvent) {
    event.preventDefault(); setBusy(true); setError("");
    const response = await fetch("/api/users", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
    const result = (await response.json()) as { user?: AppUser; error?: string };
    if (!response.ok) setError(result.error ?? "Unable to create user.");
    else { setForm({ username: "", displayName: "", role: "Account", password: "" }); await reload(); notify(`${result.user?.username} added`); }
    setBusy(false);
  }
  async function toggleUser(user: AppUser) {
    setError("");
    const response = await fetch("/api/users", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: user.id, active: !user.active }) });
    const result = (await response.json()) as { error?: string };
    if (!response.ok) setError(result.error ?? "Unable to update user.");
    else { await reload(); notify(`${user.username} ${user.active ? "deactivated" : "activated"}`); }
  }
  function editUser(user: AppUser) {
    setEditing(user);
    setEditForm({ username: user.username, displayName: user.displayName, role: user.role, active: user.active, password: "" });
    setError("");
  }
  async function updateUser(event: FormEvent) {
    event.preventDefault();
    if (!editing) return;
    setBusy(true);
    setError("");
    try {
      const response = await fetch("/api/users", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: editing.id, ...editForm }) });
      const result = (await response.json()) as { user?: AppUser; error?: string };
      if (!response.ok || !result.user) throw new Error(result.error ?? "Unable to update user.");
      await reload();
      notify(`${result.user.username} updated`);
      setEditing(null);
    } catch (updateError) {
      setError(updateError instanceof Error ? updateError.message : "Unable to update user.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="page-content users-layout">
      <section className="panel user-list-panel"><div className="panel-heading"><div><p className="eyebrow">AUTHORISED TEAM</p><h2>{data.users.length} local accounts</h2></div><Users size={20} /></div><div className="user-list">{data.users.map((user) => <article key={user.id}><span className="user-avatar">{user.displayName.split(" ").map((part) => part[0]).join("").slice(0, 2)}</span><div><strong>{user.displayName}</strong><small>@{user.username}</small></div><span className={`role-chip ${user.role.toLowerCase()}`}>{user.role}</span><span className={`access-state ${user.active ? "active" : ""}`}><i />{user.active ? "Active" : "Inactive"}</span><div className="user-actions"><button className="secondary-button small" onClick={() => editUser(user)}><Pencil size={13} />Edit</button><button className="secondary-button small" disabled={user.id === data.user.id} onClick={() => toggleUser(user)}>{user.active ? "Deactivate" : "Activate"}</button></div></article>)}</div></section>
      {editing ? <form className="panel add-user-panel edit-user-panel" onSubmit={updateUser}><span className="round-icon"><Pencil size={21} /></span><p className="eyebrow">EDIT ACCOUNT</p><h2>{editing.displayName}</h2><p className="muted">Update the account name, sign-in details and access.</p><label>Display name<input required minLength={2} placeholder="Full name or department" value={editForm.displayName} onChange={(e) => setEditForm({ ...editForm, displayName: e.target.value })} /></label><label>Username<input required pattern="[a-zA-Z0-9._-]{3,30}" value={editForm.username} onChange={(e) => setEditForm({ ...editForm, username: e.target.value })} /></label><label>Role<select disabled={editing.id === data.user.id} value={editForm.role} onChange={(e) => setEditForm({ ...editForm, role: e.target.value as Role })}><option>Account</option><option>Admin</option></select></label><label>Status<select disabled={editing.id === data.user.id} value={editForm.active ? "Active" : "Inactive"} onChange={(e) => setEditForm({ ...editForm, active: e.target.value === "Active" })}><option>Active</option><option>Inactive</option></select></label><label>New password<input minLength={6} type="password" autoComplete="new-password" placeholder="Leave blank to keep current password" value={editForm.password} onChange={(e) => setEditForm({ ...editForm, password: e.target.value })} /></label>{editing.id === data.user.id && <p className="current-user-note"><ShieldCheck size={14} />Your signed-in Admin role and active status are protected.</p>}{error && <div className="form-error"><CircleAlert size={16} />{error}</div>}<div className="user-form-actions"><button type="button" className="secondary-button" onClick={() => { setEditing(null); setError(""); }}>Cancel</button><button className="primary-button" disabled={busy}><Save size={17} />{busy ? "Saving…" : "Save changes"}</button></div></form> : <form className="panel add-user-panel" onSubmit={createUser}><span className="round-icon"><UserCog size={22} /></span><p className="eyebrow">ADMIN CONTROL</p><h2>Add a local user</h2><p className="muted">Create access for an administrator or Accounts Department team member.</p><label>Display name<input required placeholder="Full name or department" value={form.displayName} onChange={(e) => setForm({ ...form, displayName: e.target.value })} /></label><label>Username<input required pattern="[a-zA-Z0-9._-]{3,30}" placeholder="e.g. accounts2" value={form.username} onChange={(e) => setForm({ ...form, username: e.target.value })} /></label><label>Role<select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value as Role })}><option>Account</option><option>Admin</option></select></label><label>Initial password<input required minLength={6} type="password" placeholder="Minimum 6 characters" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} /></label>{error && <div className="form-error"><CircleAlert size={16} />{error}</div>}<button className="primary-button wide" disabled={busy}><Plus size={18} />{busy ? "Creating…" : "Create user"}</button><p className="security-note"><ShieldCheck size={15} />Only Admin users can manage local accounts.</p></form>}
    </div>
  );
}
