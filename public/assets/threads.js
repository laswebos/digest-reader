// Threads page: stories tracked across days, from /data/threads/index.json and the topic files.
import { escapeHtml } from "./ui.js";
import { dateLabel } from "./export.js";

const SECTIONS = [
  { status: "ONGOING", label: "ONGOING" },
  { status: "SEEN ONCE", label: "SEEN ONCE SO FAR" },
  { status: "DORMANT", label: "EARLIER" },
];
const BADGE = { ONGOING: "ok", "SEEN ONCE": "", DORMANT: "mute" };

const notice = document.getElementById("notice");
const lead = document.getElementById("lead");
const bar = document.getElementById("threads-bar");
const select = document.getElementById("topic-filter");
const onceBox = document.getElementById("show-once");
const shown = document.getElementById("threads-shown");
const box = document.getElementById("sections");

let topics = [];
let all = [];
let selected = "";
let showOnce = false;

function quietEmpty(text) {
  lead.textContent = "Stories tracked across days in story memory.";
  box.innerHTML = `<p class="thread-empty">${escapeHtml(text)}</p>`;
  bar.hidden = true;
}

function writeUrl() {
  const p = new URLSearchParams(location.search);
  if (selected) p.set("threads", selected);
  else p.delete("threads");
  if (showOnce) p.set("once", "1");
  else p.delete("once");
  const qs = p.toString();
  history.replaceState(null, "", qs ? `${location.pathname}?${qs}` : location.pathname);
}

function row(t) {
  const badge = BADGE[t.status] ?? "";
  const updates = `${t.updates} update${t.updates === 1 ? "" : "s"}`;
  const dates = (t.dates || [t.last]).map(dateLabel).join(", ");
  return `<article class="item thread-row" data-thread="${escapeHtml(t.id)}">
    <div class="item-head">
      <a class="title" href="/digest.html?date=${encodeURIComponent(t.last)}&topic=${encodeURIComponent(t.topic)}">${escapeHtml(t.title)}</a>
      <span class="tag ${badge}">${escapeHtml(t.status)}</span>
    </div>
    <p class="snippet">${escapeHtml(t.summary)}</p>
    <div class="meta">
      <span class="src">${escapeHtml(topics.find((x) => x.id === t.topic)?.label || t.topic)} · Last ${escapeHtml(dateLabel(t.last))} · ${updates}${t.updates > 1 ? ` · ${escapeHtml(dates)}` : ""}</span>
    </div>
  </article>`;
}

function draw() {
  if (!selected && !all.length) {
    quietEmpty("No story threads yet.");
    return;
  }
  const inTopic = selected ? all.filter((t) => t.topic === selected) : all;
  if (!inTopic.length) {
    quietEmpty(selected ? "No story threads for this topic yet." : "No story threads yet.");
    return;
  }
  // By default show only real stories with two or more updates. One-off items stay behind a control.
  const list = showOnce ? inTopic : inTopic.filter((t) => t.updates >= 2);
  const sections = showOnce ? SECTIONS : SECTIONS.filter((s) => s.status !== "SEEN ONCE");
  bar.hidden = false;
  if (!list.length) {
    box.innerHTML = `<p class="thread-empty">No threading stories here yet. Turn on "Show one-off items" to see the single-day items.</p>`;
    lead.textContent = selected
      ? "No threads with 2 or more updates for this topic yet."
      : "No threads with 2 or more updates yet.";
    shown.textContent = `Showing 0 of ${inTopic.length} threads.`;
    return;
  }
  const parts = [];
  for (const sec of sections) {
    const rows = list
      .filter((t) => t.status === sec.status)
      .sort((a, b) => b.last.localeCompare(a.last) || b.updates - a.updates || a.title.localeCompare(b.title));
    if (!rows.length && !showOnce) continue;
    parts.push(`<section class="status-block thread-section" data-status="${escapeHtml(sec.status)}">
      <h2>${escapeHtml(sec.label)} <span class="thread-count">(${rows.length})</span></h2>
      ${rows.length ? `<div class="list">${rows.map(row).join("")}</div>` : `<p class="src">None.</p>`}
    </section>`);
  }
  box.innerHTML = parts.join("");
  const withThreads = new Set(list.map((t) => t.topic)).size;
  const updates = list.reduce((n, t) => n + t.updates, 0);
  lead.textContent = `${list.length} thread${list.length === 1 ? "" : "s"} across ${withThreads} topic${withThreads === 1 ? "" : "s"} · ${updates} dated update${updates === 1 ? "" : "s"}.`;
  shown.textContent = `Showing ${list.length} of ${all.length} threads.`;
}

function syncSelect() {
  select.value = selected;
}

async function main() {
  const params = new URLSearchParams(location.search);
  const wanted = params.get("threads") || "";
  showOnce = params.get("once") === "1";
  let index;
  try {
    const r = await fetch("/data/threads/index.json", { cache: "no-cache" });
    if (!r.ok) throw new Error(r.status);
    index = await r.json();
  } catch {
    quietEmpty("No story threads yet.");
    return;
  }
  topics = Array.isArray(index.topics) ? index.topics : [];
  if (!topics.some((t) => t.counts && t.counts.total)) {
    quietEmpty("No story threads yet.");
    return;
  }
  if (wanted && topics.some((t) => t.id === wanted)) selected = wanted;
  select.innerHTML =
    `<option value="">All topics (${index.totals?.total ?? 0})</option>` +
    topics
      .map((t) => `<option value="${escapeHtml(t.id)}">${escapeHtml(t.label)} (${t.counts?.total ?? 0})</option>`)
      .join("");
  syncSelect();
  onceBox.checked = showOnce;
  bar.hidden = false;
  if (selected) writeUrl();

  const files = await Promise.all(
    topics.map(async (t) => {
      try {
        const r = await fetch(t.file, { cache: "no-cache" });
        if (!r.ok) return [];
        const data = await r.json();
        return Array.isArray(data.threads) ? data.threads : [];
      } catch {
        return [];
      }
    })
  );
  all = files.flat();
  if (!all.length) {
    quietEmpty("No story threads yet.");
    return;
  }
  draw();

  select.addEventListener("change", () => {
    selected = select.value;
    writeUrl();
    draw();
  });
  onceBox.addEventListener("change", () => {
    showOnce = onceBox.checked;
    writeUrl();
    draw();
  });
  window.addEventListener("popstate", () => {
    const p = new URLSearchParams(location.search);
    const q = p.get("threads") || "";
    selected = topics.some((t) => t.id === q) ? q : "";
    showOnce = p.get("once") === "1";
    onceBox.checked = showOnce;
    syncSelect();
    draw();
  });
  // Keep the empty state quiet if the data cannot be loaded.
  notice.textContent = "";
}

main();
