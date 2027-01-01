const test = require("node:test");
const assert = require("node:assert/strict");
const analytics = require("../tracker-analytics.js");

test("empty input returns zeroed analytics", () => {
  assert.deepEqual(analytics.getStats([]), {
    total: 0, solved: 0, attempts: 0, due: 0, streak: 0,
    completionRate: 0, byDifficulty: { Easy: 0, Medium: 0, Hard: 0 }
  });
});

test("analytics ignores unknown difficulty, invalid dates, and invalid attempt values", () => {
  const stats = analytics.getStats([
    { solved: true, attempts: 2, difficulty: "Easy", created: "not-a-date" },
    { solved: false, attempts: "not-a-number", difficulty: "Expert", nextReview: "2000-01-01" }
  ], new Date("2026-01-01T12:00:00Z"));
  assert.equal(stats.total, 2);
  assert.equal(stats.solved, 1);
  assert.equal(stats.attempts, 2);
  assert.equal(stats.due, 1);
  assert.deepEqual(stats.byDifficulty, { Easy: 1, Medium: 0, Hard: 0 });
});

test("filtering does not mutate the original list", () => {
  const input = [
    { title: "Zebra", topic: "Arrays", difficulty: "Hard", created: "2026-01-01" },
    { title: "Alpha", topic: "Trees", difficulty: "Easy", created: "2026-01-02" }
  ];
  const original = input.slice();
  const result = analytics.filterProblems(input, { sort: "title" });
  assert.deepEqual(result.map(item => item.title), ["Alpha", "Zebra"]);
  assert.deepEqual(input, original);
});

test("search is case-insensitive and trims whitespace", () => {
  const input = [{ title: "Binary Search", topic: "Arrays", notes: "midpoint" }];
  assert.equal(analytics.filterProblems(input, { query: "  BINARY " }).length, 1);
});
