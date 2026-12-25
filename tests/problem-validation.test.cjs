const test = require("node:test");
const assert = require("node:assert/strict");
const { validate, normalize, safeLink } = require("../problem-validation.js");

test("rejects missing titles and unsupported categories", () => {
  assert.equal(validate({ title: "", topic: "Unknown", difficulty: "Expert" }).length, 3);
});
test("accepts a valid record and trims bounded text", () => {
  const result = normalize({ title: "  Two Sum  ", topic: "Arrays", difficulty: "Easy", notes: " note " }, { idFactory: () => "p1", today: "2026-12-25" });
  assert.equal(result.id, "p1");
  assert.equal(result.title, "Two Sum");
  assert.equal(result.notes, "note");
  assert.equal(result.created, "2026-12-25");
});
test("rejects unsafe protocols", () => {
  assert.equal(safeLink("javascript:alert(1)"), "");
  assert.equal(validate({ title: "X", topic: "Arrays", difficulty: "Easy", url: "javascript:alert(1)" }).length, 1);
});
test("normalizes negative attempts and review levels", () => {
  const result = normalize({ title: "X", topic: "Trees", difficulty: "Hard", attempts: -5, reviewLevel: 99 }, { idFactory: () => "p2" });
  assert.equal(result.attempts, 0);
  assert.equal(result.reviewLevel, 4);
});