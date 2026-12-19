const test = require('node:test');
const assert = require('node:assert/strict');
const { next } = require('../review-schedule.js');

test('first attempt schedules a review for tomorrow', () => {
  assert.deepEqual(next(0, false), { level: 0, days: 1 });
});

test('a due review advances to the next interval', () => {
  assert.deepEqual(next(0, true), { level: 1, days: 3 });
  assert.deepEqual(next(2, true), { level: 3, days: 14 });
});

test('an early attempt keeps the current interval', () => {
  assert.deepEqual(next(2, false), { level: 2, days: 7 });
});

test('the longest interval is capped at 30 days', () => {
  assert.deepEqual(next(4, true), { level: 4, days: 30 });
});

test('invalid levels safely start at the first interval', () => {
  assert.deepEqual(next(-1, false), { level: 0, days: 1 });
  assert.deepEqual(next('2', true), { level: 1, days: 3 });
});
