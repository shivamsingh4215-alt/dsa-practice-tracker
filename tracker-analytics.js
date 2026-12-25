(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.TrackerAnalytics = api;
})(globalThis, function () {
  function dateKey(value) {
    const date = value instanceof Date ? value : new Date(value);
    return Number.isNaN(date.getTime()) ? "" : date.toISOString().slice(0, 10);
  }
  function getStats(problems, today = new Date()) {
    const key = dateKey(today);
    const total = problems.length;
    const solved = problems.filter(problem => problem.solved).length;
    const attempts = problems.reduce((sum, problem) => sum + (Number(problem.attempts) || 0), 0);
    const due = problems.filter(problem => problem.nextReview && problem.nextReview <= key).length;
    const byDifficulty = { Easy: 0, Medium: 0, Hard: 0 };
    for (const problem of problems) if (Object.hasOwn(byDifficulty, problem.difficulty)) byDifficulty[problem.difficulty]++;
    const days = new Set();
    for (const problem of problems) {
      if (problem.created) days.add(dateKey(problem.created));
      if (problem.lastAttempt) days.add(dateKey(problem.lastAttempt));
      for (const activity of problem.activity || []) days.add(dateKey(activity));
    }
    days.delete("");
    let cursor = new Date(key + "T00:00:00Z");
    if (!days.has(key)) cursor.setUTCDate(cursor.getUTCDate() - 1);
    let streak = 0;
    while (days.has(dateKey(cursor))) {
      streak++;
      cursor.setUTCDate(cursor.getUTCDate() - 1);
    }
    return { total, solved, attempts, due, streak, completionRate: total ? Math.round(solved / total * 100) : 0, byDifficulty };
  }
  function filterProblems(problems, options = {}) {
    const { query = "", topic = "all", status = "all", sort = "newest" } = options;
    const q = query.trim().toLowerCase();
    return problems.filter(problem =>
      (!q || [problem.title, problem.topic, problem.notes].some(value => String(value || "").toLowerCase().includes(q))) &&
      (topic === "all" || problem.topic === topic) &&
      (status === "all" || status === "solved" && problem.solved || status === "unsolved" && !problem.solved ||
       status === "due" && problem.nextReview && problem.nextReview <= dateKey(new Date()))
    ).slice().sort((a, b) => {
      if (sort === "title") return String(a.title).localeCompare(String(b.title));
      if (sort === "difficulty") return ["Easy", "Medium", "Hard"].indexOf(a.difficulty) - ["Easy", "Medium", "Hard"].indexOf(b.difficulty);
      if (sort === "due") return String(a.nextReview || "9999-12-31").localeCompare(String(b.nextReview || "9999-12-31"));
      return String(b.created || "").localeCompare(String(a.created || ""));
    });
  }
  return { dateKey, getStats, filterProblems };
});
