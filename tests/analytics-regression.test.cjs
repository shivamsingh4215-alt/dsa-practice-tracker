const test = require("node:test");
const assert = require("node:assert/strict");
const { getStats, filterProblems } = require("../tracker-analytics.js");

test("empty tracker has zeroed progress metrics", () => {
  assert.deepEqual(getStats([], new Date("2026-12-25T12:00:00Z")), {
    total: 0, solved: 0, attempts: 0, due: 0, streak: 0,
    completionRate: 0, byDifficulty: { Easy: 0, Medium: 0, Hard: 0 }
  });
});
test("filtering does not mutate the source array", () => {
  const records = [
    { title: "Tree traversal", topic: "Trees", notes: "", difficulty: "Medium", solved: false, created: "2026-12-01" },
    { title: "Two Sum", topic: "Arrays", notes: "", difficulty: "Easy", solved: true, created: "2026-12-02" }
  ];
  const original = records.map(item => item.title);
  const result = filterProblems(records, { query: "tree", sort: "title" });
  assert.deepEqual(result.map(item => item.title), ["Tree traversal"]);
  assert.deepEqual(records.map(item => item.title), original);
});
test("completion rate is rounded to a whole percentage", () => {
  const stats = getStats([
    { solved: true, attempts: 1, difficulty: "Easy" },
    { solved: false, attempts: 2, difficulty: "Hard" },
    { solved: false, attempts: 0, difficulty: "Medium" }
  ], new Date("2026-12-25T12:00:00Z"));
  assert.equal(stats.completionRate, 33);
  assert.equal(stats.attempts, 3);
});