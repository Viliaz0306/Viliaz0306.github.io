var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __require = /* @__PURE__ */ ((x) => typeof require !== "undefined" ? require : typeof Proxy !== "undefined" ? new Proxy(x, {
  get: (a, b) => (typeof require !== "undefined" ? require : a)[b]
}) : x)(function(x) {
  if (typeof require !== "undefined") return require.apply(this, arguments);
  throw Error('Dynamic require of "' + x + '" is not supported');
});
var __commonJS = (cb, mod) => function __require2() {
  try {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  } catch (e) {
    throw mod = 0, e;
  }
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// src/core.js
var CATALOG = [
  ["\u82AC\u592A\u5C3C\u900F\u76AE\u8D34\u5242", "4.125mg"],
  ["\u67B8\u6A7C\u9178\u82AC\u592A\u5C3C\u6CE8\u5C04\u6DB2", "2ml:0.1mg"],
  ["\u67B8\u6A7C\u9178\u8212\u82AC\u592A\u5C3C\u6CE8\u5C04\u6DB2", "1ml:50ug"],
  ["\u67B8\u6A7C\u9178\u8212\u82AC\u592A\u5C3C\u6CE8\u5C04\u6DB2", "2ml:100ug"],
  ["\u67B8\u6A7C\u9178\u8212\u82AC\u592A\u5C3C\u6CE8\u5C04\u6DB2", "10ml:50ug"],
  ["\u78F7\u9178\u53EF\u5F85\u56E0\u7247", "30mg*20\u7247"],
  ["\u786B\u9178\u5417\u5561\u6CE8\u5C04\u6DB2", "1ml:10mg"],
  ["\u76D0\u9178\u5E03\u6842\u55EA\u6CE8\u5C04\u6DB2", "2ml:100mg"],
  ["\u76D0\u9178\u9EBB\u9EC4\u78B1\u6CE8\u5C04\u6DB2", "1ml:30mg"],
  ["\u76D0\u9178\u5417\u5561\u7F13\u91CA\u7247", "30mg*10\u7247"],
  ["\u76D0\u9178\u5417\u5561\u7F13\u91CA\u7247", "10mg*10\u7247"],
  ["\u76D0\u9178\u5417\u5561\u6CE8\u5C04\u6DB2", "1ml:10mg"],
  ["\u76D0\u9178\u54CC\u66FF\u5576\u6CE8\u5C04\u6DB2", "2ml:100mg"],
  ["\u76D0\u9178\u7F9F\u8003\u916E\u7F13\u91CA\u7247", "10mg*30\u7247"],
  ["\u76D0\u9178\u7F9F\u8003\u916E\u7F13\u91CA\u7247", "40mg*10\u7247"],
  ["\u76D0\u9178\u7F9F\u8003\u916E\u80F6\u56CA", "10mg*10\u7C92"],
  ["\u76D0\u9178\u7F9F\u8003\u916E\u6CE8\u5C04\u6DB2", "2ml:20mg"],
  ["\u76D0\u9178\u7F9F\u8003\u916E\u6CE8\u5C04\u6DB2", "1ml:10mg"],
  ["\u76D0\u9178\u6C22\u5417\u5561\u916E\u6CE8\u5C04\u6DB2", "2ml:2mg"],
  ["\u6CE8\u5C04\u7528\u76D0\u9178\u745E\u82AC\u592A\u5C3C", "2mg"],
  ["\u6CE8\u5C04\u7528\u76D0\u9178\u745E\u82AC\u592A\u5C3C", "1mg"],
  ["\u54AA\u8FBE\u5511\u4ED1\u6CE8\u5C04\u6DB2", "2ml:10mg"],
  ["\u54AA\u8FBE\u5511\u4ED1\u6CE8\u5C04\u6DB2", "10ml:50mg"],
  ["\u76D0\u9178\u827E\u53F8\u6C2F\u80FA\u916E\u6CE8\u5C04\u6DB2", "2ml:50mg"],
  ["\u5BCC\u9A6C\u9178\u5965\u8D5B\u5229\u5B9A\u6CE8\u5C04\u6DB2", "10ml:10mg"]
];
var DEFAULT_PRICES = Object.freeze({ 3: "49.75", 5: "49.75", 9: "4.116", 17: "306.10", 18: "180.06", 19: "86.38", 20: "137.11", 21: "89.90", 22: "25.10", 24: "91.80" });
function newRow(line) {
  const [name, spec] = CATALOG[line - 1];
  return { line: String(line), name, spec, quantity: "", unitPrice: DEFAULT_PRICES[line] || "", amount: "", amountMode: "auto", confirmed: false, note: "", source: "blank" };
}
function emptyRows() {
  return CATALOG.map((_, index) => newRow(index + 1));
}
var SCALE = 1000000n;
function decimal(value) {
  const text = String(value ?? "").trim().replace(/．/g, ".");
  if (!/^\d+(?:\.\d{1,6})?$/.test(text)) return null;
  const [whole, fraction = ""] = text.split(".");
  return BigInt(whole) * SCALE + BigInt(fraction.padEnd(6, "0"));
}
function formatDecimal(value, minimum = 2) {
  const negative = value < 0n;
  const absolute = negative ? -value : value;
  let fraction = (absolute % SCALE).toString().padStart(6, "0").replace(/0+$/, "");
  fraction = fraction.padEnd(minimum, "0");
  return `${negative ? "-" : ""}${absolute / SCALE}${fraction ? "." + fraction : ""}`;
}
function unitPrice(amount, quantity) {
  const cents = (decimal(amount) * 100n + decimal(quantity) / 2n) / decimal(quantity);
  return `${cents / 100n}.${(cents % 100n).toString().padStart(2, "0")}`;
}
function calculatedAmount(quantity, price) {
  const count = decimal(quantity), unit = decimal(price);
  return count !== null && count > 0n && unit !== null ? formatDecimal(count * unit / SCALE) : "";
}
function refreshAmount(row) {
  if (row.amountMode !== "manual") row.amount = calculatedAmount(row.quantity, row.unitPrice);
  return row;
}
function usedRows(rows) {
  return rows.filter((row) => row.source !== "candidate" && (row.quantity.trim() || row.amount.trim()));
}
function quantityError(row) {
  if (!row.quantity.trim() && !row.amount.trim() && row.source !== "ocr") return "";
  const quantity = decimal(row.quantity);
  return quantity === null || quantity <= 0n ? "\u8BF7\u586B\u5199\u5927\u4E8E\u96F6\u7684\u6570\u91CF" : "";
}
function rankedRows(rows) {
  return rows.filter((row) => row.source !== "candidate" && decimal(row.quantity) > 0n).slice().sort((a, b) => {
    const difference = decimal(b.quantity) - decimal(a.quantity);
    return difference === 0n ? Number(a.line) - Number(b.line) : difference > 0n ? 1 : -1;
  });
}
function unusualQuantity(row, rows) {
  const quantity = decimal(row.quantity);
  if (row.source === "candidate" || quantity === null || quantity <= 0n) return false;
  const others = rows.filter((other) => other !== row && other.source !== "candidate").map((other) => decimal(other.quantity)).filter((value) => value !== null && value > 0n).sort((a, b) => a < b ? -1 : a > b ? 1 : 0);
  if (others.length < 3) return false;
  const middle = Math.floor(others.length / 2);
  const median = others.length % 2 ? others[middle] : (others[middle - 1] + others[middle]) / 2n;
  return quantity > median * 10n;
}
function rowError(row) {
  if (!row.quantity.trim() && !row.amount.trim()) return "";
  const quantity = decimal(row.quantity), amount = decimal(row.amount);
  if (quantity === null || quantity <= 0n) return "\u8BF7\u586B\u5199\u5927\u4E8E\u96F6\u7684\u6570\u91CF";
  if (amount === null) return "\u8BF7\u586B\u5199\u6709\u6548\u7684\u8BE5\u884C\u91D1\u989D";
  return "";
}
function summary(rows, extras = []) {
  const used = usedRows(rows);
  const sorted = rankedRows(rows);
  const drugTotal = used.reduce((sum, row) => sum + (decimal(row.amount) ?? 0n), 0n);
  const extraTotal = extras.reduce((sum, extra) => sum + (decimal(extra.amount) ?? 0n), 0n);
  return {
    used,
    top: sorted.slice(0, 5),
    drugTotal,
    extraTotal,
    total: drugTotal + extraTotal,
    pending: rows.filter((row) => row.source === "candidate" || quantityError(row) || used.includes(row) && !row.confirmed).length
  };
}
function identity(department, start, end) {
  const input = department.trim();
  if (!input || /[<>:"/\\|?*\u0000-\u001f]/.test(input)) throw new Error("\u8BF7\u586B\u5199\u6709\u6548\u7684\u79D1\u5BA4\u540D\u79F0");
  const validDate = (value) => /^\d{4}-\d{2}-\d{2}$/.test(value) && (/* @__PURE__ */ new Date(`${value}T12:00:00Z`)).toISOString().startsWith(value);
  if (!validDate(start) || !validDate(end) || start > end) throw new Error("\u8BF7\u586B\u5199\u6B63\u786E\u7684\u5F00\u59CB\u548C\u7ED3\u675F\u65E5\u671F");
  const dept = input.endsWith("\u90E8") ? input : `${input}\u9EBB\u9189\u90E8`;
  const period = `${start.replaceAll("-", ".")}-${end.replaceAll("-", ".")}`;
  return { dept, period, filename: `\u9EBB\u9189\u533B\u5B66\u4E2D\u5FC3\u68C0\u67E5\u8868+${dept}+${period}.docx` };
}

export {
  __require,
  __commonJS,
  __toESM,
  CATALOG,
  DEFAULT_PRICES,
  emptyRows,
  decimal,
  formatDecimal,
  unitPrice,
  refreshAmount,
  quantityError,
  rankedRows,
  unusualQuantity,
  rowError,
  summary,
  identity
};
