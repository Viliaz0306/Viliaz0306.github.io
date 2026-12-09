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
function newRow(line) {
  const [name, spec] = CATALOG[line - 1];
  return { line: String(line), name, spec, quantity: "", amount: "", confirmed: false, note: "", source: "blank" };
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
function usedRows(rows) {
  return rows.filter((row) => row.quantity.trim() || row.amount.trim());
}
function quantityError(row) {
  if (!row.quantity.trim() && !row.amount.trim() && row.source !== "ocr") return "";
  const quantity = decimal(row.quantity);
  return quantity === null || quantity <= 0n ? "\u8BF7\u586B\u5199\u5927\u4E8E\u96F6\u7684\u6570\u91CF" : "";
}
function rankedRows(rows) {
  return rows.filter((row) => row.confirmed && decimal(row.quantity) > 0n).slice().sort((a, b) => {
    const difference = decimal(b.quantity) - decimal(a.quantity);
    return difference === 0n ? Number(a.line) - Number(b.line) : difference > 0n ? 1 : -1;
  });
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
    pending: rows.filter((row) => row.note || quantityError(row) || used.includes(row) && !row.confirmed).length
  };
}
function identity(department, start, end) {
  const input = department.trim();
  if (!input || /[<>:"/\\|?*\u0000-\u001f]/.test(input)) throw new Error("\u8BF7\u586B\u5199\u6709\u6548\u7684\u79D1\u5BA4\u540D\u79F0");
  const validDate = (value) => /^\d{4}-\d{2}-\d{2}$/.test(value) && (/* @__PURE__ */ new Date(`${value}T12:00:00Z`)).toISOString().startsWith(value);
  if (!validDate(start) || !validDate(end) || start > end) throw new Error("\u8BF7\u586B\u5199\u6B63\u786E\u7684\u5F00\u59CB\u548C\u7ED3\u675F\u65E5\u671F");
  const dept = input.endsWith("\u9EBB\u9189\u90E8") ? input : `${input}\u9EBB\u9189\u90E8`;
  const period = `${start.replaceAll("-", ".")}-${end.replaceAll("-", ".")}`;
  return { dept, period, filename: `\u9EBB\u9189\u533B\u5B66\u4E2D\u5FC3\u68C0\u67E5\u8868+${dept}+${period}.docx` };
}
function box(item) {
  const points = item.poly || [];
  const xs = points.map((point) => point[0]), ys = points.map((point) => point[1]);
  return { ...item, left: Math.min(...xs), right: Math.max(...xs), x: (Math.min(...xs) + Math.max(...xs)) / 2, y: (Math.min(...ys) + Math.max(...ys)) / 2 };
}
function median(values) {
  const sorted = [...values].sort((a, b) => a - b);
  return sorted[Math.floor(sorted.length / 2)];
}
function numericCandidate(text) {
  const normalized = String(text).replace(/．/g, ".").trim();
  if (/ml|mg|ug|μg|毫|片|粒|[:：*×]/i.test(normalized)) return "";
  return /^\d+(?:\.\d{1,6})?$/.test(normalized) ? normalized : "";
}
function readRowItems(items, width) {
  const blocks = items.filter((item) => item.poly?.length >= 4).map(box);
  const quantities = blocks.filter((block) => block.x > width * 0.84).map((block) => ({ ...block, value: numericCandidate(block.text) })).filter((block) => block.value);
  if (!quantities.length) return { quantity: "", amount: "", note: "", source: "blank" };
  return {
    quantity: quantities.length === 1 ? quantities[0].value : "",
    amount: "",
    source: "ocr",
    note: quantities.length !== 1 ? "\u6570\u91CF\u6709\u591A\u4E2A\u5019\u9009\uFF0C\u8BF7\u5BF9\u7167\u539F\u56FE\u586B\u5199" : quantities[0].score < 0.9 ? "\u624B\u5199\u6570\u91CF\u7F6E\u4FE1\u5EA6\u8F83\u4F4E\uFF0C\u8BF7\u6838\u5BF9" : "",
    candidates: { quantity: quantities.map((item) => item.text) }
  };
}
function parseOcr(items, width, height) {
  const blocks = items.filter((item) => item.poly?.length >= 4).map(box);
  const anchors = /* @__PURE__ */ new Map();
  for (const block of blocks) {
    if (block.x < width * 0.12 && /^\d{1,2}$/.test(block.text.trim())) {
      const line = Number(block.text);
      if (line >= 1 && line <= 25 && (!anchors.has(line) || block.score > anchors.get(line).score)) anchors.set(line, block);
    }
  }
  const ordered = [...anchors.entries()].sort((a, b) => a[0] - b[0]);
  const slopes = ordered.slice(1).map(([line, item], index) => (item.y - ordered[index][1].y) / (line - ordered[index][0]));
  const step = slopes.length ? median(slopes) : height / 26;
  const intercept = ordered.length ? median(ordered.map(([line, item]) => item.y - step * line)) : step / 2;
  const aligned = ordered.length >= 8 && step > 0 && ordered.filter(([line, item]) => Math.abs(item.y - (intercept + line * step)) < step * 0.4).length >= ordered.length * 0.8;
  const rows = emptyRows();
  for (const row of rows) {
    const y = intercept + Number(row.line) * step;
    row.band = [Math.max(0, (y - step * 0.48) / height), Math.min(1, (y + step * 0.48) / height)];
    if (!aligned) {
      row.note = "\u884C\u53F7\u5B9A\u4F4D\u4E0D\u8DB3\uFF0C\u8BF7\u6821\u6B63\u8868\u683C\u56DB\u89D2\u540E\u91CD\u8BD5";
      continue;
    }
    const band = blocks.filter((block) => Math.abs(block.y - y) < step * 0.44);
    Object.assign(row, readRowItems(band, width));
  }
  return { rows, aligned, anchors: ordered.length };
}

export {
  CATALOG,
  emptyRows,
  decimal,
  formatDecimal,
  unitPrice,
  quantityError,
  rankedRows,
  rowError,
  summary,
  identity,
  parseOcr
};
