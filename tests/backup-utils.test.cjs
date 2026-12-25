const test = require('node:test');
const assert = require('node:assert/strict');
const { validate, serialize, parse, merge } = require('../backup-utils.js');

const records = [{ id: 'one', title: 'Two Sum', topic: 'Arrays' }];

test('versioned backup round-trips problem records', () => {
  assert.deepEqual(parse(serialize(records, '2026-12-25T00:00:00.000Z')), records);
});

test('invalid JSON and unsupported formats are rejected', () => {
  assert.throws(() => parse('{broken'), /valid JSON/);
  assert.equal(validate({ version: 2, problems: records }), false);
  assert.throws(() => parse(JSON.stringify({ version: 1, problems: [{ title: 'No id' }] })), /Unsupported/);
});

test('merge adds new ids without replacing existing records', () => {
  assert.deepEqual(merge(records, [...records, { id: 'two', title: 'Valid Parentheses' }]), [
    ...records, { id: 'two', title: 'Valid Parentheses' }
  ]);
});