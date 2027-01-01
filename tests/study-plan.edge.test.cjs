const test = require("node:test");
const assert = require("node:assert/strict");
const plan = require("../study-plan.js");

test("coverage includes all requested topics including zero counts", () => {
  assert.deepEqual(plan.coverage([{ topic: "Arrays", solved: true }], ["Arrays", "Trees"]), [
    { topic: "Arrays", solved: 1 }, { topic: "Trees", solved: 0 }
  ]);
});

test("recommend returns null when every topic has solved coverage", () => {
  assert.equal(plan.recommend([{ topic: "Arrays", solved: true }], ["Arrays"]), null);
});

test("plan clamps invalid day and daily target values", () => {
  const result = plan.buildPlan([], { topics: ["Arrays"], days: 0, problemsPerDay: -2 });
  assert.equal(result.length, 1);
  assert.equal(result[0].target, 1);
});
