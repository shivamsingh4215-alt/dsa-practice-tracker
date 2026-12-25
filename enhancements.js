(() => {
  "use strict";
  const KEY = "dsa-practice-tracker.problems.v1";
  const $ = selector => document.querySelector(selector);
  const read = () => {
    try { const value = JSON.parse(localStorage.getItem(KEY) || "[]"); return Array.isArray(value) ? value : []; }
    catch { return []; }
  };
  const write = records => localStorage.setItem(KEY, JSON.stringify(records));
  const today = () => new Date().toISOString().slice(0, 10);
  const style = document.createElement("style");
  style.textContent = `
    .insight-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin-top:14px}
    .insight{background:#0c1523;border:1px solid #263a52;border-radius:12px;padding:13px}
    .insight strong{display:block;font-size:21px;color:#f3f7fc}.insight span{font-size:11px;color:#91a6c2}
    .extra-tools{display:flex;gap:9px;flex-wrap:wrap;margin:14px 0}.extra-tools button,.extra-tools select{min-height:40px}
    .difficulty-line{display:flex;gap:10px;align-items:center;margin:9px 0;font-size:12px;color:#a9b8cd}
    .difficulty-line span{width:62px}.difficulty-track{height:7px;background:#25354a;border-radius:8px;overflow:hidden;flex:1}
    .difficulty-track i{display:block;height:100%;background:#62a4f5;border-radius:8px}
    @media(max-width:600px){.insight-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
  `;
  document.head.append(style);
  const list = $("#list");
  if (!list) return;
  const tools = document.createElement("div");
  tools.className = "extra-tools";
  tools.innerHTML = '<select id="sortProblems" aria-label="Sort problems"><option value="newest">Newest first</option><option value="title">Name A–Z</option><option value="difficulty">Difficulty</option><option value="due">Review date</option></select><button type="button" class="secondary" id="pickRandom">Pick a problem</button><button type="button" class="secondary" id="importBackup">Import backup</button><input type="file" id="backupFile" accept="application/json,.json" hidden>';
  const insights = document.createElement("section");
  insights.className = "insight-grid";
  const breakdown = document.createElement("section");
  breakdown.className = "card";
  breakdown.style.marginTop = "14px";
  breakdown.innerHTML = '<h3 style="margin-top:0">Difficulty breakdown</h3><div id="difficultyBreakdown"></div>';
  list.before(tools, insights, breakdown);

  function updateInsights() {
    const records = read();
    const stats = window.TrackerAnalytics ? window.TrackerAnalytics.getStats(records) : {
      total: records.length, solved: records.filter(x => x.solved).length,
      attempts: records.reduce((sum,x) => sum + (Number(x.attempts)||0),0),
      due: records.filter(x => x.nextReview && x.nextReview <= today()).length,
      streak: 0, completionRate: 0,
      byDifficulty: { Easy: 0, Medium: 0, Hard: 0 }
    };
    insights.innerHTML = [
      [stats.streak, "DAY STREAK"], [stats.attempts, "TOTAL ATTEMPTS"],
      [stats.completionRate + "%", "COMPLETION RATE"]
    ].map(([value,label]) => '<div class="insight"><strong>'+value+'</strong><span>'+label+'</span></div>').join("");
    const levels = ["Easy","Medium","Hard"], max = Math.max(1, ...levels.map(level => stats.byDifficulty[level]));
    $("#difficultyBreakdown").innerHTML = levels.map(level =>
      '<div class="difficulty-line"><span>'+level+'</span><div class="difficulty-track"><i style="width:'+(stats.byDifficulty[level]/max*100)+'%"></i></div><b>'+stats.byDifficulty[level]+'</b></div>'
    ).join("");
  }

  function rerender() {
    $("#search").dispatchEvent(new Event("input", { bubbles: true }));
    updateInsights();
  }

  list.addEventListener("click", event => {
    const button = event.target.closest("button[data-act]");
    if (!button || !["attempt","solve"].includes(button.dataset.act)) return;
    const id = button.dataset.id;
    setTimeout(() => {
      const records = read(), record = records.find(item => item.id === id);
      if (!record) return;
      record.activity = Array.isArray(record.activity) ? record.activity : [];
      if (!record.activity.includes(today())) record.activity.push(today());
      write(records);
      updateInsights();
    }, 0);
  });

  $("#sortProblems").addEventListener("change", () => {
    const rows = [...list.querySelectorAll(".problem")], mode = $("#sortProblems").value;
    rows.sort((a,b) => {
      const titleA = a.querySelector(".title")?.textContent.trim() || "";
      const titleB = b.querySelector(".title")?.textContent.trim() || "";
      if (mode === "title") return titleA.localeCompare(titleB);
      if (mode === "difficulty") {
        const rank = node => ["Easy","Medium","Hard"].indexOf(node.querySelector(".meta .badge:nth-child(2)")?.textContent);
        return rank(a)-rank(b);
      }
      if (mode === "due") {
        const date = node => node.textContent.match(/Next review (\d{4}-\d{2}-\d{2})/)?.[1] || "9999-12-31";
        return date(a).localeCompare(date(b));
      }
      return 0;
    });
    rows.forEach(row => list.append(row));
  });

  $("#pickRandom").addEventListener("click", () => {
    const open = read().filter(item => !item.solved);
    if (!open.length) return alert("No unsolved problems yet. Add one to get started!");
    const selected = open[Math.floor(Math.random() * open.length)];
    $("#search").value = selected.title;
    rerender();
    list.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  $("#importBackup").addEventListener("click", () => $("#backupFile").click());
  $("#backupFile").addEventListener("change", async event => {
    const file = event.target.files?.[0];
    if (!file) return;
    try {
      const incoming = window.TrackerBackup.parse(await file.text());
      const existing = read(), merged = window.TrackerBackup.merge(existing, incoming);
      const count = merged.length - existing.length;
      if (!count) return alert("No new problems found in this backup.");
      if (!confirm("Import " + count + " new problem(s)? Existing records will be kept.")) return;
      write(merged);
      $("#search").value = "";
      $("#filter").value = "all";
      $("#topicFilter").value = "all";
      rerender();
      alert("Imported " + count + " problem(s).");
    } catch (error) { alert(error.message || "Could not import this backup."); }
    finally { event.target.value = ""; }
  });

  const exportButton = $("#export");
  if (exportButton && window.TrackerBackup) {
    exportButton.addEventListener("click", event => {
      event.stopImmediatePropagation();
      const blob = new Blob([window.TrackerBackup.serialize(read())], { type: "application/json" });
      const url = URL.createObjectURL(blob), anchor = document.createElement("a");
      anchor.href = url; anchor.download = "dsa-practice-tracker-backup.json"; anchor.click();
      URL.revokeObjectURL(url);
    }, true);
  }
  updateInsights();
})();