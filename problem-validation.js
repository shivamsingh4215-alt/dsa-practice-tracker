(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.ProblemValidation = api;
})(globalThis, function () {
  const TOPICS = ["Arrays","Strings","Hashing","Two Pointers","Binary Search","Linked Lists","Trees","Graphs","Dynamic Programming","Stacks & Queues","Heaps","Backtracking","Other"];
  const DIFFICULTIES = ["Easy","Medium","Hard"];
  function text(value, max) { return typeof value === "string" ? value.trim().slice(0, max) : ""; }
  function safeLink(value) {
    if (!value) return "";
    try { const url = new URL(value); return ["http:","https:"].includes(url.protocol) ? url.href : ""; }
    catch { return ""; }
  }
  function validate(input) {
    const errors = [];
    if (!input || typeof input !== "object" || Array.isArray(input)) return ["Problem must be an object."];
    if (!text(input.title, 120)) errors.push("Title is required (maximum 120 characters).");
    if (!TOPICS.includes(input.topic)) errors.push("Choose a supported topic.");
    if (!DIFFICULTIES.includes(input.difficulty)) errors.push("Choose Easy, Medium, or Hard.");
    if (input.url && !safeLink(input.url)) errors.push("Link must be a valid HTTP or HTTPS URL.");
    if (input.notes != null && typeof input.notes !== "string") errors.push("Notes must be text.");
    return errors;
  }
  function normalize(input, options = {}) {
    const errors = validate(input);
    if (errors.length) throw new TypeError(errors.join(" "));
    const now = options.today || new Date().toISOString().slice(0, 10);
    return {
      id: text(input.id, 100) || (options.idFactory || (() => "problem-" + Math.random().toString(36).slice(2, 11)))(),
      title: text(input.title, 120), topic: input.topic, difficulty: input.difficulty,
      url: safeLink(input.url), notes: text(input.notes, 1000),
      solved: Boolean(input.solved), attempts: Math.max(0, Math.floor(Number(input.attempts) || 0)),
      created: /^\d{4}-\d{2}-\d{2}$/.test(input.created || "") ? input.created : now,
      nextReview: /^\d{4}-\d{2}-\d{2}$/.test(input.nextReview || "") ? input.nextReview : "",
      reviewLevel: Math.max(0, Math.min(4, Math.floor(Number(input.reviewLevel) || 0)))
    };
  }
  return { TOPICS, DIFFICULTIES, safeLink, validate, normalize };
});