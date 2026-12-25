const test = require('node:test');
const assert = require('node:assert/strict');
const { getStats, filterProblems } = require('../tracker-analytics.js');

const data = [
  { id: 'a', title: 'Two Sum', topic: 'Arrays', difficulty: 'Easy', solved: true, attempts: 3, created: '2026-12-24', lastAttempt: '2026-12-25' },
  { id: 'b', title: 'Longest Substring', topic: 'Strings', difficulty: 'Medium', solved: false, attempts: 2, created: '2026-12-23', nextReview: '2026-12-24' }
];

test('analytics returns completion, due reviews and difficulty counts', () => {
  assert.deepEqual(getStats(data, new Date('2026-12-25T12:00:00Z')), {
    total: 2, solved: 1, attempts: 5, due: 1, streak: 2, completionRate: 50,
    byDifficulty: { Easy: 1, Medium: 1, Hard: 0 }
  });
});

test('filters combine query, topic and solved status', () => {
  assert.deepEqual(filterProblems(data, { query: 'substring', topic: 'Strings', status: 'unsolved' }).map(x => x.id), ['b']);
});

test('sorting returns a new array', () => {
  const sorted = filterProblems(data, { sort: 'title' });
  assert.equal(sorted[0].title, 'Longest Substring');
  assert.equal(data[0].title, 'Two Sum');
});