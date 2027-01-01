const test = require("node:test");
const assert = require("node:assert/strict");
const csv = require("../csv-export.js");

test("CSV escapes quotes, commas, and line breaks", () => {
  const output = csv.toCsv([{ title: 'A "quoted", problem\nnext line' }]);
  assert.match(output, /""quoted""/);
  assert.match(output, /\r\n/);
});

test("CSV neutralizes spreadsheet formula prefixes", () => {
  for (const prefix of ["=", "+", "-", "@"]) {
    assert.match(csv.cell(prefix + "1+1"), /^"'?/);
    assert.ok(csv.cell(prefix + "1+1").startsWith('"\''), prefix);
  }
});

test("CSV rejects non-array input", () => {
  assert.throws(() => csv.toCsv({ title: "not a list" }), /array/);
});
