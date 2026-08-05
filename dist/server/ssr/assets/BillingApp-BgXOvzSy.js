import { a as require_react, s as __toESM, t as require_jsx_runtime } from "../index.js";
//#region node_modules/lucide-react/dist/esm/shared/src/utils.js
var import_react = /* @__PURE__ */ __toESM(require_react());
/**
* @license lucide-react v0.468.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var toKebabCase = (string) => string.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
var mergeClasses = (...classes) => classes.filter((className, index, array) => {
	return Boolean(className) && className.trim() !== "" && array.indexOf(className) === index;
}).join(" ").trim();
//#endregion
//#region node_modules/lucide-react/dist/esm/defaultAttributes.js
/**
* @license lucide-react v0.468.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var defaultAttributes = {
	xmlns: "http://www.w3.org/2000/svg",
	width: 24,
	height: 24,
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	strokeWidth: 2,
	strokeLinecap: "round",
	strokeLinejoin: "round"
};
//#endregion
//#region node_modules/lucide-react/dist/esm/Icon.js
/**
* @license lucide-react v0.468.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Icon = (0, import_react.forwardRef)(({ color = "currentColor", size = 24, strokeWidth = 2, absoluteStrokeWidth, className = "", children, iconNode, ...rest }, ref) => {
	return (0, import_react.createElement)("svg", {
		ref,
		...defaultAttributes,
		width: size,
		height: size,
		stroke: color,
		strokeWidth: absoluteStrokeWidth ? Number(strokeWidth) * 24 / Number(size) : strokeWidth,
		className: mergeClasses("lucide", className),
		...rest
	}, [...iconNode.map(([tag, attrs]) => (0, import_react.createElement)(tag, attrs)), ...Array.isArray(children) ? children : [children]]);
});
//#endregion
//#region node_modules/lucide-react/dist/esm/createLucideIcon.js
/**
* @license lucide-react v0.468.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var createLucideIcon = (iconName, iconNode) => {
	const Component = (0, import_react.forwardRef)(({ className, ...props }, ref) => (0, import_react.createElement)(Icon, {
		ref,
		iconNode,
		className: mergeClasses(`lucide-${toKebabCase(iconName)}`, className),
		...props
	}));
	Component.displayName = `${iconName}`;
	return Component;
};
//#endregion
//#region node_modules/lucide-react/dist/esm/icons/activity.js
/**
* @license lucide-react v0.468.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Activity = createLucideIcon("Activity", [["path", {
	d: "M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",
	key: "169zse"
}]]);
//#endregion
//#region node_modules/lucide-react/dist/esm/icons/badge-indian-rupee.js
/**
* @license lucide-react v0.468.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var BadgeIndianRupee = createLucideIcon("BadgeIndianRupee", [
	["path", {
		d: "M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z",
		key: "3c2336"
	}],
	["path", {
		d: "M8 8h8",
		key: "1bis0t"
	}],
	["path", {
		d: "M8 12h8",
		key: "1wcyev"
	}],
	["path", {
		d: "m13 17-5-1h1a4 4 0 0 0 0-8",
		key: "nu2bwa"
	}]
]);
//#endregion
//#region node_modules/lucide-react/dist/esm/icons/book-open.js
/**
* @license lucide-react v0.468.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var BookOpen = createLucideIcon("BookOpen", [["path", {
	d: "M12 7v14",
	key: "1akyts"
}], ["path", {
	d: "M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",
	key: "ruj8y"
}]]);
//#endregion
//#region node_modules/lucide-react/dist/esm/icons/calendar-days.js
/**
* @license lucide-react v0.468.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var CalendarDays = createLucideIcon("CalendarDays", [
	["path", {
		d: "M8 2v4",
		key: "1cmpym"
	}],
	["path", {
		d: "M16 2v4",
		key: "4m81vk"
	}],
	["rect", {
		width: "18",
		height: "18",
		x: "3",
		y: "4",
		rx: "2",
		key: "1hopcy"
	}],
	["path", {
		d: "M3 10h18",
		key: "8toen8"
	}],
	["path", {
		d: "M8 14h.01",
		key: "6423bh"
	}],
	["path", {
		d: "M12 14h.01",
		key: "1etili"
	}],
	["path", {
		d: "M16 14h.01",
		key: "1gbofw"
	}],
	["path", {
		d: "M8 18h.01",
		key: "lrp35t"
	}],
	["path", {
		d: "M12 18h.01",
		key: "mhygvu"
	}],
	["path", {
		d: "M16 18h.01",
		key: "kzsmim"
	}]
]);
//#endregion
//#region node_modules/lucide-react/dist/esm/icons/check.js
/**
* @license lucide-react v0.468.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Check = createLucideIcon("Check", [["path", {
	d: "M20 6 9 17l-5-5",
	key: "1gmf2c"
}]]);
//#endregion
//#region node_modules/lucide-react/dist/esm/icons/chevron-down.js
/**
* @license lucide-react v0.468.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ChevronDown = createLucideIcon("ChevronDown", [["path", {
	d: "m6 9 6 6 6-6",
	key: "qrunsl"
}]]);
//#endregion
//#region node_modules/lucide-react/dist/esm/icons/chevron-left.js
/**
* @license lucide-react v0.468.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ChevronLeft = createLucideIcon("ChevronLeft", [["path", {
	d: "m15 18-6-6 6-6",
	key: "1wnfg3"
}]]);
//#endregion
//#region node_modules/lucide-react/dist/esm/icons/chevron-right.js
/**
* @license lucide-react v0.468.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ChevronRight = createLucideIcon("ChevronRight", [["path", {
	d: "m9 18 6-6-6-6",
	key: "mthhwq"
}]]);
//#endregion
//#region node_modules/lucide-react/dist/esm/icons/circle-alert.js
/**
* @license lucide-react v0.468.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var CircleAlert = createLucideIcon("CircleAlert", [
	["circle", {
		cx: "12",
		cy: "12",
		r: "10",
		key: "1mglay"
	}],
	["line", {
		x1: "12",
		x2: "12",
		y1: "8",
		y2: "12",
		key: "1pkeuh"
	}],
	["line", {
		x1: "12",
		x2: "12.01",
		y1: "16",
		y2: "16",
		key: "4dfq90"
	}]
]);
//#endregion
//#region node_modules/lucide-react/dist/esm/icons/clock-3.js
/**
* @license lucide-react v0.468.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Clock3 = createLucideIcon("Clock3", [["circle", {
	cx: "12",
	cy: "12",
	r: "10",
	key: "1mglay"
}], ["polyline", {
	points: "12 6 12 12 16.5 12",
	key: "1aq6pp"
}]]);
//#endregion
//#region node_modules/lucide-react/dist/esm/icons/download.js
/**
* @license lucide-react v0.468.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Download = createLucideIcon("Download", [
	["path", {
		d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",
		key: "ih7n3h"
	}],
	["polyline", {
		points: "7 10 12 15 17 10",
		key: "2ggqvy"
	}],
	["line", {
		x1: "12",
		x2: "12",
		y1: "15",
		y2: "3",
		key: "1vk2je"
	}]
]);
//#endregion
//#region node_modules/lucide-react/dist/esm/icons/file-plus-2.js
/**
* @license lucide-react v0.468.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var FilePlus2 = createLucideIcon("FilePlus2", [
	["path", {
		d: "M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4",
		key: "1pf5j1"
	}],
	["path", {
		d: "M14 2v4a2 2 0 0 0 2 2h4",
		key: "tnqrlb"
	}],
	["path", {
		d: "M3 15h6",
		key: "4e2qda"
	}],
	["path", {
		d: "M6 12v6",
		key: "1u72j0"
	}]
]);
//#endregion
//#region node_modules/lucide-react/dist/esm/icons/file-spreadsheet.js
/**
* @license lucide-react v0.468.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var FileSpreadsheet = createLucideIcon("FileSpreadsheet", [
	["path", {
		d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",
		key: "1rqfz7"
	}],
	["path", {
		d: "M14 2v4a2 2 0 0 0 2 2h4",
		key: "tnqrlb"
	}],
	["path", {
		d: "M8 13h2",
		key: "yr2amv"
	}],
	["path", {
		d: "M14 13h2",
		key: "un5t4a"
	}],
	["path", {
		d: "M8 17h2",
		key: "2yhykz"
	}],
	["path", {
		d: "M14 17h2",
		key: "10kma7"
	}]
]);
//#endregion
//#region node_modules/lucide-react/dist/esm/icons/file-text.js
/**
* @license lucide-react v0.468.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var FileText = createLucideIcon("FileText", [
	["path", {
		d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",
		key: "1rqfz7"
	}],
	["path", {
		d: "M14 2v4a2 2 0 0 0 2 2h4",
		key: "tnqrlb"
	}],
	["path", {
		d: "M10 9H8",
		key: "b1mrlr"
	}],
	["path", {
		d: "M16 13H8",
		key: "t4e002"
	}],
	["path", {
		d: "M16 17H8",
		key: "z1uh3a"
	}]
]);
//#endregion
//#region node_modules/lucide-react/dist/esm/icons/filter.js
/**
* @license lucide-react v0.468.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Filter = createLucideIcon("Filter", [["polygon", {
	points: "22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3",
	key: "1yg77f"
}]]);
//#endregion
//#region node_modules/lucide-react/dist/esm/icons/fingerprint.js
/**
* @license lucide-react v0.468.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Fingerprint = createLucideIcon("Fingerprint", [
	["path", {
		d: "M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4",
		key: "1nerag"
	}],
	["path", {
		d: "M14 13.12c0 2.38 0 6.38-1 8.88",
		key: "o46ks0"
	}],
	["path", {
		d: "M17.29 21.02c.12-.6.43-2.3.5-3.02",
		key: "ptglia"
	}],
	["path", {
		d: "M2 12a10 10 0 0 1 18-6",
		key: "ydlgp0"
	}],
	["path", {
		d: "M2 16h.01",
		key: "1gqxmh"
	}],
	["path", {
		d: "M21.8 16c.2-2 .131-5.354 0-6",
		key: "drycrb"
	}],
	["path", {
		d: "M5 19.5C5.5 18 6 15 6 12a6 6 0 0 1 .34-2",
		key: "1tidbn"
	}],
	["path", {
		d: "M8.65 22c.21-.66.45-1.32.57-2",
		key: "13wd9y"
	}],
	["path", {
		d: "M9 6.8a6 6 0 0 1 9 5.2v2",
		key: "1fr1j5"
	}]
]);
//#endregion
//#region node_modules/lucide-react/dist/esm/icons/history.js
/**
* @license lucide-react v0.468.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var History = createLucideIcon("History", [
	["path", {
		d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",
		key: "1357e3"
	}],
	["path", {
		d: "M3 3v5h5",
		key: "1xhq8a"
	}],
	["path", {
		d: "M12 7v5l4 2",
		key: "1fdv2h"
	}]
]);
//#endregion
//#region node_modules/lucide-react/dist/esm/icons/layout-dashboard.js
/**
* @license lucide-react v0.468.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var LayoutDashboard = createLucideIcon("LayoutDashboard", [
	["rect", {
		width: "7",
		height: "9",
		x: "3",
		y: "3",
		rx: "1",
		key: "10lvy0"
	}],
	["rect", {
		width: "7",
		height: "5",
		x: "14",
		y: "3",
		rx: "1",
		key: "16une8"
	}],
	["rect", {
		width: "7",
		height: "9",
		x: "14",
		y: "12",
		rx: "1",
		key: "1hutg5"
	}],
	["rect", {
		width: "7",
		height: "5",
		x: "3",
		y: "16",
		rx: "1",
		key: "ldoo1y"
	}]
]);
//#endregion
//#region node_modules/lucide-react/dist/esm/icons/lock-keyhole.js
/**
* @license lucide-react v0.468.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var LockKeyhole = createLucideIcon("LockKeyhole", [
	["circle", {
		cx: "12",
		cy: "16",
		r: "1",
		key: "1au0dj"
	}],
	["rect", {
		x: "3",
		y: "10",
		width: "18",
		height: "12",
		rx: "2",
		key: "6s8ecr"
	}],
	["path", {
		d: "M7 10V7a5 5 0 0 1 10 0v3",
		key: "1pqi11"
	}]
]);
//#endregion
//#region node_modules/lucide-react/dist/esm/icons/log-out.js
/**
* @license lucide-react v0.468.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var LogOut = createLucideIcon("LogOut", [
	["path", {
		d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4",
		key: "1uf3rs"
	}],
	["polyline", {
		points: "16 17 21 12 16 7",
		key: "1gabdz"
	}],
	["line", {
		x1: "21",
		x2: "9",
		y1: "12",
		y2: "12",
		key: "1uyos4"
	}]
]);
//#endregion
//#region node_modules/lucide-react/dist/esm/icons/menu.js
/**
* @license lucide-react v0.468.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Menu = createLucideIcon("Menu", [
	["line", {
		x1: "4",
		x2: "20",
		y1: "12",
		y2: "12",
		key: "1e0a9i"
	}],
	["line", {
		x1: "4",
		x2: "20",
		y1: "6",
		y2: "6",
		key: "1owob3"
	}],
	["line", {
		x1: "4",
		x2: "20",
		y1: "18",
		y2: "18",
		key: "yk5zj1"
	}]
]);
//#endregion
//#region node_modules/lucide-react/dist/esm/icons/pencil.js
/**
* @license lucide-react v0.468.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Pencil = createLucideIcon("Pencil", [["path", {
	d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
	key: "1a8usu"
}], ["path", {
	d: "m15 5 4 4",
	key: "1mk7zo"
}]]);
//#endregion
//#region node_modules/lucide-react/dist/esm/icons/plus.js
/**
* @license lucide-react v0.468.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Plus = createLucideIcon("Plus", [["path", {
	d: "M5 12h14",
	key: "1ays0h"
}], ["path", {
	d: "M12 5v14",
	key: "s699le"
}]]);
//#endregion
//#region node_modules/lucide-react/dist/esm/icons/printer.js
/**
* @license lucide-react v0.468.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Printer = createLucideIcon("Printer", [
	["path", {
		d: "M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2",
		key: "143wyd"
	}],
	["path", {
		d: "M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6",
		key: "1itne7"
	}],
	["rect", {
		x: "6",
		y: "14",
		width: "12",
		height: "8",
		rx: "1",
		key: "1ue0tg"
	}]
]);
//#endregion
//#region node_modules/lucide-react/dist/esm/icons/receipt-indian-rupee.js
/**
* @license lucide-react v0.468.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ReceiptIndianRupee = createLucideIcon("ReceiptIndianRupee", [
	["path", {
		d: "M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z",
		key: "q3az6g"
	}],
	["path", {
		d: "M8 7h8",
		key: "i86dvs"
	}],
	["path", {
		d: "M12 17.5 8 15h1a4 4 0 0 0 0-8",
		key: "grpkl4"
	}],
	["path", {
		d: "M8 11h8",
		key: "vwpz6n"
	}]
]);
//#endregion
//#region node_modules/lucide-react/dist/esm/icons/refresh-cw.js
/**
* @license lucide-react v0.468.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var RefreshCw = createLucideIcon("RefreshCw", [
	["path", {
		d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",
		key: "v9h5vc"
	}],
	["path", {
		d: "M21 3v5h-5",
		key: "1q7to0"
	}],
	["path", {
		d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",
		key: "3uifl3"
	}],
	["path", {
		d: "M8 16H3v5",
		key: "1cv678"
	}]
]);
//#endregion
//#region node_modules/lucide-react/dist/esm/icons/save.js
/**
* @license lucide-react v0.468.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Save = createLucideIcon("Save", [
	["path", {
		d: "M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",
		key: "1c8476"
	}],
	["path", {
		d: "M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7",
		key: "1ydtos"
	}],
	["path", {
		d: "M7 3v4a1 1 0 0 0 1 1h7",
		key: "t51u73"
	}]
]);
//#endregion
//#region node_modules/lucide-react/dist/esm/icons/search.js
/**
* @license lucide-react v0.468.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Search = createLucideIcon("Search", [["circle", {
	cx: "11",
	cy: "11",
	r: "8",
	key: "4ej97u"
}], ["path", {
	d: "m21 21-4.3-4.3",
	key: "1qie3q"
}]]);
//#endregion
//#region node_modules/lucide-react/dist/esm/icons/shield-check.js
/**
* @license lucide-react v0.468.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ShieldCheck = createLucideIcon("ShieldCheck", [["path", {
	d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
	key: "oel41y"
}], ["path", {
	d: "m9 12 2 2 4-4",
	key: "dzmm74"
}]]);
//#endregion
//#region node_modules/lucide-react/dist/esm/icons/trash-2.js
/**
* @license lucide-react v0.468.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Trash2 = createLucideIcon("Trash2", [
	["path", {
		d: "M3 6h18",
		key: "d0wm0j"
	}],
	["path", {
		d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",
		key: "4alrt4"
	}],
	["path", {
		d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",
		key: "v07s0e"
	}],
	["line", {
		x1: "10",
		x2: "10",
		y1: "11",
		y2: "17",
		key: "1uufr5"
	}],
	["line", {
		x1: "14",
		x2: "14",
		y1: "11",
		y2: "17",
		key: "xtxkd"
	}]
]);
//#endregion
//#region node_modules/lucide-react/dist/esm/icons/trending-up.js
/**
* @license lucide-react v0.468.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var TrendingUp = createLucideIcon("TrendingUp", [["polyline", {
	points: "22 7 13.5 15.5 8.5 10.5 2 17",
	key: "126l90"
}], ["polyline", {
	points: "16 7 22 7 22 13",
	key: "kwv8wd"
}]]);
//#endregion
//#region node_modules/lucide-react/dist/esm/icons/triangle-alert.js
/**
* @license lucide-react v0.468.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var TriangleAlert = createLucideIcon("TriangleAlert", [
	["path", {
		d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
		key: "wmoenq"
	}],
	["path", {
		d: "M12 9v4",
		key: "juzpu7"
	}],
	["path", {
		d: "M12 17h.01",
		key: "p32p05"
	}]
]);
//#endregion
//#region node_modules/lucide-react/dist/esm/icons/user-cog.js
/**
* @license lucide-react v0.468.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var UserCog = createLucideIcon("UserCog", [
	["circle", {
		cx: "18",
		cy: "15",
		r: "3",
		key: "gjjjvw"
	}],
	["circle", {
		cx: "9",
		cy: "7",
		r: "4",
		key: "nufk8"
	}],
	["path", {
		d: "M10 15H6a4 4 0 0 0-4 4v2",
		key: "1nfge6"
	}],
	["path", {
		d: "m21.7 16.4-.9-.3",
		key: "12j9ji"
	}],
	["path", {
		d: "m15.2 13.9-.9-.3",
		key: "1fdjdi"
	}],
	["path", {
		d: "m16.6 18.7.3-.9",
		key: "heedtr"
	}],
	["path", {
		d: "m19.1 12.2.3-.9",
		key: "1af3ki"
	}],
	["path", {
		d: "m19.6 18.7-.4-1",
		key: "1x9vze"
	}],
	["path", {
		d: "m16.8 12.3-.4-1",
		key: "vqeiwj"
	}],
	["path", {
		d: "m14.3 16.6 1-.4",
		key: "1qlj63"
	}],
	["path", {
		d: "m20.7 13.8 1-.4",
		key: "1v5t8k"
	}]
]);
//#endregion
//#region node_modules/lucide-react/dist/esm/icons/users.js
/**
* @license lucide-react v0.468.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Users = createLucideIcon("Users", [
	["path", {
		d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",
		key: "1yyitq"
	}],
	["circle", {
		cx: "9",
		cy: "7",
		r: "4",
		key: "nufk8"
	}],
	["path", {
		d: "M22 21v-2a4 4 0 0 0-3-3.87",
		key: "kshegd"
	}],
	["path", {
		d: "M16 3.13a4 4 0 0 1 0 7.75",
		key: "1da9ce"
	}]
]);
//#endregion
//#region node_modules/lucide-react/dist/esm/icons/wallet-cards.js
/**
* @license lucide-react v0.468.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var WalletCards = createLucideIcon("WalletCards", [
	["rect", {
		width: "18",
		height: "18",
		x: "3",
		y: "3",
		rx: "2",
		key: "afitv7"
	}],
	["path", {
		d: "M3 9a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2",
		key: "4125el"
	}],
	["path", {
		d: "M3 11h3c.8 0 1.6.3 2.1.9l1.1.9c1.6 1.6 4.1 1.6 5.7 0l1.1-.9c.5-.5 1.3-.9 2.1-.9H21",
		key: "1dpki6"
	}]
]);
//#endregion
//#region node_modules/lucide-react/dist/esm/icons/x.js
/**
* @license lucide-react v0.468.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var X = createLucideIcon("X", [["path", {
	d: "M18 6 6 18",
	key: "1bl5f8"
}], ["path", {
	d: "m6 6 12 12",
	key: "d8bk6v"
}]]);
//#endregion
//#region app/BillingApp.tsx
var import_jsx_runtime = require_jsx_runtime();
var inr = new Intl.NumberFormat("en-IN", {
	style: "currency",
	currency: "INR",
	maximumFractionDigits: 0
});
var today = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
var emptyDraft = {
	date: today,
	billNumber: "",
	partyName: "",
	gstNumber: "",
	majorItem: "",
	category: "",
	area: "",
	stateCode: "03",
	basePrice: "",
	gstPercent: "0",
	tdsType: "percent",
	tdsInput: "",
	status: "Due",
	paidAmount: "0",
	paymentMethod: "Account Transfer",
	paymentMethodOther: "",
	chequeNumber: "",
	chequeDate: "",
	prNumber: "",
	notes: ""
};
var defaultFilters = {
	search: "",
	status: "All",
	category: "",
	area: "",
	month: "",
	year: "",
	date: "",
	sort: "newest"
};
var indianStateCodes = [
	["01", "Jammu and Kashmir"],
	["02", "Himachal Pradesh"],
	["03", "Punjab"],
	["04", "Chandigarh"],
	["05", "Uttarakhand"],
	["06", "Haryana"],
	["07", "Delhi"],
	["08", "Rajasthan"],
	["09", "Uttar Pradesh"],
	["10", "Bihar"],
	["11", "Sikkim"],
	["12", "Arunachal Pradesh"],
	["13", "Nagaland"],
	["14", "Manipur"],
	["15", "Mizoram"],
	["16", "Tripura"],
	["17", "Meghalaya"],
	["18", "Assam"],
	["19", "West Bengal"],
	["20", "Jharkhand"],
	["21", "Odisha"],
	["22", "Chhattisgarh"],
	["23", "Madhya Pradesh"],
	["24", "Gujarat"],
	["26", "Dadra and Nagar Haveli and Daman and Diu"],
	["27", "Maharashtra"],
	["29", "Karnataka"],
	["30", "Goa"],
	["31", "Lakshadweep"],
	["32", "Kerala"],
	["33", "Tamil Nadu"],
	["34", "Puducherry"],
	["35", "Andaman and Nicobar Islands"],
	["36", "Telangana"],
	["37", "Andhra Pradesh"],
	["38", "Ladakh"]
];
var nav = [
	{
		id: "dashboard",
		label: "Overview",
		icon: LayoutDashboard
	},
	{
		id: "new-bill",
		label: "New bill",
		icon: FilePlus2
	},
	{
		id: "vouchers",
		label: "Payment vouchers",
		icon: ReceiptIndianRupee
	},
	{
		id: "ledger",
		label: "Billing ledger",
		icon: BookOpen
	},
	{
		id: "history",
		label: "Payment history",
		icon: History
	},
	{
		id: "excel-chart",
		label: "Excel bill chart",
		icon: FileSpreadsheet
	},
	{
		id: "audit",
		label: "Audit chain",
		icon: Fingerprint,
		adminOnly: true
	},
	{
		id: "users",
		label: "User access",
		icon: UserCog,
		adminOnly: true
	}
];
function dateLabel(value) {
	if (!value) return "—";
	return new Intl.DateTimeFormat("en-IN", {
		day: "2-digit",
		month: "short",
		year: "numeric"
	}).format(/* @__PURE__ */ new Date(`${value.slice(0, 10)}T12:00:00`));
}
function dateTimeLabel(value) {
	const date = new Date(value.endsWith("Z") || value.includes("+") ? value : `${value.replace(" ", "T")}Z`);
	if (Number.isNaN(date.getTime())) return value;
	return new Intl.DateTimeFormat("en-IN", {
		day: "2-digit",
		month: "short",
		year: "numeric",
		hour: "2-digit",
		minute: "2-digit"
	}).format(date);
}
function auditDetailsLabel(entry) {
	return entry.action === "PAYMENT_AMOUNT_CHANGED" ? entry.details.replace(/\breceived\b/gi, "paid") : entry.details;
}
function billPaymentState(bill) {
	if (bill.finalAmount > 0 && bill.paidAmount >= bill.finalAmount) return "Paid";
	if (bill.paidAmount > 0) return "Partial";
	return "Due";
}
function outstandingAmount(bill) {
	return Math.max(0, bill.finalAmount - bill.paidAmount);
}
function amountWords(amount) {
	const small = [
		"",
		"One",
		"Two",
		"Three",
		"Four",
		"Five",
		"Six",
		"Seven",
		"Eight",
		"Nine",
		"Ten",
		"Eleven",
		"Twelve",
		"Thirteen",
		"Fourteen",
		"Fifteen",
		"Sixteen",
		"Seventeen",
		"Eighteen",
		"Nineteen"
	];
	const tens = [
		"",
		"",
		"Twenty",
		"Thirty",
		"Forty",
		"Fifty",
		"Sixty",
		"Seventy",
		"Eighty",
		"Ninety"
	];
	const underThousand = (n) => {
		if (n < 20) return small[n];
		if (n < 100) return `${tens[Math.floor(n / 10)]}${n % 10 ? ` ${small[n % 10]}` : ""}`;
		return `${small[Math.floor(n / 100)]} Hundred${n % 100 ? ` ${underThousand(n % 100)}` : ""}`;
	};
	let value = Math.round(amount);
	if (!value) return "Zero Rupees Only";
	const parts = [];
	for (const group of [
		{
			value: 1e7,
			name: "Crore"
		},
		{
			value: 1e5,
			name: "Lakh"
		},
		{
			value: 1e3,
			name: "Thousand"
		}
	]) if (value >= group.value) {
		parts.push(`${underThousand(Math.floor(value / group.value))} ${group.name}`);
		value %= group.value;
	}
	if (value) parts.push(underThousand(value));
	return `${parts.join(" ")} Rupees Only`;
}
function downloadBlob(content, type, filename) {
	const href = URL.createObjectURL(new Blob([content], { type }));
	const anchor = document.createElement("a");
	anchor.href = href;
	anchor.download = filename;
	anchor.click();
	URL.revokeObjectURL(href);
}
function openBillPrintTab(bills) {
	if (!bills.length) return;
	const ids = bills.map((bill) => bill.id).join(",");
	window.open(`/print-bills?ids=${encodeURIComponent(ids)}`, "_blank", "noopener,noreferrer");
}
function StateCodePicker({ value, onChange }) {
	const [query, setQuery] = (0, import_react.useState)("");
	const [open, setOpen] = (0, import_react.useState)(false);
	const selected = indianStateCodes.find(([code]) => code === value);
	const selectedLabel = selected ? `${selected[0]} · ${selected[1]}` : "";
	const normalizedQuery = query.trim().toLowerCase();
	const suggestions = indianStateCodes.filter(([code, state]) => !normalizedQuery || code.includes(normalizedQuery) || state.toLowerCase().includes(normalizedQuery));
	function choose(code) {
		onChange(code);
		setQuery("");
		setOpen(false);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "state-picker",
		onBlur: (event) => {
			if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
		},
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "state-picker-input",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { size: 15 }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					id: "state-code-search",
					role: "combobox",
					"aria-autocomplete": "list",
					"aria-controls": "state-code-suggestions",
					"aria-expanded": open,
					required: true,
					placeholder: "Search state, UT or code",
					value: open ? query : selectedLabel,
					onFocus: () => {
						setQuery("");
						setOpen(true);
					},
					onChange: (event) => {
						setQuery(event.target.value);
						onChange("");
						setOpen(true);
					},
					onKeyDown: (event) => {
						if (event.key === "Escape") setOpen(false);
						if (event.key === "Enter" && open && suggestions[0]) {
							event.preventDefault();
							choose(suggestions[0][0]);
						}
					}
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { size: 15 })
			]
		}), open && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "state-suggestions",
			id: "state-code-suggestions",
			role: "listbox",
			children: [suggestions.map(([code, state]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				role: "option",
				"aria-selected": code === value,
				onClick: () => choose(code),
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: code }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: state }),
					code === value && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { size: 14 })
				]
			}, code)), !suggestions.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "No matching State or Union Territory" })]
		})]
	});
}
function Login({ onLogin }) {
	const [username, setUsername] = (0, import_react.useState)("");
	const [password, setPassword] = (0, import_react.useState)("");
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)("");
	async function submit(event) {
		event.preventDefault();
		setBusy(true);
		setError("");
		try {
			const response = await fetch("/api/auth", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({
					username,
					password
				})
			});
			const result = await response.json();
			if (!response.ok || !result.user) throw new Error(result.error ?? "Unable to sign in.");
			onLogin(result.user);
		} catch (loginError) {
			setError(loginError instanceof Error ? loginError.message : "Unable to sign in.");
		} finally {
			setBusy(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "login-page",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "login-story",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "brand-lockup light",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "brand-mark",
						children: "AD"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Almerio" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Defence & Aerospace" })] })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "story-copy",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "eyebrow",
							children: "LOCAL BILLING CONTROL"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", { children: [
							"Every bill.",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
							"Clearly accounted for."
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "A secure, LAN-ready workspace for vouchers, payments, exports and a tamper-evident activity trail." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "story-points",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { size: 18 }), " Two-role access control"] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fingerprint, { size: 18 }), " Immutable audit chain"] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReceiptIndianRupee, { size: 18 }), " Print-ready vouchers"] })
							]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "login-footnote",
					children: "Plot No. C-28, Phase-2, Industrial Area, Mohali"
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "login-panel",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "login-card",
				onSubmit: submit,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "login-heading",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "round-icon",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LockKeyhole, { size: 22 })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "eyebrow",
							children: "AUTHORISED ACCESS"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Sign in to Billing Desk" })] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "muted",
						children: "Use your assigned local account. Sessions expire automatically after 12 hours."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: ["Username", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						autoComplete: "username",
						value: username,
						onChange: (e) => setUsername(e.target.value)
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: ["Password", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						autoComplete: "current-password",
						type: "password",
						value: password,
						onChange: (e) => setPassword(e.target.value)
					})] }),
					error && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "form-error",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { size: 16 }), error]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						className: "primary-button wide",
						disabled: busy,
						children: [busy ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, {
							className: "spin",
							size: 18
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LockKeyhole, { size: 18 }), busy ? "Signing in…" : "Secure sign in"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "security-note",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { size: 15 }), " Credentials and billing records stay in the local database."]
					})
				]
			})
		})]
	});
}
function StatusPill({ status }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: `status-pill ${status.toLowerCase()}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}), status === "Partial" ? "Part-paid" : status]
	});
}
function MetricCard({ label, value, detail, icon: Icon, tone }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: `metric-card ${tone}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "metric-icon",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { size: 20 })
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: label }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: value }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: detail })
		] })]
	});
}
function Filters({ filters, setFilters, bills, compact = false }) {
	const [dateOpen, setDateOpen] = (0, import_react.useState)(false);
	const categories = [...new Set(bills.map((bill) => bill.category))].sort();
	const areas = [...new Set(bills.map((bill) => bill.area))].sort();
	const update = (key, value) => setFilters({
		...filters,
		[key]: value
	});
	const hasFilters = Boolean(filters.search || filters.status !== "All" || filters.category || filters.area || filters.month || filters.year || filters.date || filters.sort !== "newest");
	const monthName = filters.month ? new Date(2024, Number(filters.month) - 1).toLocaleString("en", { month: "long" }) : "";
	const dateSummary = filters.date ? dateLabel(filters.date) : filters.month || filters.year ? [monthName || "All months", filters.year || "All years"].join(" · ") : "Choose date";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: `filters ${compact ? "compact" : ""}`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "search-field",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { size: 17 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					"aria-label": "Search bills",
					placeholder: "Search party, bill or item…",
					value: filters.search,
					onChange: (e) => update("search", e.target.value)
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "filter-select",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Status" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: filters.status === "All" ? "All statuses" : filters.status === "Partial" ? "Part-paid" : filters.status }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
						"aria-label": "Filter by status",
						value: filters.status,
						onChange: (e) => update("status", e.target.value),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "All" }),
							!compact && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Paid" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "Partial",
								children: "Part-paid"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Due" })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { size: 14 })
				]
			}),
			!compact && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					className: `filter-select filter-date-dropdown ${dateOpen ? "open" : ""}`,
					"aria-label": "Choose billing date",
					"aria-expanded": dateOpen,
					onClick: () => setDateOpen((current) => !current),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: dateSummary }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { size: 14 })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "filter-select",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Category" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: filters.category || (categories.length ? "All categories" : "No categories") }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							"aria-label": "Filter by category",
							value: filters.category,
							onChange: (e) => update("category", e.target.value),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "",
								children: categories.length ? "All categories" : "No categories"
							}), categories.map((category) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: category }, category))]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { size: 14 })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "filter-select",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Area" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: filters.area || (areas.length ? "All areas" : "No areas") }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							"aria-label": "Filter by area",
							value: filters.area,
							onChange: (e) => update("area", e.target.value),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "",
								children: areas.length ? "All areas" : "No areas"
							}), areas.map((area) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: area }, area))]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { size: 14 })
					]
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "filter-select order-filter",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Order" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: filters.sort === "newest" ? "New to old" : "Old to new" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
						"aria-label": "Sort bills",
						value: filters.sort,
						onChange: (e) => update("sort", e.target.value),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "newest",
							children: "New to old"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "oldest",
							children: "Old to new"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { size: 14 })
				]
			}),
			hasFilters && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				className: "clear-filter",
				onClick: () => {
					setFilters(defaultFilters);
					setDateOpen(false);
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 15 }), "Clear"]
			})
		]
	}), !compact && dateOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BillingActivityCalendar, {
		bills,
		filters,
		onChange: setFilters,
		onDateSelected: () => setDateOpen(false)
	})] });
}
function BillingActivityCalendar({ bills, filters, onChange, onDateSelected }) {
	const [visibleMonth, setVisibleMonth] = (0, import_react.useState)(filters.date ? filters.date.slice(0, 7) : `${filters.year || today.slice(0, 4)}-${filters.month || today.slice(5, 7)}`);
	const [year, month] = visibleMonth.split("-").map(Number);
	const firstDayOffset = (new Date(year, month - 1, 1).getDay() + 6) % 7;
	const daysInMonth = new Date(year, month, 0).getDate();
	const billCounts = (0, import_react.useMemo)(() => {
		const counts = /* @__PURE__ */ new Map();
		bills.forEach((bill) => counts.set(bill.date.slice(0, 10), (counts.get(bill.date.slice(0, 10)) ?? 0) + 1));
		return counts;
	}, [bills]);
	const calendarYears = [...new Set([
		String((/* @__PURE__ */ new Date()).getFullYear()),
		String(year),
		...bills.map((bill) => bill.date.slice(0, 4))
	])].sort().reverse();
	const monthLabel = new Date(year, month - 1, 1).toLocaleString("en-IN", {
		month: "long",
		year: "numeric"
	});
	function moveMonth(offset) {
		const next = new Date(year, month - 1 + offset, 1);
		setVisibleMonth(`${next.getFullYear()}-${String(next.getMonth() + 1).padStart(2, "0")}`);
	}
	function changeMonth(value) {
		if (value) setVisibleMonth(`${year}-${value}`);
		onChange({
			...filters,
			date: "",
			month: value
		});
	}
	function changeYear(value) {
		if (value) setVisibleMonth(`${value}-${String(month).padStart(2, "0")}`);
		onChange({
			...filters,
			date: "",
			year: value
		});
	}
	function selectDate(date) {
		onChange({
			...filters,
			date,
			month: "",
			year: ""
		});
		onDateSelected();
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "panel billing-calendar",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "eyebrow",
					children: "BILL CREATION DATES"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: monthLabel }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Green dates contain bills; gray dates have no billing activity." })
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				"aria-label": "Previous month",
				onClick: () => moveMonth(-1),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { size: 17 })
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				"aria-label": "Next month",
				onClick: () => moveMonth(1),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { size: 17 })
			})] })] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "calendar-controls",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "calendar-select",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Month" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								"aria-label": "Filter bills by month",
								value: filters.month,
								onChange: (event) => changeMonth(event.target.value),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "",
									children: "All months"
								}), Array.from({ length: 12 }, (_, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: String(index + 1).padStart(2, "0"),
									children: new Date(2024, index).toLocaleString("en", { month: "long" })
								}, index))]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { size: 14 })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "calendar-select",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Year" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								"aria-label": "Filter bills by year",
								value: filters.year,
								onChange: (event) => changeYear(event.target.value),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "",
									children: "All years"
								}), calendarYears.map((calendarYear) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: calendarYear }, calendarYear))]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { size: 14 })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "calendar-actions",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							className: "calendar-action",
							onClick: () => selectDate(today),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarDays, { size: 14 }), "Today"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							className: "calendar-action",
							onClick: () => onChange({
								...filters,
								date: "",
								month: "",
								year: ""
							}),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 14 }), "Show all dates"]
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "calendar-weekdays",
				children: [
					"Mon",
					"Tue",
					"Wed",
					"Thu",
					"Fri",
					"Sat",
					"Sun"
				].map((day) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: day }, day))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "calendar-days",
				children: [Array.from({ length: firstDayOffset }, (_, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}, `blank-${index}`)), Array.from({ length: daysInMonth }, (_, index) => {
					const day = index + 1;
					const date = `${visibleMonth}-${String(day).padStart(2, "0")}`;
					const count = billCounts.get(date) ?? 0;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						className: `${count ? "has-bills" : "no-bills"} ${filters.date === date ? "selected" : ""}`,
						"aria-label": `${date}: ${count ? `${count} ${count === 1 ? "bill" : "bills"}` : "no bills"}`,
						onClick: () => selectDate(date),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: day }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: count ? count : "—" })]
					}, date);
				})]
			})
		]
	});
}
function VoucherPaper({ bill }) {
	const paymentLabel = bill.paymentMethod === "Other" ? bill.paymentMethodOther || "Other" : bill.paymentMethod;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "voucher print-voucher",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "voucher-header",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "GST:- 03AMUFA6355C1ZD" }) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "voucher-company",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "ALMERIO DEFENCE & AEROSPACE LLP" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Plot No. C-28, Phase-2, Industrial Area, Mohali, SAS Nagar · Punjab 160055" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "E-mail: info@almerio.in · mrinaltayal@gmail.com" })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "voucher-phone",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Phone: 8288091993" })
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "voucher-meta",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Voucher No. ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: bill.serialNumber.replace("ALM-", "") })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Dated ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: dateLabel(bill.date) })] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "voucher-address",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "To" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: ["Ms ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "fill-line",
						children: bill.partyName
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "fill-line",
						children: [
							bill.area,
							", State code ",
							bill.stateCode
						]
					}) }),
					bill.gstNumber && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: ["GSTIN ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "fill-line",
						children: bill.gstNumber
					})] })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("u", { children: "SUB :- PAYMENT OF YOUR BILLS" }) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Dear Sir," }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "voucher-prose",
				children: [
					"Payment method ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: paymentLabel }),
					bill.paymentMethod === "Cheque" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [" \xA0 Cheque No. ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: bill.chequeNumber || "________________" })] }),
					" \xA0 date ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: bill.chequeDate ? dateLabel(bill.chequeDate) : "____________" }),
					" for"
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "voucher-prose",
				children: [
					"Rs. ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: inr.format(bill.finalAmount).replace("₹", "") }),
					" (Rupees ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: amountWords(bill.finalAmount).replace(" Rupees Only", "") }),
					") drawn"
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "voucher-prose",
				children: [
					"on ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "our authorised banking branch" }),
					" on account of payment of following Bills."
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
				className: "voucher-table",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Date" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Bill No." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "P.R. No." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Amount" })
				] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: dateLabel(bill.date) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: bill.billNumber }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: bill.prNumber || "—" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: inr.format(bill.finalAmount) })
				] }) })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "voucher-payment-summary",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Total bill ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: inr.format(bill.finalAmount) })] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Paid ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: inr.format(bill.paidAmount) })] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: outstandingAmount(bill) ? "balance-due" : "balance-clear",
						children: ["Balance ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: inr.format(outstandingAmount(bill)) })]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "voucher-thanks",
				children: [
					"Kindly acknowledge the receipt.",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
					"Yours faithfully,"
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "voucher-for",
				children: ["For ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "ALMERIO DEFENCE & AEROSPACE LLP" })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "voucher-signatures",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Prepared by" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Checked by" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Authorised Signatory" })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: `voucher-watermark ${billPaymentState(bill).toLowerCase()}`,
				children: billPaymentState(bill) === "Partial" ? "PART-PAID" : billPaymentState(bill).toUpperCase()
			})
		]
	});
}
function VoucherWorkspace({ bills, selectedId, onSelect, onCreate }) {
	const [query, setQuery] = (0, import_react.useState)("");
	const [billDate, setBillDate] = (0, import_react.useState)("");
	const normalizedQuery = query.trim().toLowerCase();
	const matches = bills.filter((bill) => (!normalizedQuery || [
		bill.billNumber,
		bill.serialNumber,
		bill.partyName
	].some((value) => value.toLowerCase().includes(normalizedQuery))) && (!billDate || bill.date.slice(0, 10) === billDate));
	const selected = matches.find((bill) => bill.id === selectedId) ?? matches[0];
	if (!bills.length) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "page-content",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "panel overview-empty",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "overview-empty-icon",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReceiptIndianRupee, { size: 30 })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "eyebrow",
					children: "PAYMENT VOUCHERS"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "No vouchers available" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Create a bill first. Its payment voucher will appear automatically in this section." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					className: "primary-button",
					onClick: onCreate,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { size: 17 }), "Create a bill"]
				}) })
			]
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "page-content voucher-workspace",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
			className: "panel voucher-index",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "panel-heading",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "eyebrow",
						children: "FIND A BILL"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Bill lookup" })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { size: 19 })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "voucher-search",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { size: 16 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							"aria-label": "Search by bill number or identity",
							placeholder: "Bill no., serial or party…",
							value: query,
							onChange: (event) => setQuery(event.target.value)
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarDays, { size: 16 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							"aria-label": "Search bill by date",
							type: "date",
							value: billDate,
							onChange: (event) => setBillDate(event.target.value)
						})] }),
						(query || billDate) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => {
								setQuery("");
								setBillDate("");
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 14 }), "Clear search"]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "voucher-result-count",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
						matches.length,
						" matching ",
						matches.length === 1 ? "bill" : "bills"
					] })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "voucher-index-list",
					children: [matches.map((bill) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						className: bill.id === selected?.id ? "active" : "",
						onClick: () => onSelect(bill.id),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: bill.billNumber }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: bill.serialNumber })] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: dateLabel(bill.date) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Bill date" })] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusPill, { status: billPaymentState(bill) })
						]
					}, bill.id)), !matches.length && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "voucher-no-results",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { size: 23 }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "No matching bill" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Try another bill number, identity or date." })
						]
					})]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "voucher-page-panel",
			children: selected ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "voucher-page-toolbar no-print",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "eyebrow",
					children: "PAYMENT VOUCHER"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: [
					selected.serialNumber,
					" · ",
					selected.partyName
				] })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					className: "primary-button",
					onClick: () => openBillPrintTab([selected]),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Printer, { size: 17 }), "Open print view"]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VoucherPaper, { bill: selected })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "voucher-preview-empty",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReceiptIndianRupee, { size: 32 }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "eyebrow",
						children: "VOUCHER PREVIEW"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "No bill selected" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Search by bill number, identity or date. The matching voucher will fill automatically." })
				]
			})
		})]
	});
}
function BillTable({ bills, onVoucher, onStatus, onDelete, onPrint, selectedIds, onSelect, onSelectAll, showDueAmount = false, dense = false }) {
	if (!bills.length) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "empty-state",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { size: 28 }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "No bills match these filters" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Clear a filter or add a new billing entry." })
		]
	});
	const selectable = Boolean(selectedIds && onSelect && onSelectAll);
	const allSelected = selectable && bills.every((bill) => selectedIds?.has(bill.id));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "table-wrap",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
			className: `data-table ${dense ? "dense" : ""}`,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
				selectable && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
					className: "select-column",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						"aria-label": "Select all visible bills",
						type: "checkbox",
						checked: allSelected,
						onChange: () => onSelectAll?.(bills)
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Serial / Bill" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Date & time" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Party & item" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Category / Area" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Final amount" }),
				showDueAmount && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Due amount" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Status / payment" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { "aria-label": "Actions" })
			] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: bills.map((bill) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
				selectable && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
					className: "select-column",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						"aria-label": `Select ${bill.serialNumber}`,
						type: "checkbox",
						checked: selectedIds?.has(bill.id) ?? false,
						onChange: () => onSelect?.(bill)
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: bill.serialNumber }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: bill.billNumber })] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: dateLabel(bill.date) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("small", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock3, { size: 12 }), dateTimeLabel(bill.createdAt).split(",").pop()] })] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: bill.partyName }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: bill.majorItem })] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: bill.category }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("small", { children: [
					bill.area,
					" · ",
					bill.stateCode
				] })] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: inr.format(bill.finalAmount) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("small", { children: [
					"Paid ",
					inr.format(bill.paidAmount),
					" · Left ",
					inr.format(outstandingAmount(bill))
				] })] }),
				showDueAmount && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
					className: outstandingAmount(bill) > 0 ? "due-amount due-amount-pending" : "due-amount due-amount-clear",
					children: outstandingAmount(bill) > 0 ? inr.format(outstandingAmount(bill)) : "No due amount"
				}) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusPill, { status: billPaymentState(bill) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: bill.paymentMethod === "Other" ? bill.paymentMethodOther || "Other" : bill.paymentMethod })] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "row-actions",
					children: [
						onPrint && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							title: "Print bill",
							"aria-label": `Print ${bill.serialNumber}`,
							onClick: () => onPrint(bill),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Printer, { size: 16 })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							title: "Open voucher",
							"aria-label": `Open voucher ${bill.serialNumber}`,
							onClick: () => onVoucher(bill),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { size: 16 })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							title: "Update payment",
							"aria-label": `Update payment for ${bill.serialNumber}`,
							onClick: () => onStatus(bill),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WalletCards, { size: 16 })
						}),
						onDelete && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: "delete-action",
							title: "Delete bill",
							"aria-label": `Delete ${bill.serialNumber}`,
							onClick: () => onDelete(bill),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { size: 16 })
						})
					]
				}) })
			] }, bill.id)) })]
		})
	});
}
function paymentHistoryTotals(payments) {
	const latestByBill = /* @__PURE__ */ new Map();
	payments.forEach((payment) => {
		const current = latestByBill.get(payment.billId);
		if (!current || payment.id > current.id) latestByBill.set(payment.billId, payment);
	});
	return [...latestByBill.values()].reduce((totals, payment) => ({
		payable: totals.payable + payment.totalPaidAfter + payment.balanceAfter,
		paid: totals.paid + payment.totalPaidAfter,
		left: totals.left + payment.balanceAfter
	}), {
		payable: 0,
		paid: 0,
		left: 0
	});
}
function PaymentHistoryView({ payments, bills }) {
	const [query, setQuery] = (0, import_react.useState)("");
	const normalizedQuery = query.trim().toLowerCase();
	const filteredPayments = (0, import_react.useMemo)(() => payments.filter((payment) => !normalizedQuery || [
		payment.partyName,
		payment.majorItem,
		payment.billNumber,
		payment.serialNumber,
		payment.paymentMethod,
		payment.paymentMethodOther,
		payment.paymentDate
	].some((value) => value.toLowerCase().includes(normalizedQuery))), [payments, normalizedQuery]);
	const matchingPaymentBillIds = (0, import_react.useMemo)(() => new Set(filteredPayments.map((payment) => payment.billId)), [filteredPayments]);
	const filteredBills = (0, import_react.useMemo)(() => bills.filter((bill) => !normalizedQuery || matchingPaymentBillIds.has(bill.id) || [
		bill.partyName,
		bill.majorItem,
		bill.billNumber,
		bill.serialNumber,
		bill.category,
		bill.area,
		bill.date
	].some((value) => value.toLowerCase().includes(normalizedQuery))), [
		bills,
		matchingPaymentBillIds,
		normalizedQuery
	]);
	const paymentsByBill = (0, import_react.useMemo)(() => {
		const grouped = /* @__PURE__ */ new Map();
		payments.forEach((payment) => grouped.set(payment.billId, [...grouped.get(payment.billId) ?? [], payment]));
		return grouped;
	}, [payments]);
	const partyGroups = (0, import_react.useMemo)(() => {
		const groups = /* @__PURE__ */ new Map();
		filteredPayments.forEach((payment) => groups.set(payment.partyName, [...groups.get(payment.partyName) ?? [], payment]));
		return [...groups.entries()].sort(([, left], [, right]) => (right[0]?.paymentDate ?? "").localeCompare(left[0]?.paymentDate ?? ""));
	}, [filteredPayments]);
	const historyTotals = (0, import_react.useMemo)(() => filteredBills.reduce((totals, bill) => ({
		payable: totals.payable + bill.finalAmount,
		paid: totals.paid + Math.min(bill.finalAmount, bill.paidAmount),
		left: totals.left + outstandingAmount(bill)
	}), {
		payable: 0,
		paid: 0,
		left: 0
	}), [filteredBills]);
	const latestPayment = filteredPayments[0];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "page-content payment-history-layout",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "history-overview",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReceiptIndianRupee, { size: 19 }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Total amount to be paid" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: inr.format(historyTotals.payable) })] })] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BadgeIndianRupee, { size: 19 }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Total amount paid" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: inr.format(historyTotals.paid) })] })] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock3, { size: 19 }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Total left amount" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: inr.format(historyTotals.left) })] })] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(History, { size: 19 }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Bills tracked" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: filteredBills.length })] })] })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "panel history-toolbar",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { size: 17 }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						"aria-label": "Search payment history",
						placeholder: "Search party, item, bill, method or date…",
						value: query,
						onChange: (event) => setQuery(event.target.value)
					}),
					query && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						"aria-label": "Clear history search",
						onClick: () => setQuery(""),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 15 })
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
					partyGroups.length,
					" ",
					partyGroups.length === 1 ? "party" : "parties",
					latestPayment ? ` · Last paid ${dateLabel(latestPayment.paymentDate)}` : ""
				] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "panel history-bill-register",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "panel-heading",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "eyebrow",
						children: "ALL BILL ACTIVITY"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Complete bill register" })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
						filteredBills.length,
						" bills · ",
						filteredPayments.length,
						" payment entries"
					] })]
				}), filteredBills.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "table-wrap",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
						className: "history-bills-table",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Created" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Party & item" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Bill reference" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Final amount" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Paid / balance" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Status" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Activity" })
						] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: filteredBills.map((bill) => {
							const billPayments = paymentsByBill.get(bill.id) ?? [];
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: dateLabel(bill.date) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: dateTimeLabel(bill.createdAt) })] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: bill.partyName }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: bill.majorItem })] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: bill.billNumber }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: bill.serialNumber })] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: inr.format(bill.finalAmount) }) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: [inr.format(bill.paidAmount), " paid"] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("small", { children: [inr.format(outstandingAmount(bill)), " balance"] })] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusPill, { status: billPaymentState(bill) }) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Bill created" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: billPayments.length ? `${billPayments.length} payment ${billPayments.length === 1 ? "entry" : "entries"}` : "No payments yet" })] })
							] }, bill.id);
						}) })]
					})
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "history-register-empty",
					children: "No bills match this search."
				})]
			}),
			partyGroups.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "history-party-list",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "history-section-label",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "eyebrow",
						children: "PAYMENT ACTIVITY"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Every full and part payment" })]
				}), partyGroups.map(([partyName, partyPayments]) => {
					const partyTotals = paymentHistoryTotals(partyPayments);
					const items = new Set(partyPayments.map((payment) => payment.majorItem)).size;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "panel history-party",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "history-party-mark",
							children: partyName.split(" ").map((part) => part[0]).join("").slice(0, 2)
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "eyebrow",
								children: "PARTY PAYMENT RECORD"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: partyName }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("small", { children: [
								items,
								" ",
								items === 1 ? "item" : "items",
								" across ",
								partyPayments.length,
								" ",
								partyPayments.length === 1 ? "payment" : "payments"
							] })
						] })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "history-party-totals",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Total payable" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: inr.format(partyTotals.payable) })] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Total paid" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: inr.format(partyTotals.paid) })] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Total left" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: inr.format(partyTotals.left) })] })
							]
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "table-wrap",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
								className: "history-table",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Payment date" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Item" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Bill reference" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Amount paid" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Method" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Position after payment" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Recorded by" })
								] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: partyPayments.map((payment) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: dateLabel(payment.paymentDate) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: dateTimeLabel(payment.createdAt) })] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: payment.majorItem }) }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: payment.billNumber }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: payment.serialNumber })] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
										className: "history-amount",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: inr.format(payment.amount) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("small", { children: ["Payment #", partyPayments.length - partyPayments.indexOf(payment)] })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: payment.paymentMethod === "Other" ? payment.paymentMethodOther || "Other" : payment.paymentMethod }), payment.chequeNumber && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("small", { children: ["Cheque ", payment.chequeNumber] })] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: [inr.format(payment.totalPaidAfter), " total paid"] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("small", { children: [inr.format(payment.balanceAfter), " balance left"] })] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: payment.recordedBy }) })
								] }, payment.id)) })]
							})
						})]
					}, partyName);
				})]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "panel history-payment-empty",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(History, { size: 24 }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: payments.length ? "No matching payment activity" : "No payments recorded yet" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Every bill remains listed above, including unpaid bills." })] })]
			})
		]
	});
}
function ExcelBillChart({ bills, onSave }) {
	const [rows, setRows] = (0, import_react.useState)(() => bills.map((bill) => ({ ...bill })));
	const [dirtyIds, setDirtyIds] = (0, import_react.useState)(() => /* @__PURE__ */ new Set());
	const [savingId, setSavingId] = (0, import_react.useState)(null);
	const [search, setSearch] = (0, import_react.useState)("");
	function edit(id, patch) {
		setRows((current) => current.map((row) => row.id === id ? {
			...row,
			...patch
		} : row));
		setDirtyIds((current) => new Set(current).add(id));
	}
	function calculated(row) {
		const gstAmount = Math.round(row.basePrice * row.gstPercent) / 100;
		const tdsAmount = row.tdsType === "percent" ? Math.round(row.basePrice * row.tdsInput) / 100 : row.tdsInput;
		return {
			gstAmount,
			tdsAmount,
			finalAmount: Math.round((row.basePrice + gstAmount - tdsAmount) * 100) / 100
		};
	}
	async function save(row) {
		setSavingId(row.id);
		try {
			await onSave({
				...row,
				...calculated(row)
			});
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
		row.serialNumber,
		row.billNumber,
		row.partyName,
		row.gstNumber,
		row.majorItem,
		row.category,
		row.area
	].some((value) => value.toLowerCase().includes(query)));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "page-content excel-chart-layout",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "excel-chart-intro",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "excel-chart-icon",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileSpreadsheet, { size: 23 })
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "eyebrow",
					children: "EDITABLE BILL REGISTER"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Excel-style bill chart" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Edit a cell, then save its row. Tax totals are recalculated automatically." })
			] })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "edit-count",
				children: dirtyIds.size ? `${dirtyIds.size} unsaved ${dirtyIds.size === 1 ? "row" : "rows"}` : "All changes saved"
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "panel excel-chart-panel",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "excel-chart-toolbar",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { size: 16 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					"aria-label": "Search editable bill chart",
					placeholder: "Search chart…",
					value: search,
					onChange: (event) => setSearch(event.target.value)
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: visibleRows.length }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
					"of ",
					rows.length,
					" bills shown"
				] })] })]
			}), !visibleRows.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "empty-state",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileSpreadsheet, { size: 28 }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "No bills found" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Add a bill or clear the chart search." })
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "excel-grid-wrap",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
					className: "excel-grid",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("th", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "A" }), "Serial"] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("th", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "B" }), "Date"] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("th", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "C" }), "Bill no."] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("th", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "D" }), "Party name"] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("th", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "E" }), "Major item"] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("th", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "F" }), "Category"] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("th", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "G" }), "Area"] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("th", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "H" }), "State"] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("th", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "I" }), "Base price"] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("th", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "J" }), "GST"] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("th", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "K" }), "TDS type"] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("th", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "L" }), "TDS value"] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("th", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "M" }), "Status"] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("th", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "N" }), "Payment"] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("th", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "O" }), "Other method"] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("th", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "P" }), "Cheque no."] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("th", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Q" }), "Payment date"] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("th", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "R" }), "P.R. no."] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("th", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "S" }), "GSTIN"] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("th", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "T" }), "Paid"] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("th", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "U" }), "Balance"] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("th", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "V" }), "Final amount"] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("th", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "W" }), "Save"] })
					] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: visibleRows.map((row) => {
						const amounts = calculated(row);
						const dirty = dirtyIds.has(row.id);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
							className: dirty ? "dirty" : "",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "locked-cell",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: row.serialNumber })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									"aria-label": `${row.serialNumber} date`,
									type: "date",
									value: row.date.slice(0, 10),
									onChange: (event) => edit(row.id, { date: event.target.value })
								}) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									"aria-label": `${row.serialNumber} bill number`,
									value: row.billNumber,
									onChange: (event) => edit(row.id, { billNumber: event.target.value })
								}) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									"aria-label": `${row.serialNumber} party name`,
									value: row.partyName,
									onChange: (event) => edit(row.id, { partyName: event.target.value })
								}) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									"aria-label": `${row.serialNumber} major item`,
									value: row.majorItem,
									onChange: (event) => edit(row.id, { majorItem: event.target.value })
								}) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									"aria-label": `${row.serialNumber} category`,
									value: row.category,
									onChange: (event) => edit(row.id, { category: event.target.value })
								}) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									"aria-label": `${row.serialNumber} area`,
									value: row.area,
									onChange: (event) => edit(row.id, { area: event.target.value })
								}) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									"aria-label": `${row.serialNumber} state code`,
									value: row.stateCode,
									onChange: (event) => edit(row.id, { stateCode: event.target.value })
								}) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									"aria-label": `${row.serialNumber} base price`,
									type: "number",
									min: "0",
									step: "0.01",
									value: row.basePrice,
									onChange: (event) => edit(row.id, { basePrice: Number(event.target.value) })
								}) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									"aria-label": `${row.serialNumber} GST rate`,
									value: row.gstPercent,
									onChange: (event) => edit(row.id, { gstPercent: Number(event.target.value) }),
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "0",
											children: "No GST"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "5",
											children: "5%"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "18",
											children: "18%"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "40",
											children: "40%"
										})
									]
								}) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									"aria-label": `${row.serialNumber} TDS type`,
									value: row.tdsType,
									onChange: (event) => edit(row.id, { tdsType: event.target.value }),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "percent",
										children: "Percent"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "amount",
										children: "Amount"
									})]
								}) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									"aria-label": `${row.serialNumber} TDS value`,
									type: "number",
									min: "0",
									step: "0.01",
									value: row.tdsInput,
									onChange: (event) => edit(row.id, { tdsInput: Number(event.target.value) })
								}) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "sheet-status",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusPill, { status: billPaymentState({
										...row,
										...amounts
									}) })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									"aria-label": `${row.serialNumber} payment method`,
									value: row.paymentMethod,
									onChange: (event) => edit(row.id, {
										paymentMethod: event.target.value,
										paymentMethodOther: event.target.value === "Other" ? row.paymentMethodOther : ""
									}),
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "GPay" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Account Transfer" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Cheque" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Cash" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Other" })
									]
								}) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									"aria-label": `${row.serialNumber} other payment method`,
									disabled: row.paymentMethod !== "Other",
									placeholder: row.paymentMethod === "Other" ? "Enter method" : "—",
									value: row.paymentMethodOther,
									onChange: (event) => edit(row.id, { paymentMethodOther: event.target.value })
								}) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									"aria-label": `${row.serialNumber} cheque number`,
									value: row.chequeNumber,
									onChange: (event) => edit(row.id, { chequeNumber: event.target.value })
								}) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									"aria-label": `${row.serialNumber} cheque date`,
									type: "date",
									value: row.chequeDate?.slice(0, 10) ?? "",
									onChange: (event) => edit(row.id, { chequeDate: event.target.value })
								}) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									"aria-label": `${row.serialNumber} PR number`,
									value: row.prNumber,
									onChange: (event) => edit(row.id, { prNumber: event.target.value })
								}) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									"aria-label": `${row.serialNumber} GST number`,
									value: row.gstNumber,
									onChange: (event) => edit(row.id, { gstNumber: event.target.value.toUpperCase() })
								}) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									"aria-label": `${row.serialNumber} amount paid`,
									type: "number",
									min: "0",
									max: amounts.finalAmount,
									step: "0.01",
									value: row.paidAmount,
									onChange: (event) => edit(row.id, { paidAmount: Number(event.target.value) })
								}) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
									className: "formula-cell",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: inr.format(Math.max(0, amounts.finalAmount - row.paidAmount)) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Outstanding" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
									className: "formula-cell",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: inr.format(amounts.finalAmount) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("small", { children: [
										"GST ",
										inr.format(amounts.gstAmount),
										" · TDS ",
										inr.format(amounts.tdsAmount)
									] })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "save-cell",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										title: `Save ${row.serialNumber}`,
										"aria-label": `Save changes to ${row.serialNumber}`,
										disabled: !dirty || savingId !== null,
										onClick: () => save(row),
										children: [savingId === row.id ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, {
											className: "spin",
											size: 15
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { size: 15 }), savingId === row.id ? "Saving" : "Save"]
									})
								})
							]
						}, row.id);
					}) })]
				})
			})]
		})]
	});
}
function ExportDialog({ bills, onClose }) {
	const rows = bills.map((bill) => ({
		"Serial Number": bill.serialNumber,
		Date: bill.date,
		"Bill Number": bill.billNumber,
		"Party Name": bill.partyName,
		GSTIN: bill.gstNumber,
		"Major Item": bill.majorItem,
		Category: bill.category,
		Area: bill.area,
		"State Code": bill.stateCode,
		"Base Price": bill.basePrice,
		"GST %": bill.gstPercent,
		"GST Amount": bill.gstAmount,
		"TDS Type": bill.tdsType,
		"TDS Input": bill.tdsInput,
		"TDS Amount": bill.tdsAmount,
		"Final Amount": bill.finalAmount,
		"Amount Paid": bill.paidAmount,
		"Outstanding Amount": outstandingAmount(bill),
		"Payment State": billPaymentState(bill),
		Status: billPaymentState(bill) === "Partial" ? "Part-paid" : billPaymentState(bill),
		"Payment Method": bill.paymentMethod === "Other" ? bill.paymentMethodOther : bill.paymentMethod,
		"Cheque Number": bill.chequeNumber,
		"Payment Date": bill.chequeDate,
		"P.R. Number": bill.prNumber,
		"Created By": bill.createdBy,
		"Created At": bill.createdAt
	}));
	async function exportXlsx() {
		const XLSX = await import("./xlsx-Cn4JdStY.js");
		const sheet = XLSX.utils.json_to_sheet(rows);
		const book = XLSX.utils.book_new();
		XLSX.utils.book_append_sheet(book, sheet, "Billing Ledger");
		sheet["!cols"] = Object.keys(rows[0] ?? {}).map((key) => ({ wch: Math.max(key.length + 2, 15) }));
		XLSX.writeFile(book, `almerio-billing-${today}.xlsx`);
		onClose();
	}
	async function exportCsv() {
		const XLSX = await import("./xlsx-Cn4JdStY.js");
		downloadBlob(`\uFEFF${XLSX.utils.sheet_to_csv(XLSX.utils.json_to_sheet(rows))}`, "text/csv;charset=utf-8", `almerio-google-sheets-import-${today}.csv`);
		onClose();
	}
	async function exportPdf() {
		const { jsPDF } = await import("./jspdf.es.min-BAnKCiCf.js");
		const doc = new jsPDF({
			orientation: "landscape",
			unit: "mm",
			format: "a4"
		});
		doc.setTextColor(21, 55, 45);
		doc.setFont("helvetica", "bold");
		doc.setFontSize(18);
		doc.text("ALMERIO DEFENCE & AEROSPACE LLP", 14, 16);
		doc.setFontSize(10);
		doc.setFont("helvetica", "normal");
		doc.text(`Billing ledger · ${dateLabel(today)} · ${bills.length} records`, 14, 23);
		const columns = [
			14,
			38,
			65,
			113,
			162,
			198,
			228,
			268
		];
		const headers = [
			"Serial",
			"Date",
			"Bill no.",
			"Party",
			"Item",
			"Base",
			"Final",
			"Status"
		];
		doc.setFillColor(21, 55, 45);
		doc.rect(12, 29, 273, 9, "F");
		doc.setTextColor(255, 255, 255);
		doc.setFont("helvetica", "bold");
		headers.forEach((header, index) => doc.text(header, columns[index], 35));
		let y = 44;
		doc.setFont("helvetica", "normal");
		doc.setTextColor(35, 41, 39);
		doc.setFontSize(8.5);
		for (const bill of bills) {
			if (y > 190) {
				doc.addPage();
				y = 18;
			}
			const paymentState = billPaymentState(bill);
			[
				bill.serialNumber,
				dateLabel(bill.date),
				bill.billNumber.slice(0, 18),
				bill.partyName.slice(0, 28),
				bill.majorItem.slice(0, 23),
				inr.format(bill.basePrice).replace("₹", "Rs. "),
				inr.format(bill.finalAmount).replace("₹", "Rs. "),
				paymentState === "Partial" ? "Part-paid" : paymentState
			].forEach((value, index) => doc.text(String(value), columns[index], y));
			doc.setDrawColor(226, 226, 218);
			doc.line(12, y + 3, 285, y + 3);
			y += 8;
		}
		doc.save(`almerio-billing-${today}.pdf`);
		onClose();
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "modal-backdrop",
		role: "dialog",
		"aria-modal": "true",
		"aria-label": "Choose export format",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "export-dialog",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "dialog-header",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "eyebrow",
						children: "EXPORT ENGINE"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Choose an output format" })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "icon-button",
						"aria-label": "Close export dialog",
						onClick: onClose,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 18 })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "muted",
					children: [
						"Exporting ",
						bills.length,
						" currently filtered billing ",
						bills.length === 1 ? "record" : "records",
						"."
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "export-options",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: exportXlsx,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "export-icon excel",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileSpreadsheet, { size: 25 })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Microsoft Excel" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Formatted .xlsx workbook" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { size: 18 })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: exportCsv,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "export-icon sheets",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileSpreadsheet, { size: 25 })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Google Sheets" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Import-ready CSV mapping" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { size: 18 })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: exportPdf,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "export-icon pdf",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { size: 25 })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "PDF document" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Landscape billing ledger" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { size: 18 })
							]
						})
					]
				})
			]
		})
	});
}
function DeleteConfirm({ target, totalBills, busy, onCancel, onConfirm }) {
	const clearAll = target === "all";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "modal-backdrop",
		role: "dialog",
		"aria-modal": "true",
		"aria-label": clearAll ? "Confirm clear ledger" : "Confirm bill deletion",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "delete-dialog",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "danger-icon",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { size: 24 })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "eyebrow",
					children: "ADMIN CONFIRMATION"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: clearAll ? "Clear the entire billing ledger?" : `Delete ${target.serialNumber}?` }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: clearAll ? `This will permanently remove all ${totalBills} billing records, including the sample bills.` : `${target.partyName} · ${target.billNumber} · ${inr.format(target.finalAmount)} will be permanently removed.` }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "audit-retained",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fingerprint, { size: 16 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "The immutable audit history will be retained, including this deletion." })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "delete-dialog-actions",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "secondary-button",
						disabled: busy,
						onClick: onCancel,
						children: "Cancel"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						className: "danger-button",
						disabled: busy,
						onClick: onConfirm,
						children: [busy ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, {
							className: "spin",
							size: 17
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { size: 17 }), busy ? "Deleting…" : clearAll ? `Clear all ${totalBills} bills` : "Delete bill"]
					})]
				})
			]
		})
	});
}
function PaymentUpdateDialog({ bill, busy, onClose, onSave }) {
	const [paymentNow, setPaymentNow] = (0, import_react.useState)(outstandingAmount(bill) ? "" : "0");
	const [paymentMethod, setPaymentMethod] = (0, import_react.useState)(bill.paymentMethod);
	const [paymentMethodOther, setPaymentMethodOther] = (0, import_react.useState)(bill.paymentMethodOther);
	const [chequeNumber, setChequeNumber] = (0, import_react.useState)(bill.chequeNumber);
	const [chequeDate, setChequeDate] = (0, import_react.useState)(bill.chequeDate || today);
	const remaining = outstandingAmount(bill);
	const amountNow = Math.max(0, Number(paymentNow) || 0);
	const totalPaid = bill.paidAmount + amountNow;
	const leftAfter = Math.max(0, bill.finalAmount - totalPaid);
	const invalid = amountNow > remaining || paymentMethod === "Other" && !paymentMethodOther.trim();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "modal-backdrop",
		role: "dialog",
		"aria-modal": "true",
		"aria-label": `Update payment for ${bill.serialNumber}`,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "payment-dialog",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "dialog-header",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "eyebrow",
						children: "RECORD PAYMENT"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { children: [
						bill.serialNumber,
						" · ",
						bill.partyName
					] })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "icon-button",
						"aria-label": "Close payment dialog",
						onClick: onClose,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 18 })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "payment-accounting-grid",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Bill total" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: inr.format(bill.finalAmount) })] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Previously sent" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: inr.format(bill.paidAmount) })] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "outstanding",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Currently left" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: inr.format(remaining) })]
						})
					]
				}),
				remaining > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "payment-amount-field",
					children: ["Payment sent (₹)", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						autoFocus: true,
						type: "number",
						min: "0",
						max: remaining,
						step: "0.01",
						placeholder: "Enter this payment",
						value: paymentNow,
						onChange: (event) => setPaymentNow(event.target.value)
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "payment-quick-actions",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setPaymentNow(String(remaining)),
						children: "Send full balance"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setPaymentNow(""),
						children: "Clear amount"
					})]
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "payment-after-grid",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Total sent" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: inr.format(totalPaid) })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: leftAfter ? "left" : "clear",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Balance after payment" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: inr.format(leftAfter) })]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "payment-dialog-fields",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: ["Payment method", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							value: paymentMethod,
							onChange: (event) => setPaymentMethod(event.target.value),
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "GPay" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Account Transfer" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Cheque" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Cash" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Other" })
							]
						})] }),
						paymentMethod === "Other" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: ["Another method *", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							value: paymentMethodOther,
							onChange: (event) => setPaymentMethodOther(event.target.value)
						})] }),
						paymentMethod === "Cheque" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: ["Cheque number", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							value: chequeNumber,
							onChange: (event) => setChequeNumber(event.target.value)
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: ["Payment date", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "date",
							value: chequeDate,
							onChange: (event) => setChequeDate(event.target.value)
						})] })
					]
				}),
				amountNow > remaining && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "form-error",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { size: 16 }), "Payment cannot exceed the outstanding balance."]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "payment-dialog-actions",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "secondary-button",
						onClick: onClose,
						children: "Cancel"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						className: "primary-button",
						disabled: busy || invalid || amountNow <= 0,
						onClick: () => onSave({
							paidAmount: totalPaid,
							paymentMethod,
							paymentMethodOther,
							chequeNumber,
							chequeDate
						}),
						children: [busy ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, {
							className: "spin",
							size: 17
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WalletCards, { size: 17 }), busy ? "Saving…" : leftAfter ? "Record part payment" : "Mark fully paid"]
					})]
				})
			]
		})
	});
}
function BillingApp() {
	const [data, setData] = (0, import_react.useState)(null);
	const [checking, setChecking] = (0, import_react.useState)(true);
	const [view, setView] = (0, import_react.useState)("dashboard");
	const [mobileNav, setMobileNav] = (0, import_react.useState)(false);
	const [filters, setFilters] = (0, import_react.useState)(defaultFilters);
	const [draft, setDraft] = (0, import_react.useState)(emptyDraft);
	const [saving, setSaving] = (0, import_react.useState)(false);
	const [toast, setToast] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)("");
	const [voucherPageBillId, setVoucherPageBillId] = (0, import_react.useState)(null);
	const [exportOpen, setExportOpen] = (0, import_react.useState)(false);
	const [deleteTarget, setDeleteTarget] = (0, import_react.useState)(null);
	const [deleting, setDeleting] = (0, import_react.useState)(false);
	const [paymentTarget, setPaymentTarget] = (0, import_react.useState)(null);
	const [paymentSaving, setPaymentSaving] = (0, import_react.useState)(false);
	const [selectedBillIds, setSelectedBillIds] = (0, import_react.useState)(() => /* @__PURE__ */ new Set());
	async function loadData() {
		const response = await fetch("/api/bootstrap", { cache: "no-store" });
		if (response.status === 401) {
			setData(null);
			return;
		}
		const result = await response.json();
		if (!response.ok) throw new Error(result.error ?? "Unable to load billing data.");
		setData(result);
	}
	(0, import_react.useEffect)(() => {
		loadData().catch((loadError) => setError(loadError instanceof Error ? loadError.message : "Unable to load data.")).finally(() => setChecking(false));
	}, []);
	(0, import_react.useEffect)(() => {
		if (!toast) return;
		const timeout = window.setTimeout(() => setToast(""), 3200);
		return () => window.clearTimeout(timeout);
	}, [toast]);
	const filteredBills = (0, import_react.useMemo)(() => {
		if (!data) return [];
		const query = filters.search.trim().toLowerCase();
		return data.bills.filter((bill) => {
			const date = bill.date.slice(0, 10);
			return (!query || [
				bill.serialNumber,
				bill.billNumber,
				bill.partyName,
				bill.gstNumber,
				bill.majorItem,
				bill.category,
				bill.area
			].some((value) => value.toLowerCase().includes(query))) && (filters.status === "All" || billPaymentState(bill) === filters.status) && (!filters.category || bill.category === filters.category) && (!filters.area || bill.area === filters.area) && (!filters.month || date.slice(5, 7) === filters.month) && (!filters.year || date.slice(0, 4) === filters.year) && (!filters.date || date === filters.date);
		}).sort((a, b) => filters.sort === "newest" ? b.date.localeCompare(a.date) || b.id - a.id : a.date.localeCompare(b.date) || a.id - b.id);
	}, [data, filters]);
	const totals = (0, import_react.useMemo)(() => {
		return {
			total: filteredBills.reduce((sum, bill) => sum + bill.finalAmount, 0),
			paid: filteredBills.reduce((sum, bill) => sum + Math.min(bill.finalAmount, bill.paidAmount), 0),
			due: filteredBills.reduce((sum, bill) => sum + outstandingAmount(bill), 0),
			count: filteredBills.length
		};
	}, [filteredBills]);
	const activeLedgerBills = (0, import_react.useMemo)(() => filteredBills.filter((bill) => outstandingAmount(bill) > 0), [filteredBills]);
	const selectedLedgerBills = (0, import_react.useMemo)(() => activeLedgerBills.filter((bill) => selectedBillIds.has(bill.id)), [activeLedgerBills, selectedBillIds]);
	const exportBills = view === "ledger" ? activeLedgerBills : filteredBills;
	const partyGstNumbers = (0, import_react.useMemo)(() => {
		const gstByParty = /* @__PURE__ */ new Map();
		data?.bills.forEach((bill) => {
			const key = bill.partyName.trim().toLowerCase();
			if (key && bill.gstNumber.trim() && !gstByParty.has(key)) gstByParty.set(key, bill.gstNumber);
		});
		return gstByParty;
	}, [data]);
	const categoryStats = (0, import_react.useMemo)(() => {
		const groups = /* @__PURE__ */ new Map();
		filteredBills.forEach((bill) => groups.set(bill.category, (groups.get(bill.category) ?? 0) + bill.finalAmount));
		const max = Math.max(...groups.values(), 1);
		return [...groups.entries()].sort((a, b) => b[1] - a[1]).map(([name, value]) => ({
			name,
			value,
			width: `${Math.max(8, value / max * 100)}%`
		}));
	}, [filteredBills]);
	const base = Number(draft.basePrice) || 0;
	const gstAmount = base * Number(draft.gstPercent) / 100;
	const tdsAmount = draft.tdsType === "percent" ? base * (Number(draft.tdsInput) || 0) / 100 : Number(draft.tdsInput) || 0;
	const finalAmount = Math.max(0, base + gstAmount - tdsAmount);
	const draftPaidAmount = Math.min(finalAmount, Math.max(0, Number(draft.paidAmount) || 0));
	const draftPaymentState = draftPaidAmount >= finalAmount && finalAmount > 0 ? "Paid" : draftPaidAmount > 0 ? "Partial" : "Due";
	const partialPaymentSelected = draft.paidAmount === "" || draftPaymentState === "Partial";
	const paymentDetailsVisible = draftPaymentState === "Paid" || partialPaymentSelected;
	function updateDraftParty(partyName) {
		const savedGstNumber = partyGstNumbers.get(partyName.trim().toLowerCase());
		setDraft({
			...draft,
			partyName,
			gstNumber: savedGstNumber ?? draft.gstNumber
		});
	}
	async function signOut() {
		await fetch("/api/auth", { method: "DELETE" });
		setData(null);
		setView("dashboard");
	}
	async function saveBill(event) {
		event.preventDefault();
		setSaving(true);
		setError("");
		try {
			const response = await fetch("/api/bills", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({
					...draft,
					basePrice: Number(draft.basePrice),
					gstPercent: Number(draft.gstPercent),
					tdsInput: Number(draft.tdsInput),
					paidAmount: draft.status === "Paid" ? finalAmount : draftPaidAmount
				})
			});
			const result = await response.json();
			if (!response.ok || !result.bill) throw new Error(result.error ?? "Unable to save bill.");
			setDraft({
				...emptyDraft,
				date: today
			});
			await loadData();
			setVoucherPageBillId(result.bill.id);
			setView("vouchers");
			setToast(`${result.bill.serialNumber} saved to the ledger`);
		} catch (saveError) {
			setError(saveError instanceof Error ? saveError.message : "Unable to save bill.");
		} finally {
			setSaving(false);
		}
	}
	async function recordPayment(value) {
		if (!paymentTarget) return;
		setPaymentSaving(true);
		setError("");
		try {
			const response = await fetch("/api/bills", {
				method: "PATCH",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({
					id: paymentTarget.id,
					...value
				})
			});
			const result = await response.json();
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
	async function updateBill(bill) {
		setError("");
		try {
			const response = await fetch("/api/bills", {
				method: "PATCH",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({
					id: bill.id,
					date: bill.date,
					billNumber: bill.billNumber,
					partyName: bill.partyName,
					gstNumber: bill.gstNumber,
					majorItem: bill.majorItem,
					category: bill.category,
					area: bill.area,
					stateCode: bill.stateCode,
					basePrice: bill.basePrice,
					gstPercent: bill.gstPercent,
					tdsType: bill.tdsType,
					tdsInput: bill.tdsInput,
					status: bill.status,
					paidAmount: bill.paidAmount,
					paymentMethod: bill.paymentMethod,
					paymentMethodOther: bill.paymentMethodOther,
					chequeNumber: bill.chequeNumber,
					chequeDate: bill.chequeDate,
					prNumber: bill.prNumber,
					notes: bill.notes
				})
			});
			const result = await response.json();
			if (!response.ok || !result.bill) throw new Error(result.error ?? "Unable to update bill.");
			await loadData();
			setToast(`${bill.serialNumber} updated from the Excel chart`);
		} catch (updateError) {
			setError(updateError instanceof Error ? updateError.message : "Unable to update bill.");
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
			const result = await response.json();
			if (!response.ok) throw new Error(result.error ?? "Unable to delete billing records.");
			setDeleteTarget(null);
			await loadData();
			setToast(clearAll ? `${result.deleted ?? 0} bills cleared from the ledger` : `${deleteTarget.serialNumber} deleted`);
		} catch (deleteError) {
			setError(deleteError instanceof Error ? deleteError.message : "Unable to delete billing records.");
		} finally {
			setDeleting(false);
		}
	}
	function go(next) {
		if (next === "audit" && data?.user.role !== "Admin") return;
		if (next === "ledger") setFilters(defaultFilters);
		setView(next);
		setMobileNav(false);
		setError("");
	}
	function openVoucherPage(bill) {
		setVoucherPageBillId(bill.id);
		go("vouchers");
	}
	function toggleBillSelection(bill) {
		setSelectedBillIds((current) => {
			const next = new Set(current);
			if (next.has(bill.id)) next.delete(bill.id);
			else next.add(bill.id);
			return next;
		});
	}
	function toggleAllVisible(bills) {
		setSelectedBillIds((current) => {
			const next = new Set(current);
			const allSelected = bills.every((bill) => next.has(bill.id));
			bills.forEach((bill) => allSelected ? next.delete(bill.id) : next.add(bill.id));
			return next;
		});
	}
	if (checking) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "loading-page",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "brand-mark",
				children: "AD"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "spin" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Opening your local billing desk…" })
		]
	});
	if (!data) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Login, { onLogin: () => {
		setChecking(true);
		loadData().finally(() => setChecking(false));
	} });
	const pageTitle = {
		dashboard: ["Billing overview", "A live view of collections, dues and billing activity."],
		"new-bill": ["Create a new bill", "Enter billing details and generate a payment voucher."],
		vouchers: ["Payment vouchers", "Select, review and print vouchers from a dedicated workspace."],
		ledger: ["Billing ledger", "Search, filter, export and update every transaction."],
		history: ["Payment history", "See every payment grouped by party, item, bill and date."],
		"excel-chart": ["Excel bill chart", "Review and edit billing records in a familiar spreadsheet layout."],
		audit: ["Immutable audit chain", "A tamper-evident record of every important system action."],
		users: ["User access", "Manage Admin and Account department credentials."]
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "app-shell",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
				className: `sidebar ${mobileNav ? "open" : ""}`,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "brand-lockup",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "brand-mark",
							children: "AD"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Almerio" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Billing Desk" })] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "WORKSPACE" }), nav.filter((item) => !item.adminOnly || data.user.role === "Admin").map(({ id, label, icon: Icon }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						className: view === id ? "active" : "",
						onClick: () => go(id),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { size: 18 }),
							label,
							id === "ledger" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: data.bills.filter((bill) => outstandingAmount(bill) > 0).length }),
							id === "history" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: data.bills.length })
						]
					}, id))] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "sidebar-foot",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "security-card",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { size: 19 }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Local & protected" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: data.user.role === "Admin" ? "Audit chain enabled" : "Role protection enabled" })] })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "user-chip",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: data.user.displayName.split(" ").map((part) => part[0]).join("").slice(0, 2) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: data.user.displayName }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: data.user.role })] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									"aria-label": "Sign out",
									title: "Sign out",
									onClick: signOut,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { size: 17 })
								})
							]
						})]
					})
				]
			}),
			mobileNav && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				className: "nav-scrim",
				"aria-label": "Close navigation",
				onClick: () => setMobileNav(false)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				className: "workspace",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
						className: "topbar",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								className: "mobile-menu",
								"aria-label": "Open navigation",
								onClick: () => setMobileNav(true),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { size: 21 })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: pageTitle[view][0] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: pageTitle[view][1] })] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "top-actions",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "role-badge",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { size: 15 }), data.user.role]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										className: "secondary-button hide-mobile",
										onClick: () => setExportOpen(true),
										disabled: !exportBills.length,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { size: 17 }), "Export"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										className: "primary-button",
										onClick: () => go("new-bill"),
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { size: 18 }), "New bill"]
									})
								]
							})
						]
					}),
					error && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "page-alert",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { size: 17 }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: error }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								"aria-label": "Dismiss error",
								onClick: () => setError(""),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 16 })
							})
						]
					}),
					view === "dashboard" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "page-content",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Filters, {
								filters,
								setFilters,
								bills: data.bills
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
								className: "metrics-grid",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MetricCard, {
										label: "Gross billed",
										value: totals.count ? inr.format(totals.total) : "—",
										detail: totals.count ? `${totals.count} filtered records` : "No billing data",
										icon: BadgeIndianRupee,
										tone: "green"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MetricCard, {
										label: "Paid & settled",
										value: totals.count ? inr.format(totals.paid) : "—",
										detail: totals.count ? `${totals.total ? Math.round(totals.paid / totals.total * 100) : 0}% paid` : "No billing data",
										icon: WalletCards,
										tone: "blue"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MetricCard, {
										label: "Pending dues",
										value: totals.count ? inr.format(totals.due) : "—",
										detail: totals.count ? `${filteredBills.filter((bill) => outstandingAmount(bill) > 0).length} bills with balance` : "No billing data",
										icon: Clock3,
										tone: "amber"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MetricCard, {
										label: "Average bill",
										value: totals.count ? inr.format(totals.total / totals.count) : "—",
										detail: totals.count ? "Across current view" : "No billing data",
										icon: TrendingUp,
										tone: "plum"
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
								className: "dashboard-grid",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
									className: "panel category-panel",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "panel-heading",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "eyebrow",
												children: "BILLING MIX"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Value by category" })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, { size: 19 })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "bar-list",
											children: categoryStats.length ? categoryStats.map((stat) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "bar-row",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: stat.name }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: inr.format(stat.value) })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { style: { width: stat.width } }) })]
											}, stat.name)) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "muted",
												children: "No category data in this view."
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "collection-ring",
											style: { "--progress": `${totals.total ? totals.paid / totals.total * 360 : 0}deg` },
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: totals.count ? `${totals.total ? Math.round(totals.paid / totals.total * 100) : 0}%` : "—" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: totals.count ? "paid" : "no data" })] })
										})
									]
								}), data.user.role === "Admin" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
									className: "panel activity-panel",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "panel-heading",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "eyebrow",
											children: "RECENT CONTROL EVENTS"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Audit activity" })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											onClick: () => go("audit"),
											children: "View chain"
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "activity-list",
										children: data.audit.length ? data.audit.slice(0, 5).map((entry) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: `activity-dot ${entry.action.includes("STATUS") ? "amber" : entry.action.includes("USER") ? "blue" : ""}`,
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fingerprint, { size: 15 })
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: auditDetailsLabel(entry) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("small", { children: [
											entry.username,
											" · ",
											dateTimeLabel(entry.createdAt)
										] })] })] }, entry.id)) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "panel-blank",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fingerprint, { size: 20 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "No audit activity" })]
										})
									})]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
									className: "panel activity-panel",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "panel-heading",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "eyebrow",
											children: "PAYMENT SNAPSHOT"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Billing status" })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WalletCards, { size: 19 })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "payment-snapshot",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusPill, { status: "Paid" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: totals.count ? filteredBills.filter((bill) => billPaymentState(bill) === "Paid").length : "—" })] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusPill, { status: "Partial" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: totals.count ? filteredBills.filter((bill) => billPaymentState(bill) === "Partial").length : "—" })] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusPill, { status: "Due" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: totals.count ? filteredBills.filter((bill) => billPaymentState(bill) === "Due").length : "—" })] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: totals.count ? `${totals.count} bills in the current view` : "No billing data in the current view" })
										]
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
								className: "panel recent-panel",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "panel-heading",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "eyebrow",
										children: "LATEST RECORDS"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Recent billing activity" })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										onClick: () => go("ledger"),
										children: "Open full ledger"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BillTable, {
									bills: filteredBills.slice(0, 5),
									onVoucher: openVoucherPage,
									onStatus: setPaymentTarget,
									dense: true
								})]
							})
						]
					}),
					view === "new-bill" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "page-content bill-layout",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							className: "panel bill-form",
							onSubmit: saveBill,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "form-section-title",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "01" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Bill identity" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Reference and party information" })] })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "form-grid",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: ["Date *", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											required: true,
											type: "date",
											value: draft.date,
											onChange: (e) => setDraft({
												...draft,
												date: e.target.value
											})
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: ["Serial number", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											disabled: true,
											value: data.nextSerial
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: ["Bill number *", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											required: true,
											placeholder: "e.g. AIS/25-26/054",
											value: draft.billNumber,
											onChange: (e) => setDraft({
												...draft,
												billNumber: e.target.value
											})
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: ["P.R. number", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											placeholder: "e.g. PR-2311",
											value: draft.prNumber,
											onChange: (e) => setDraft({
												...draft,
												prNumber: e.target.value
											})
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: [
											"Party name *",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												required: true,
												list: "party-name-list",
												placeholder: "Search or enter party",
												value: draft.partyName,
												onChange: (e) => updateDraftParty(e.target.value)
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("datalist", {
												id: "party-name-list",
												children: [...new Set(data.bills.map((bill) => bill.partyName))].sort().map((party) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { value: party }, party))
											})
										] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: [
											"GST number (optional)",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												list: "gst-number-list",
												placeholder: "Auto-filled for saved parties",
												value: draft.gstNumber,
												onChange: (e) => setDraft({
													...draft,
													gstNumber: e.target.value.toUpperCase()
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", {
												className: "field-help",
												children: "Suggested from the party's latest bill and always editable."
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("datalist", {
												id: "gst-number-list",
												children: [...new Set(data.bills.map((bill) => bill.gstNumber).filter(Boolean))].sort().map((gstNumber) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { value: gstNumber }, gstNumber))
											})
										] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: "span-2",
											children: ["Major item *", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												required: true,
												placeholder: "Primary product, good or service",
												value: draft.majorItem,
												onChange: (e) => setDraft({
													...draft,
													majorItem: e.target.value
												})
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: [
											"Category *",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												required: true,
												list: "category-list",
												placeholder: "Engineering",
												value: draft.category,
												onChange: (e) => setDraft({
													...draft,
													category: e.target.value
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("datalist", {
												id: "category-list",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Engineering" }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Avionics" }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Materials" }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Services" }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Logistics" })
												]
											})
										] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: ["Area *", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											required: true,
											placeholder: "Mohali",
											value: draft.area,
											onChange: (e) => setDraft({
												...draft,
												area: e.target.value
											})
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "state-field",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												htmlFor: "state-code-search",
												children: "State / Union territory *"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StateCodePicker, {
												value: draft.stateCode,
												onChange: (stateCode) => setDraft({
													...draft,
													stateCode
												})
											})]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "form-section-title",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "02" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Tax computation" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "GST, TDS and final payable amount" })] })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "form-grid",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: ["Base price (₹) *", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											required: true,
											min: "0",
											step: "0.01",
											type: "number",
											placeholder: "0.00",
											value: draft.basePrice,
											onChange: (e) => setDraft({
												...draft,
												basePrice: e.target.value
											})
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: ["GST bracket (optional)", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
											value: draft.gstPercent,
											onChange: (e) => setDraft({
												...draft,
												gstPercent: e.target.value
											}),
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
													value: "0",
													children: "No GST"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
													value: "5",
													children: "5%"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
													value: "18",
													children: "18%"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
													value: "40",
													children: "40%"
												})
											]
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: ["TDS method (optional)", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
											value: draft.tdsType,
											onChange: (e) => setDraft({
												...draft,
												tdsType: e.target.value
											}),
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "percent",
												children: "Percentage of base"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "amount",
												children: "Manual amount"
											})]
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: [
											"TDS ",
											draft.tdsType === "percent" ? "(%)" : "(₹)",
											" (optional)",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												min: "0",
												step: "0.01",
												type: "number",
												placeholder: "0",
												value: draft.tdsInput,
												onChange: (e) => setDraft({
													...draft,
													tdsInput: e.target.value
												})
											})
										] })
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "calculation-strip",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Base price" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: inr.format(base) })] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "+" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
											"GST (",
											draft.gstPercent,
											"%)"
										] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: inr.format(gstAmount) })] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "−" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "TDS" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: inr.format(tdsAmount) })] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "=" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "final",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Final amount" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: inr.format(finalAmount) })]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "form-section-title",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "03" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Payment & voucher" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Status, payment method and reference details" })] })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "status-choice",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											className: draftPaymentState === "Paid" ? "selected paid" : "",
											onClick: () => setDraft({
												...draft,
												status: "Paid",
												paidAmount: String(finalAmount)
											}),
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { size: 19 }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Fully paid" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Pay the complete bill amount" })] })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											className: partialPaymentSelected ? "selected partial" : "",
											onClick: () => setDraft({
												...draft,
												status: "Due",
												paidAmount: draftPaidAmount > 0 && draftPaidAmount < finalAmount ? draft.paidAmount : ""
											}),
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WalletCards, { size: 19 }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Part payment" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Pay only part of the amount" })] })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											className: draftPaymentState === "Due" && draft.paidAmount !== "" ? "selected due" : "",
											onClick: () => setDraft({
												...draft,
												status: "Due",
												paidAmount: "0"
											}),
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock3, { size: 19 }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Not paid" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "The complete amount remains due" })] })]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "form-grid",
									children: [
										partialPaymentSelected && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: [
											"Amount pay (₹)",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												min: "0",
												max: finalAmount,
												step: "0.01",
												type: "number",
												value: draft.paidAmount,
												onChange: (e) => {
													const paid = Number(e.target.value) || 0;
													setDraft({
														...draft,
														paidAmount: e.target.value,
														status: paid >= finalAmount && finalAmount > 0 ? "Paid" : "Due"
													});
												}
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("small", {
												className: "field-help",
												children: ["Balance left: ", inr.format(Math.max(0, finalAmount - draftPaidAmount))]
											})
										] }),
										paymentDetailsVisible && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: ["Payment method", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
												value: draft.paymentMethod,
												onChange: (e) => setDraft({
													...draft,
													paymentMethod: e.target.value,
													paymentMethodOther: e.target.value === "Other" ? draft.paymentMethodOther : ""
												}),
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "GPay" }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Account Transfer" }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Cheque" }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Cash" }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Other" })
												]
											})] }),
											draft.paymentMethod === "Other" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: ["Another method *", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												required: true,
												placeholder: "Enter payment method",
												value: draft.paymentMethodOther,
												onChange: (e) => setDraft({
													...draft,
													paymentMethodOther: e.target.value
												})
											})] }),
											draft.paymentMethod === "Cheque" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: ["Cheque number", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												placeholder: "Optional",
												value: draft.chequeNumber,
												onChange: (e) => setDraft({
													...draft,
													chequeNumber: e.target.value
												})
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: ["Payment date", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "date",
												value: draft.chequeDate,
												onChange: (e) => setDraft({
													...draft,
													chequeDate: e.target.value
												})
											})] })
										] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: "span-2",
											children: ["Internal notes", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
												rows: 3,
												placeholder: "Optional private note",
												value: draft.notes,
												onChange: (e) => setDraft({
													...draft,
													notes: e.target.value
												})
											})]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "form-actions",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										className: "secondary-button",
										onClick: () => setDraft(emptyDraft),
										children: "Reset form"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										className: "primary-button",
										disabled: saving,
										children: [saving ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, {
											className: "spin",
											size: 18
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReceiptIndianRupee, { size: 18 }), saving ? "Saving…" : "Save & generate voucher"]
									})]
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
							className: "bill-summary",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "summary-card",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "eyebrow",
										children: "LIVE SUMMARY"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: draft.partyName || "New billing entry" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: draft.majorItem || "Major item will appear here" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "Serial" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: data.nextSerial })] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "Bill date" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: dateLabel(draft.date) })] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "GST" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: draft.gstPercent === "0" ? "Not applied" : `${draft.gstPercent}%` })] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "Payment" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: draft.paymentMethod === "Other" ? draft.paymentMethodOther || "Other" : draft.paymentMethod })] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "Status" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusPill, { status: draftPaymentState }) })] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "Paid" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: inr.format(draftPaidAmount) })] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "Balance left" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: inr.format(Math.max(0, finalAmount - draftPaidAmount)) })] })
									] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "summary-total",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Amount payable" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: inr.format(finalAmount) }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: amountWords(finalAmount) })
										]
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "summary-tip",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { size: 19 }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Recorded with accountability" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
									"Saving creates a chained audit record attributed to ",
									data.user.username,
									"."
								] })] })]
							})]
						})]
					}),
					view === "vouchers" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VoucherWorkspace, {
						bills: data.bills,
						selectedId: voucherPageBillId,
						onSelect: setVoucherPageBillId,
						onCreate: () => go("new-bill")
					}),
					view === "history" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PaymentHistoryView, {
						payments: data.paymentHistory,
						bills: data.bills
					}),
					view === "ledger" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "page-content",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "ledger-toolbar",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Filters, {
									compact: true,
									filters,
									setFilters,
									bills: data.bills
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
									data.user.role === "Admin" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										className: "danger-outline-button",
										onClick: () => setDeleteTarget("all"),
										disabled: !data.bills.length,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { size: 17 }), "Clear ledger"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										className: "secondary-button",
										onClick: () => setFilters(defaultFilters),
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Filter, { size: 17 }), "Reset"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										className: "primary-button",
										onClick: () => setExportOpen(true),
										disabled: !activeLedgerBills.length,
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { size: 17 }),
											"Export ",
											activeLedgerBills.length
										]
									})
								] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "ledger-printbar",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Printer, { size: 17 }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Active bills only" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Fully paid bills move out of the ledger and remain available in Payment History." })] })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									className: "primary-button",
									disabled: !selectedLedgerBills.length,
									onClick: () => openBillPrintTab(selectedLedgerBills),
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Printer, { size: 16 }),
										"Print selected (",
										selectedLedgerBills.length,
										")"
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									className: "secondary-button",
									disabled: !activeLedgerBills.length,
									onClick: () => openBillPrintTab(activeLedgerBills),
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Printer, { size: 16 }),
										"Print current view (",
										activeLedgerBills.length,
										")"
									]
								})] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "ledger-stats",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: activeLedgerBills.length }), " active records"] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { className: "partial-dot" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: activeLedgerBills.filter((bill) => billPaymentState(bill) === "Partial").length }),
										" part-paid"
									] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { className: "due-dot" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: activeLedgerBills.filter((bill) => billPaymentState(bill) === "Due").length }),
										" unpaid"
									] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "ledger-total",
										children: ["Outstanding ", inr.format(activeLedgerBills.reduce((sum, bill) => sum + outstandingAmount(bill), 0))]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
								className: "panel ledger-panel",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BillTable, {
									bills: activeLedgerBills,
									onVoucher: openVoucherPage,
									onStatus: setPaymentTarget,
									onPrint: (bill) => openBillPrintTab([bill]),
									selectedIds: selectedBillIds,
									onSelect: toggleBillSelection,
									onSelectAll: toggleAllVisible,
									onDelete: data.user.role === "Admin" ? setDeleteTarget : void 0,
									showDueAmount: true
								})
							})
						]
					}),
					view === "excel-chart" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExcelBillChart, {
						bills: data.bills,
						onSave: updateBill
					}),
					view === "audit" && data.user.role === "Admin" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "page-content audit-layout",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "audit-hero",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "round-icon",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fingerprint, { size: 23 })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "eyebrow",
									children: "CHAIN STATUS"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Audit trail verified" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Each event includes the fingerprint of the previous event. Database triggers prevent edits or deletion." })
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "chain-stat",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: data.audit.length }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "events loaded" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("small", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { size: 14 }), "Chain protection active"] })
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "panel audit-panel",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "panel-heading",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "eyebrow",
									children: "ACTIVITY LEDGER"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Most recent system events" })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "hash-key",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fingerprint, { size: 14 }), "SHA-256 fingerprints"]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "audit-list",
								children: data.audit.map((entry, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "chain-line",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: data.audit.length - index }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "audit-event",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "audit-top",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "action-tag",
												children: entry.action.replaceAll("_", " ")
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("time", { children: dateTimeLabel(entry.createdAt) })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: auditDetailsLabel(entry) }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: entry.username }),
											" · ",
											entry.role,
											" · ",
											entry.entityType,
											" #",
											entry.entityId
										] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "hash-row",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fingerprint, { size: 13 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: entry.hash })]
										})
									]
								})] }, entry.id))
							})]
						})]
					}),
					view === "users" && data.user.role === "Admin" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserManagement, {
						data,
						reload: loadData,
						notify: setToast
					})
				]
			}),
			toast && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "toast",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { size: 17 }), toast]
			}),
			exportOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExportDialog, {
				bills: exportBills,
				onClose: () => setExportOpen(false)
			}),
			paymentTarget && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PaymentUpdateDialog, {
				bill: paymentTarget,
				busy: paymentSaving,
				onClose: () => setPaymentTarget(null),
				onSave: recordPayment
			}),
			deleteTarget && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DeleteConfirm, {
				target: deleteTarget,
				totalBills: data.bills.length,
				busy: deleting,
				onCancel: () => setDeleteTarget(null),
				onConfirm: confirmDelete
			})
		]
	});
}
function UserManagement({ data, reload, notify }) {
	const [form, setForm] = (0, import_react.useState)({
		username: "",
		displayName: "",
		role: "Account",
		password: ""
	});
	const [editing, setEditing] = (0, import_react.useState)(null);
	const [editForm, setEditForm] = (0, import_react.useState)({
		username: "",
		displayName: "",
		role: "Account",
		active: true,
		password: ""
	});
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)("");
	async function createUser(event) {
		event.preventDefault();
		setBusy(true);
		setError("");
		const response = await fetch("/api/users", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify(form)
		});
		const result = await response.json();
		if (!response.ok) setError(result.error ?? "Unable to create user.");
		else {
			setForm({
				username: "",
				displayName: "",
				role: "Account",
				password: ""
			});
			await reload();
			notify(`${result.user?.username} added`);
		}
		setBusy(false);
	}
	async function toggleUser(user) {
		setError("");
		const response = await fetch("/api/users", {
			method: "PATCH",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({
				id: user.id,
				active: !user.active
			})
		});
		const result = await response.json();
		if (!response.ok) setError(result.error ?? "Unable to update user.");
		else {
			await reload();
			notify(`${user.username} ${user.active ? "deactivated" : "activated"}`);
		}
	}
	function editUser(user) {
		setEditing(user);
		setEditForm({
			username: user.username,
			displayName: user.displayName,
			role: user.role,
			active: user.active,
			password: ""
		});
		setError("");
	}
	async function updateUser(event) {
		event.preventDefault();
		if (!editing) return;
		setBusy(true);
		setError("");
		try {
			const response = await fetch("/api/users", {
				method: "PATCH",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({
					id: editing.id,
					...editForm
				})
			});
			const result = await response.json();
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
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "page-content users-layout",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "panel user-list-panel",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "panel-heading",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "eyebrow",
					children: "AUTHORISED TEAM"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { children: [data.users.length, " local accounts"] })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { size: 20 })]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "user-list",
				children: data.users.map((user) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "user-avatar",
						children: user.displayName.split(" ").map((part) => part[0]).join("").slice(0, 2)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: user.displayName }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("small", { children: ["@", user.username] })] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: `role-chip ${user.role.toLowerCase()}`,
						children: user.role
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: `access-state ${user.active ? "active" : ""}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}), user.active ? "Active" : "Inactive"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "user-actions",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							className: "secondary-button small",
							onClick: () => editUser(user),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { size: 13 }), "Edit"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: "secondary-button small",
							disabled: user.id === data.user.id,
							onClick: () => toggleUser(user),
							children: user.active ? "Deactivate" : "Activate"
						})]
					})
				] }, user.id))
			})]
		}), editing ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			className: "panel add-user-panel edit-user-panel",
			onSubmit: updateUser,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "round-icon",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { size: 21 })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "eyebrow",
					children: "EDIT ACCOUNT"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: editing.displayName }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "muted",
					children: "Update the account name, sign-in details and access."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: ["Display name", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					required: true,
					minLength: 2,
					placeholder: "Full name or department",
					value: editForm.displayName,
					onChange: (e) => setEditForm({
						...editForm,
						displayName: e.target.value
					})
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: ["Username", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					required: true,
					pattern: "[a-zA-Z0-9._-]{3,30}",
					value: editForm.username,
					onChange: (e) => setEditForm({
						...editForm,
						username: e.target.value
					})
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: ["Role", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
					disabled: editing.id === data.user.id,
					value: editForm.role,
					onChange: (e) => setEditForm({
						...editForm,
						role: e.target.value
					}),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Account" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Admin" })]
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: ["Status", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
					disabled: editing.id === data.user.id,
					value: editForm.active ? "Active" : "Inactive",
					onChange: (e) => setEditForm({
						...editForm,
						active: e.target.value === "Active"
					}),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Active" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Inactive" })]
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: ["New password", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					minLength: 6,
					type: "password",
					autoComplete: "new-password",
					placeholder: "Leave blank to keep current password",
					value: editForm.password,
					onChange: (e) => setEditForm({
						...editForm,
						password: e.target.value
					})
				})] }),
				editing.id === data.user.id && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "current-user-note",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { size: 14 }), "Your signed-in Admin role and active status are protected."]
				}),
				error && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "form-error",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { size: 16 }), error]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "user-form-actions",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "secondary-button",
						onClick: () => {
							setEditing(null);
							setError("");
						},
						children: "Cancel"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						className: "primary-button",
						disabled: busy,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { size: 17 }), busy ? "Saving…" : "Save changes"]
					})]
				})
			]
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			className: "panel add-user-panel",
			onSubmit: createUser,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "round-icon",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserCog, { size: 22 })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "eyebrow",
					children: "ADMIN CONTROL"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Add a local user" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "muted",
					children: "Create access for an administrator or Accounts Department team member."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: ["Display name", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					required: true,
					placeholder: "Full name or department",
					value: form.displayName,
					onChange: (e) => setForm({
						...form,
						displayName: e.target.value
					})
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: ["Username", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					required: true,
					pattern: "[a-zA-Z0-9._-]{3,30}",
					placeholder: "e.g. accounts2",
					value: form.username,
					onChange: (e) => setForm({
						...form,
						username: e.target.value
					})
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: ["Role", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
					value: form.role,
					onChange: (e) => setForm({
						...form,
						role: e.target.value
					}),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Account" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Admin" })]
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: ["Initial password", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					required: true,
					minLength: 6,
					type: "password",
					placeholder: "Minimum 6 characters",
					value: form.password,
					onChange: (e) => setForm({
						...form,
						password: e.target.value
					})
				})] }),
				error && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "form-error",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { size: 16 }), error]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					className: "primary-button wide",
					disabled: busy,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { size: 18 }), busy ? "Creating…" : "Create user"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "security-note",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { size: 15 }), "Only Admin users can manage local accounts."]
				})
			]
		})]
	});
}
//#endregion
export { VoucherPaper, BillingApp as default, Printer as n, createLucideIcon as r, RefreshCw as t };
