(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.ReviewSchedule = api;
})(globalThis, function () {
  const intervals = [1, 3, 7, 14, 30];
  function next(level, isDue) {
    const current = Number.isInteger(level) ? Math.max(0, Math.min(level, intervals.length - 1)) : 0;
    const nextLevel = isDue ? Math.min(current + 1, intervals.length - 1) : current;
    return { level: nextLevel, days: intervals[nextLevel] };
  }
  function addDays(date, days) {
    const result = new Date(date);
    result.setUTCDate(result.getUTCDate() + days);
    return result.toISOString().slice(0, 10);
  }
  function nextReviewDate(level, isDue, fromDate = new Date()) {
    const interval = next(level, isDue);
    return { ...interval, date: addDays(fromDate, interval.days) };
  }
  function isDue(date, today = new Date()) {
    if (!date) return false;
    const dueDate = new Date(date + "T00:00:00Z");
    const current = new Date(today);
    if (Number.isNaN(dueDate.getTime()) || Number.isNaN(current.getTime())) return false;
    const todayKey = Date.UTC(current.getUTCFullYear(), current.getUTCMonth(), current.getUTCDate());
    return dueDate.getTime() <= todayKey;
  }
  return { intervals, next, nextReviewDate, isDue };
});
