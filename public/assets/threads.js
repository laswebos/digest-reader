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
const shown = document.getElementById("threads-shown");
const box = document.getElementById("sections");

let topics = [];
let all = [];
let selected = "";

function quietEmpty(text) {
  lead.textContent = "Stories tracked across days in story memory.";
  box.innerHTML = `<p class="thread-empty">${escapeHtml(text)}</p>`;
  bar.hidden = true;
}

function writeUrl() {
  const p = new URLSearchParams(location.search);
  if (selected) p.set("threads", selected);
  else p.delete("threads");
  const qs = p.toString();
  history.replaceState(null, "", qs ? `${location.pathname}?${qs}` : location.pathname);
}

function row(t) {
  const badge = BADGE[t.status] ?? "";
  const updates = `${t.updates} update${t.updates === 1 ? "" : "s"}`;
  return `<article class="item thread-row" data-thread="${escapeHtml(t.id)}">
    <div class="item-head">
      <a class="title" href="/digest.html?date=${encodeURIComponent(t.last)}&topic=${encodeURIComponent(t.topic)}">${escapeHtml(t.title)}</a>
      <span class="tag ${badge}">${escapeHtml(t.status)}</span>
    </div>
    <p class="snippet">${escapeHtml(t.summary)}</p>
    <div class="meta">
      <span class="src">${escapeHtml(topics.find((x) => x.id === t.topic)?.label || t.topic)} · Last ${escapeHtml(dateLabel(t.last))} · ${updates}</span>
    </div>
  </article>`;
}

function draw() {
  if (!selected && !all.length) {
    quietEmpty("No story threads yet.");
    return;
  }
  const list = selected ? all.filter((t) => t.topic === selected) : all;
  if (!list.length) {
    quietEmpty(selected ? "No story threads for this topic yet." : "No story threads yet.");
    return;
  }
  const parts = [];
  for (const sec of SECTIONS) {
    const rows = list
      .filter((t) => t.status === sec.status)
      .sort((a, b) => b.last.localeCompare(a.last) || b.updates - a.updates || a.title.localeCompare(b.title));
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
  const wanted = new URLSearchParams(location.search).get("threads") || "";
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
  window.addEventListener("popstate", () => {
    const q = new URLSearchParams(location.search).get("threads") || "";
    selected = topics.some((t) => t.id === q) ? q : "";
    syncSelect();
    draw();
  });
  // Keep the empty state quiet if the data cannot be loaded.
  notice.textContent = "";
}

main();
