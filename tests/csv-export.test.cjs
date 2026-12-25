const test = require("node:test");
const assert = require("node:assert/strict");
const { cell, toCsv } = require("../csv-export.js");

test("quotes commas, quotes, and line breaks", () => {
  assert.equal(cell('A, "B"\nC'), '"A, ""B""\nC"');
});
test("prefixes formula-like values", () => {
  assert.equal(cell("=1+1"), '"\'=1+1"');
  assert.equal(cell("  @SUM(A1:A2)"), '"\'  @SUM(A1:A2)"');
});
test("exports a stable header and records", () => {
  const csv = toCsv([{ title: "Two Sum", topic: "Arrays", difficulty: "Easy", solved: true, attempts: 2 }]);
  assert.match(csv, /^"title","topic","difficulty"/);
  assert.match(csv, /"Two Sum","Arrays","Easy","true","2"/);
});
test("rejects non-array input", () => assert.throws(() => toCsv({}), TypeError));