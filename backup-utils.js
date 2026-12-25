(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.TrackerBackup = api;
})(globalThis, function () {
  const VERSION = 1;
  function validate(value) {
    return Boolean(value && typeof value === "object" && value.version === VERSION &&
      Array.isArray(value.problems) && value.problems.every(item =>
        item && typeof item.id === "string" && typeof item.title === "string"));
  }
  function serialize(problems, exportedAt = new Date().toISOString()) {
    return JSON.stringify({ app: "DSA Practice Tracker", version: VERSION, exportedAt, problems }, null, 2);
  }
  function parse(text) {
    let data;
    try { data = JSON.parse(text); } catch { throw new Error("The selected file is not valid JSON."); }
    if (!validate(data)) throw new Error("Unsupported backup format or invalid problem records.");
    return data.problems;
  }
  function merge(existing, incoming) {
    const result = existing.slice();
    const ids = new Set(existing.map(item => item.id));
    for (const item of incoming) if (!ids.has(item.id)) { result.push(item); ids.add(item.id); }
    return result;
  }
  return { VERSION, validate, serialize, parse, merge };
});