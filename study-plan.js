(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.StudyPlan = api;
})(globalThis, function () {
  const DEFAULT_TOPICS = ["Arrays","Strings","Hashing","Two Pointers","Binary Search","Linked Lists","Trees","Graphs","Dynamic Programming","Stacks & Queues","Heaps","Backtracking"];
  function coverage(records, topics = DEFAULT_TOPICS) {
    const counts = Object.fromEntries(topics.map(topic => [topic, 0]));
    for (const item of records || []) if (Object.hasOwn(counts, item.topic) && item.solved) counts[item.topic]++;
    return topics.map(topic => ({ topic, solved: counts[topic] }));
  }
  function recommend(records, topics = DEFAULT_TOPICS) {
    const solved = new Set((records || []).filter(item => item.solved).map(item => item.topic));
    return topics.find(topic => !solved.has(topic)) || null;
  }
  function buildPlan(records, options = {}) {
    const topics = options.topics || DEFAULT_TOPICS;
    const perDay = Math.max(1, Math.floor(Number(options.problemsPerDay) || 2));
    const days = Math.max(1, Math.floor(Number(options.days) || 7));
    const ordered = coverage(records, topics).sort((a,b) => a.solved-b.solved || a.topic.localeCompare(b.topic));
    return Array.from({ length: days }, (_, index) => ({
      day: index + 1,
      focus: ordered[index % ordered.length]?.topic || "Review",
      target: perDay
    }));
  }
  return { DEFAULT_TOPICS, coverage, recommend, buildPlan };
});