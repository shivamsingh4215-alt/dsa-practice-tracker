const test = require('node:test');
const assert = require('node:assert/strict');
const { next, nextReviewDate, isDue, intervals } = require('../review-schedule.js');

test('intervals advance after due reviews and stop at the cap', () => {
  assert.deepEqual(intervals, [1, 3, 7, 14, 30]);
  assert.deepEqual(next(0, true), { level: 1, days: 3 });
  assert.deepEqual(next(4, true), { level: 4, days: 30 });
});

test('review date uses UTC calendar arithmetic across month boundaries', () => {
  assert.deepEqual(nextReviewDate(1, true, new Date('2026-12-25T12:00:00Z')), {
    level: 2, days: 7, date: '2027-01-01'
  });
});

test('due checks handle missing, past, future and invalid dates', () => {
  const today = new Date('2026-12-25T12:00:00Z');
  assert.equal(isDue('', today), false);
  assert.equal(isDue('2026-12-24', today), true);
  assert.equal(isDue('2026-12-25', today), true);
  assert.equal(isDue('2026-12-26', today), false);
  assert.equal(isDue('not-a-date', today), false);
});