(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.LeetCodePotdUtils = api;
})(globalThis, function () {
  function isValidLeetCodeUrl(value) {
    try {
      const url = new URL(value);
      return url.protocol === "https:" && (url.hostname === "leetcode.com" || url.hostname === "www.leetcode.com") && url.pathname.startsWith("/problems/");
    } catch { return false; }
  }
  function summarizePotd(records) {
    const total = records.length;
    const solved = records.filter(item => item.solved).length;
    return { total, solved, pending: total - solved, completionRate: total ? Math.round(solved / total * 100) : 0 };
  }
  function sortPotd(records) {
    return records.slice().sort((a,b) => String(b.date || "").localeCompare(String(a.date || "")));
  }
  return { isValidLeetCodeUrl, summarizePotd, sortPotd };
});