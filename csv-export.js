(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.TrackerCsv = api;
})(globalThis, function () {
  const COLUMNS = ["title","topic","difficulty","solved","attempts","created","lastAttempt","nextReview","url","notes"];
  function cell(value) {
    let text = value == null ? "" : String(value);
    // Prevent spreadsheet formula execution when opening exported data.
    if (/^[\s]*[=+@-]/.test(text)) text = "'" + text;
    return '"' + text.replace(/"/g, '""') + '"';
  }
  function toCsv(records) {
    if (!Array.isArray(records)) throw new TypeError("Records must be an array.");
    return [COLUMNS.map(cell).join(","), ...records.map(record =>
      COLUMNS.map(key => cell(key === "solved" ? Boolean(record[key]) : record[key])).join(",")
    )].join("\r\n");
  }
  return { COLUMNS, cell, toCsv };
});