const test = require("node:test");
const assert = require("node:assert/strict");
const { coverage, recommend, buildPlan } = require("../study-plan.js");

test("counts solved records by topic only", () => {
  assert.deepEqual(coverage([{ topic: "Arrays", solved: true }, { topic: "Arrays", solved: false }], ["Arrays"]), [{ topic: "Arrays", solved: 1 }]);
});
test("recommends the first uncovered topic", () => {
  assert.equal(recommend([{ topic: "Arrays", solved: true }], ["Arrays","Trees"]), "Trees");
});
test("returns null when every topic has solved work", () => {
  assert.equal(recommend([{ topic: "Arrays", solved: true }], ["Arrays"]), null);
});
test("builds the requested number of daily targets", () => {
  const plan = buildPlan([], { days: 5, problemsPerDay: 3, topics: ["Trees","Graphs"] });
  assert.equal(plan.length, 5);
  assert.deepEqual(plan[0], { day: 1, focus: "Graphs", target: 3 });
});