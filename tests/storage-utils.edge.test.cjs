const test = require("node:test");
const assert = require("node:assert/strict");
const storageUtils = require("../storage-utils.js");

test("read returns fallback for missing and malformed values", () => {
  const storage = { getItem: () => "{" };
  assert.deepEqual(storageUtils.read(storage, "items", []), []);
});

test("write reports quota failures without throwing", () => {
  const storage = { setItem() { const error = new Error("full"); error.name = "QuotaExceededError"; throw error; } };
  assert.deepEqual(storageUtils.write(storage, "items", []), { ok: false, reason: "quota" });
});

test("remove reports unavailable storage safely", () => {
  assert.equal(storageUtils.remove({ removeItem() { throw new Error("blocked"); } }, "items"), false);
});
