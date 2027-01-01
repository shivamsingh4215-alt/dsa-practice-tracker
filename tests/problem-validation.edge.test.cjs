const test = require("node:test");
const assert = require("node:assert/strict");
const validation = require("../problem-validation.js");

const valid = {
  title: "  Two Sum  ", topic: "Arrays", difficulty: "Easy",
  url: "https://leetcode.com/problems/two-sum/", notes: "  Hash map  "
};

test("normalization trims text and uses an injected ID factory", () => {
  const result = validation.normalize(valid, { today: "2026-01-02", idFactory: () => "test-id" });
  assert.equal(result.id, "test-id");
  assert.equal(result.title, "Two Sum");
  assert.equal(result.notes, "Hash map");
  assert.equal(result.created, "2026-01-02");
});

test("unsafe URL schemes are rejected", () => {
  assert.ok(validation.validate({ ...valid, url: "javascript:alert(1)" }).some(x => x.includes("HTTP")));
});

test("validation rejects arrays and missing required fields", () => {
  assert.deepEqual(validation.validate([]), ["Problem must be an object."]);
  assert.ok(validation.validate({}).length >= 3);
});
