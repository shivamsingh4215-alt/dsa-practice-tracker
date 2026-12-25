(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.TrackerStorage = api;
})(globalThis, function () {
  function read(storage, key, fallback = []) {
    try {
      const raw = storage.getItem(key);
      return raw == null ? fallback : JSON.parse(raw);
    } catch { return fallback; }
  }
  function write(storage, key, value) {
    try { storage.setItem(key, JSON.stringify(value)); return { ok: true }; }
    catch (error) {
      return { ok: false, reason: error && error.name === "QuotaExceededError" ? "quota" : "unavailable" };
    }
  }
  function remove(storage, key) {
    try { storage.removeItem(key); return true; }
    catch { return false; }
  }
  return { read, write, remove };
});