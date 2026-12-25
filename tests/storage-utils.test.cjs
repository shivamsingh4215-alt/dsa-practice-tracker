const test = require("node:test");
const assert = require("node:assert/strict");
const { read, write, remove } = require("../storage-utils.js");

function memoryStorage() {
  const data = new Map();
  return { getItem: key => data.has(key) ? data.get(key) : null, setItem: (key,value) => data.set(key,value), removeItem: key => data.delete(key) };
}
test("reads JSON and returns fallback for malformed data", () => {
  const storage = memoryStorage(); storage.setItem("x", '{"ok":true}');
  assert.deepEqual(read(storage, "x"), { ok: true });
  storage.setItem("x", "{");
  assert.deepEqual(read(storage, "x", []), []);
});
test("writes and removes values", () => {
  const storage = memoryStorage();
  assert.deepEqual(write(storage, "x", [1,2]), { ok: true });
  assert.deepEqual(read(storage, "x"), [1,2]);
  assert.equal(remove(storage, "x"), true);
});
test("reports storage quota failures without throwing", () => {
  const storage = { setItem() { const error = new Error(); error.name = "QuotaExceededError"; throw error; } };
  assert.deepEqual(write(storage, "x", []), { ok: false, reason: "quota" });
});