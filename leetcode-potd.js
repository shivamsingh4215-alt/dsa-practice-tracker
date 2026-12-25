(() => {
  "use strict";
  const KEY = "dsa-practice-tracker.leetcode-potd.v1";
  const $ = (selector) => document.querySelector(selector);
  const today = () => new Date().toISOString().slice(0, 10);
  const safeUrl = (value) => {
    try { const url = new URL(value); return ["https:","http:"].includes(url.protocol) ? url.href : ""; }
    catch { return ""; }
  };
  const read = () => {
    try { const value = JSON.parse(localStorage.getItem(KEY) || "[]"); return Array.isArray(value) ? value : []; }
    catch { return []; }
  };
  const write = (items) => localStorage.setItem(KEY, JSON.stringify(items));
  const host = document.querySelector("main.wrap");
  if (!host || document.querySelector("#leetcodePotd")) return;

  const style = document.createElement("style");
  style.textContent = `
    #leetcodePotd .potd-form{display:grid;grid-template-columns:2fr 1fr 1fr;gap:9px}
    #leetcodePotd .potd-form input:first-child{grid-column:1/-1}
    #leetcodePotd .potd-form textarea{grid-column:1/-1;min-height:65px}
    #leetcodePotd .potd-item{display:flex;justify-content:space-between;gap:14px;align-items:center;padding:13px 0;border-bottom:1px solid #26364c}
    #leetcodePotd .potd-item:last-child{border:0}
    #leetcodePotd .potd-meta{font-size:12px;color:#91a6c2;margin-top:5px}
    #leetcodePotd .potd-done{color:#8fe0bd}
    #leetcodePotd .potd-actions{display:flex;gap:7px;flex-wrap:wrap}
    @media(max-width:650px){#leetcodePotd .potd-form{grid-template-columns:1fr 1fr}#leetcodePotd .potd-item{align-items:flex-start;flex-direction:column}}
  `;
  document.head.append(style);
  const section = document.createElement("section");
  section.id = "leetcodePotd";
  section.className = "card";
  section.innerHTML = `
    <div class="row"><div class="grow"><h2>LeetCode Problem of the Day</h2><p>Keep a dated record of each daily challenge and your solution progress.</p></div><a href="https://leetcode.com/problemset/" target="_blank" rel="noopener noreferrer">LeetCode problems ↗</a></div>
    <form class="potd-form" id="potdForm">
      <input id="potdTitle" placeholder="Today's problem name" maxlength="120" required>
      <select id="potdDifficulty"><option>Easy</option><option selected>Medium</option><option>Hard</option></select>
      <input id="potdDate" type="date" required>
      <input id="potdUrl" type="url" placeholder="LeetCode problem URL" required>
      <textarea id="potdNotes" placeholder="Approach, complexity, or revision notes" maxlength="1000"></textarea>
      <button type="submit">Save daily problem</button>
    </form>
    <div class="row" style="margin-top:18px"><strong class="grow">Daily challenge history</strong><span class="hint" id="potdSummary"></span></div>
    <div id="potdList"></div>
  `;
  host.append(section);
  $("#potdDate").value = today();

  function render() {
    const records = read().sort((a,b) => b.date.localeCompare(a.date));
    const solved = records.filter(item => item.solved).length;
    $("#potdSummary").textContent = records.length + " logged · " + solved + " solved";
    $("#potdList").innerHTML = records.length ? records.map(item => {
      const link = safeUrl(item.url);
      return `<article class="potd-item"><div><strong>${escapeHtml(item.title)}</strong><div class="potd-meta">${item.date} · ${item.difficulty} · <span class="${item.solved ? "potd-done" : ""}">${item.solved ? "Solved" : "Pending"}</span></div>${item.notes ? `<div class="potd-meta">${escapeHtml(item.notes)}</div>` : ""}</div><div class="potd-actions">${link ? `<a href="${escapeHtml(link)}" target="_blank" rel="noopener noreferrer">Open ↗</a>` : ""}<button class="secondary" data-potd-toggle="${escapeHtml(item.id)}">${item.solved ? "Mark pending" : "Mark solved"}</button><button class="danger" data-potd-delete="${escapeHtml(item.id)}">Delete</button></div></article>`;
    }).join("") : '<div class="empty">No daily challenges logged yet. Add today\'s LeetCode POTD above.</div>';
  }
  function escapeHtml(value) {
    return String(value || "").replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
  }
  $("#potdForm").addEventListener("submit", event => {
    event.preventDefault();
    const title = $("#potdTitle").value.trim(), date = $("#potdDate").value, url = safeUrl($("#potdUrl").value.trim());
    if (!title || !date || !url) return alert("Enter a title, date, and valid LeetCode URL.");
    const records = read();
    if (records.some(item => item.date === date)) {
      if (!confirm("A POTD is already saved for this date. Add another entry anyway?")) return;
    }
    records.push({ id: (crypto.randomUUID ? crypto.randomUUID() : String(Date.now())), title, date, url, difficulty: $("#potdDifficulty").value, notes: $("#potdNotes").value.trim(), solved: false, createdAt: new Date().toISOString() });
    write(records);
    event.target.reset();
    $("#potdDate").value = today();
    render();
  });
  $("#potdList").addEventListener("click", event => {
    const toggle = event.target.closest("[data-potd-toggle]"), remove = event.target.closest("[data-potd-delete]");
    const records = read();
    if (toggle) {
      const record = records.find(item => item.id === toggle.dataset.potdToggle);
      if (record) record.solved = !record.solved;
      write(records); render();
    } else if (remove && confirm("Delete this daily challenge record?")) {
      write(records.filter(item => item.id !== remove.dataset.potdDelete)); render();
    }
  });
  render();
})();