// Today page: the newest daily day, with all digests of that day together.
import { TOPICS, topicLabel } from "./topics.js";
import { findItemInfos, catList, catBadgeClass } from "./items.js";
import { escapeHtml } from "./ui.js";
import { dateLabel } from "./export.js";
import { relatedSlot, fillRelated, loadRelated, initRelatedSwitch } from "./related.js";

const box = document.getElementById("today");
const notice = document.getElementById("notice");
const bar = document.getElementById("day-bar");

async function loadDayItems(date, topic) {
  const r = await fetch(`/data/${topic}/${date}.html`, { cache: "no-cache" });
  if (!r.ok) throw new Error(r.status);
  const html = await r.text();
  const doc = new DOMParser().parseFromString(html, "text/html");
  return findItemInfos(doc, { topic, date }).map((it, idx) => ({
    idx,
    topic,
    section: it.section,
    title: it.title,
    cat: it.cat || "",
    cats: it.cats || [],
  }));
}

function topicBlock(topic, date, items) {
  const parts = [];
  let section = null;
  for (const it of items) {
    if (it.section !== section) {
      section = it.section;
      if (section) parts.push(`<h3 class="section-label">${escapeHtml(section)}</h3>`);
    }
    parts.push(`<div class="today-row"><div class="item-head today-item">
      <a class="title" href="/digest.html?date=${date}&topic=${topic}&i=${it.idx}">${escapeHtml(it.title)}</a>
      ${catList(it)
        .map((c) => `<span class="${catBadgeClass(c)}">${escapeHtml(c)}</span>`)
        .join("")}
    </div>${relatedSlot(topic, date, it.idx, false)}</div>`);
  }
  return `<section class="today-topic" id="topic-${topic}">
    <div class="today-head">
      <h2>${escapeHtml(topicLabel(topic))}</h2>
      <a class="src" href="/digest.html?date=${date}&topic=${topic}">Open digest &rarr;</a>
    </div>
    ${parts.length ? `<div class="today-items">${parts.join("")}</div>` : `<p class="src">No items.</p>`}
  </section>`;
}

async function main() {
  let index;
  try {
    const res = await fetch("/data/index.json", { cache: "no-cache" });
    if (!res.ok) throw new Error(res.status);
    index = await res.json();
  } catch {
    notice.innerHTML = `<div class="notice">Could not load the digest index.</div>`;
    return;
  }

  const weekly = new Set(TOPICS.filter((t) => t.weekly).map((t) => t.id));
  const dates = Object.keys(index.days || {}).sort().reverse();
  const date = dates.find((d) => index.days[d].some((id) => !weekly.has(id)));
  if (!date) {
    notice.innerHTML = `<div class="notice">No digest days yet.</div>`;
    return;
  }

  document.title = `Today — ${dateLabel(date)} — Digest reader`;
  document.getElementById("lead").textContent = `The latest digest day: ${dateLabel(date)}. All topics on one page.`;
  bar.innerHTML = `
    <strong style="font-size:15px">${dateLabel(date)}</strong>
    <a class="pill" href="/days.html" style="margin-left:auto">All days</a>
    <a class="pill" href="/">Archive</a>`;

  await loadRelated();
  const topics = TOPICS.filter((t) => index.days[date].includes(t.id));
  const results = await Promise.all(
    topics.map(async (t) => {
      try {
        return { topic: t.id, items: await loadDayItems(date, t.id) };
      } catch {
        return { topic: t.id, items: null };
      }
    })
  );

  box.innerHTML = results
    .map((r) =>
      r.items
        ? topicBlock(r.topic, date, r.items)
        : `<section class="today-topic"><div class="today-head"><h2>${escapeHtml(topicLabel(r.topic))}</h2></div><p class="src">This digest file is missing.</p></section>`
    )
    .join("");
  fillRelated(box);
}

initRelatedSwitch();
main();
