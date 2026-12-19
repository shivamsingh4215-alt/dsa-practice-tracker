(function (root, factory) {
  const schedule = factory();
  if (typeof module === "object" && module.exports) module.exports = schedule;
  else root.ReviewSchedule = schedule;
})(globalThis, function () {
  const intervals = [1, 3, 7, 14, 30];
  function next(level, isDue) {
    const current = Number.isInteger(level) ? Math.max(0, Math.min(level, intervals.length - 1)) : 0;
    const nextLevel = isDue ? Math.min(current + 1, intervals.length - 1) : current;
    return { level: nextLevel, days: intervals[nextLevel] };
  }
  return { next };
});
