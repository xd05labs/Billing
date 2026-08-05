import { a as require_react, s as __toESM, t as require_jsx_runtime } from "../index.js";
import { VoucherPaper, n as Printer, r as createLucideIcon, t as RefreshCw } from "./BillingApp-BgXOvzSy.js";
//#region node_modules/lucide-react/dist/esm/icons/arrow-left.js
/**
* @license lucide-react v0.468.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ArrowLeft = createLucideIcon("ArrowLeft", [["path", {
	d: "m12 19-7-7 7-7",
	key: "1l729n"
}], ["path", {
	d: "M19 12H5",
	key: "x3x0zl"
}]]);
//#endregion
//#region app/print-bills/page.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
function PrintBillsPage() {
	const [bills, setBills] = (0, import_react.useState)([]);
	const [error, setError] = (0, import_react.useState)("");
	const [loading, setLoading] = (0, import_react.useState)(true);
	const printStarted = (0, import_react.useRef)(false);
	(0, import_react.useEffect)(() => {
		const ids = new Set(new URLSearchParams(window.location.search).get("ids")?.split(",").map(Number).filter(Number.isInteger) ?? []);
		fetch("/api/bootstrap", { cache: "no-store" }).then(async (response) => {
			const result = await response.json();
			if (!response.ok) throw new Error(result.error ?? "Unable to load bills for printing.");
			const selected = result.bills.filter((bill) => ids.has(bill.id));
			if (!selected.length) throw new Error("No matching bills were found.");
			setBills(selected);
		}).catch((loadError) => setError(loadError instanceof Error ? loadError.message : "Unable to load bills for printing.")).finally(() => setLoading(false));
	}, []);
	(0, import_react.useEffect)(() => {
		if (!bills.length || printStarted.current) return;
		printStarted.current = true;
		const timeout = window.setTimeout(() => window.print(), 450);
		return () => window.clearTimeout(timeout);
	}, [bills]);
	if (loading) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "print-tab-status",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "spin" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: "Preparing bills…" })]
	});
	if (error) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "print-tab-status",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: "Unable to prepare print view" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: error }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				className: "secondary-button",
				onClick: () => window.close(),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { size: 17 }), "Close tab"]
			})
		]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "print-tab-shell",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
			className: "print-tab-toolbar no-print",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: [
					bills.length,
					" ",
					bills.length === 1 ? "bill" : "bills",
					" ready"
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Each bill is formatted to one A4 page." })] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					className: "secondary-button",
					onClick: () => window.close(),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { size: 17 }), "Close"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					className: "primary-button",
					onClick: () => window.print(),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Printer, { size: 17 }), "Print"]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "print-page-list",
			children: bills.map((bill) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VoucherPaper, { bill }, bill.id))
		})]
	});
}
//#endregion
export { PrintBillsPage as default };
