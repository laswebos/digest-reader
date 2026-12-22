// All days feed: every digest item, grouped by date, newest day first.
import { TOPICS, topicLabel } from "./topics.js";
import { findItemInfos, itemText, catList, catBadgeClass } from "./items.js";
import { escapeHtml } from "./ui.js";
import { dateLabel } from "./export.js";
import { relatedSlot, fillRelated, loadRelated, initRelatedSwitch } from "./related.js";

const STEP = 10;

const feed = document.getElementById("feed");
const notice = document.getElementById("notice");
const more = document.getElementById("more");
// Slow way: read every digest file, used when the search index file is missing.
async function readAllItems(index) {
  const out = [];
  for (const [date, topics] of Object.entries(index.days || {})) {
    for (const topic of topics) {
      try {
        const r = await fetch(`/data/${topic}/${date}.html`, { cache: "no-cache" });
        if (!r.ok) continue;
        const doc = new DOMParser().parseFromString(await r.text(), "text/html");
        findItemInfos(doc, { topic, date }).forEach((it, idx) => {
          out.push({
            date,
            topic,
            idx,
            title: it.display,
            ...(catList(it).length ? { cat: catList(it)[0], cats: catList(it) } : {}),
            text: itemText(it.el),
          });
        });
      } catch {
        /* skip a file that will not load */
      }
    }
  }
  return out;
}

async function loadItems(index) {
  try {
    const r = await fetch("/data/search-index.json", { cache: "no-cache" });
    if (r.ok) {
      const data = await r.json();
      if (data && data.stamp === index.stamp) {
        if (Array.isArray(data.items)) return data.items;
        if (Array.isArray(data.months)) {
          const parts = await Promise.all(
            data.months.map(async (m) => {
              const res = await fetch(m.file, { cache: "no-cache" });
              if (!res.ok) throw new Error(res.status);
              const month = await res.json();
              if (!month || month.stamp !== index.stamp || !Array.isArray(month.items)) throw new Error("old search month");
              return month.items;
            })
          );
          return parts.flat();
        }
      }
    }
  } catch {
    /* fall back to reading the digest files */
  }
  return readAllItems(index);
}

function dayBlock(date, topics, items) {
  const topicOrder = new Map(TOPICS.map((t, i) => [t.id, i]));
  const sorted = [...items].sort(
    (a, b) => (topicOrder.get(a.topic) ?? 99) - (topicOrder.get(b.topic) ?? 99) || a.idx - b.idx
  );
  return `<section class="day-group">
    <div class="day-head">
      <h2>${dateLabel(date)}</h2>
      <span class="day-topics">${topics
        .map((t) => `<a class="tag" href="/digest.html?date=${date}&topic=${t}">${escapeHtml(topicLabel(t))}</a>`)
        .join("")}</span>
    </div>
    <div class="list">
      ${sorted
        .map(
          (it) => `<article class="item">
            <div class="item-head">
              <a class="title" href="/digest.html?date=${it.date}&topic=${it.topic}&i=${it.idx}">${escapeHtml(it.title)}</a>
              ${catList(it)
                .map((c) => `<span class="${catBadgeClass(c)}">${escapeHtml(c)}</span>`)
                .join("")}
            </div>
            <div class="meta"><span class="tag topic">[${escapeHtml(it.topic)}]</span><span class="src">${escapeHtml(topicLabel(it.topic))}</span></div>
            ${relatedSlot(it.topic, it.date, it.idx, true)}
          </article>`
        )
        .join("")}
    </div>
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

  const items = await loadItems(index);
  await loadRelated();
  const byDate = new Map();
  for (const it of items) {
    if (!byDate.has(it.date)) byDate.set(it.date, []);
    byDate.get(it.date).push(it);
  }
  const dates = [...new Set([...Object.keys(index.days || {}), ...byDate.keys()])].sort().reverse();
  if (!dates.length) {
    notice.innerHTML = `<div class="notice">No digest days yet.</div>`;
    return;
  }

  let shown = 0;
  const draw = () => {
    const next = dates.slice(shown, shown + STEP);
    feed.insertAdjacentHTML(
      "beforeend",
      next
        .map((date) => {
          const dayTopics = index.days[date] || [...new Set((byDate.get(date) || []).map((it) => it.topic))];
          const ordered = TOPICS.map((t) => t.id).filter((id) => dayTopics.includes(id));
          return dayBlock(date, ordered, byDate.get(date) || []);
        })
        .join("")
    );
    shown += next.length;
    more.hidden = shown >= dates.length;
    fillRelated(feed);
  };
  draw();
  if (!more.hidden) more.addEventListener("click", draw);
}

initRelatedSwitch();
main();
