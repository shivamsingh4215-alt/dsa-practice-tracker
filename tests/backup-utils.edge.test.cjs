const test = require("node:test");
const assert = require("node:assert/strict");
const backup = require("../backup-utils.js");

test("parse rejects malformed JSON and unsupported versions", () => {
  assert.throws(() => backup.parse("{"), /valid JSON/);
  assert.throws(() => backup.parse(JSON.stringify({ version: 2, problems: [] })), /Unsupported/);
});

test("merge preserves existing records and ignores duplicate incoming IDs", () => {
  const existing = [{ id: "a", title: "Existing" }];
  const merged = backup.merge(existing, [
    { id: "a", title: "Replacement must be ignored" },
    { id: "b", title: "New" },
    { id: "b", title: "Duplicate must be ignored" }
  ]);
  assert.deepEqual(merged, [existing[0], { id: "b", title: "New" }]);
  assert.equal(existing.length, 1);
});

test("serialize output can be parsed back", () => {
  const records = [{ id: "x", title: "Two Sum" }];
  assert.deepEqual(backup.parse(backup.serialize(records)), records);
});
