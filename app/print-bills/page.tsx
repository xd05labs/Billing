"use client";

import { ArrowLeft, Printer, RefreshCw } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { Bill, DashboardPayload } from "../../lib/types";
import { VoucherPaper } from "../BillingApp";

export default function PrintBillsPage() {
  const [bills, setBills] = useState<Bill[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const printStarted = useRef(false);

  useEffect(() => {
    const ids = new Set(
      new URLSearchParams(window.location.search).get("ids")?.split(",").map(Number).filter(Number.isInteger) ?? [],
    );
    fetch("/api/bootstrap", { cache: "no-store" })
      .then(async (response) => {
        const result = (await response.json()) as DashboardPayload & { error?: string };
        if (!response.ok) throw new Error(result.error ?? "Unable to load bills for printing.");
        const selected = result.bills.filter((bill) => ids.has(bill.id));
        if (!selected.length) throw new Error("No matching bills were found.");
        setBills(selected);
      })
      .catch((loadError) => setError(loadError instanceof Error ? loadError.message : "Unable to load bills for printing."))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (!bills.length || printStarted.current) return;
    printStarted.current = true;
    const timeout = window.setTimeout(() => window.print(), 450);
    return () => window.clearTimeout(timeout);
  }, [bills]);

  if (loading) return <main className="print-tab-status"><RefreshCw className="spin" /><h1>Preparing bills…</h1></main>;
  if (error) return <main className="print-tab-status"><h1>Unable to prepare print view</h1><p>{error}</p><button className="secondary-button" onClick={() => window.close()}><ArrowLeft size={17} />Close tab</button></main>;

  return (
    <main className="print-tab-shell">
      <header className="print-tab-toolbar no-print">
        <div><strong>{bills.length} {bills.length === 1 ? "bill" : "bills"} ready</strong><span>Each bill is formatted to one A4 page.</span></div>
        <button className="secondary-button" onClick={() => window.close()}><ArrowLeft size={17} />Close</button>
        <button className="primary-button" onClick={() => window.print()}><Printer size={17} />Print</button>
      </header>
      <section className="print-page-list">{bills.map((bill) => <VoucherPaper key={bill.id} bill={bill} />)}</section>
    </main>
  );
}
