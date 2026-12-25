const test = require("node:test");
const assert = require("node:assert/strict");
const { isValidLeetCodeUrl, summarizePotd, sortPotd } = require("../leetcode-potd-utils.js");

test("accepts LeetCode problem URLs and rejects unsafe hosts", () => {
  assert.equal(isValidLeetCodeUrl("https://leetcode.com/problems/two-sum/"), true);
  assert.equal(isValidLeetCodeUrl("javascript:alert(1)"), false);
  assert.equal(isValidLeetCodeUrl("https://example.com/problem"), false);
});
test("summarizes total, solved, and pending challenges", () => {
  assert.deepEqual(summarizePotd([{ solved: true }, { solved: false }, { solved: true }]), { total: 3, solved: 2, pending: 1, completionRate: 67 });
});
test("sorts daily records newest first without mutating input", () => {
  const input = [{ date: "2026-12-20" }, { date: "2026-12-25" }];
  assert.deepEqual(sortPotd(input).map(item => item.date), ["2026-12-25", "2026-12-20"]);
  assert.equal(input[0].date, "2026-12-20");
});
