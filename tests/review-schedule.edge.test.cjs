const test = require("node:test");
const assert = require("node:assert/strict");
const schedule = require("../review-schedule.js");

test("review levels stay within supported interval bounds", () => {
  assert.deepEqual(schedule.next(-10, false), { level: 0, days: 1 });
  assert.deepEqual(schedule.next(99, true), { level: 4, days: 30 });
});

test("date calculation crosses month and year boundaries", () => {
  assert.equal(schedule.nextReviewDate(0, false, new Date("2026-12-31T00:00:00Z")).date, "2027-01-01");
});

test("missing or invalid review dates are not due", () => {
  assert.equal(schedule.isDue(""), false);
  assert.equal(schedule.isDue("not-a-date"), false);
  assert.equal(schedule.isDue("2020-01-01", new Date("2026-01-01T12:00:00Z")), true);
});
