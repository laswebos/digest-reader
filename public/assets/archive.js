// Archive page: one mini calendar per digest, plus a search over all digest items.
import { TOPICS, topicLabel } from "./topics.js";
import { findItemInfos, itemText, catList, catBadgeClass } from "./items.js";
import { escapeHtml } from "./ui.js";
import { dateLabel, buildMarkdown, downloadText } from "./export.js";
import { relatedSlot, fillRelated, loadRelated, initRelatedSwitch } from "./related.js";

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const DOW = ["M", "T", "W", "T", "F", "S", "S"];
const CAP = 80;

function daysInMonth(y, m) {
  return new Date(Date.UTC(y, m, 0)).getUTCDate();
}
function firstWeekday(y, m) {
  const d = new Date(Date.UTC(y, m - 1, 1)).getUTCDay();
  return (d + 6) % 7; // Monday first
}

function monthCalendar(topic, y, m, dateSet) {
  const cell = [];
  for (let i = 0; i < firstWeekday(y, m); i++) cell.push('<span class="day"></span>');
  for (let d = 1; d <= daysInMonth(y, m); d++) {
    const iso = `${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
    cell.push(
      dateSet.has(iso)
        ? `<a class="day" href="/digest.html?date=${iso}&topic=${topic}" title="${iso}">${d}</a>`
        : `<span class="day">${d}</span>`
    );
  }
  return `<div class="cal-month">
    <div class="cal-head"><span>${MONTHS[m - 1]} ${y}</span></div>
    <div class="cal-grid">${DOW.map((d) => `<span class="dow">${d}</span>`).join("")}${cell.join("")}</div>
  </div>`;
}

// One calendar per month that has files, newest month first. Weekly digests can span months.
function miniCalendar(topic, dateSet) {
  const dates = [...dateSet].sort();
  const months = [...new Set(dates.map((d) => d.slice(0, 7)))].reverse();
  return `<section class="calendar">
    <h3>${topicLabel(topic)} <span class="cal-count">${dateSet.size} day${dateSet.size === 1 ? "" : "s"}</span></h3>
    ${months.map((ym) => monthCalendar(topic, Number(ym.slice(0, 4)), Number(ym.slice(5, 7)), dateSet)).join("")}
  </section>`;
}

// Recent daily days at the top of the Archive, with up to three headlines each.
function renderRecentDays(index, items) {
  const box = document.getElementById("recent-days");
  const weekly = new Set(TOPICS.filter((t) => t.weekly).map((t) => t.id));
  const dates = Object.keys(index.days || {})
    .sort()
    .reverse()
    .filter((d) => index.days[d].some((id) => !weekly.has(id)))
    .slice(0, 5);
  if (!dates.length) return;
  const cards = dates
    .map((date) => {
      const topics = TOPICS.filter((t) => !t.weekly && index.days[date].includes(t.id));
      const heads = [];
      for (const t of topics) {
        if (heads.length >= 3) break;
        const first = items.find((it) => it.date === date && it.topic === t.id);
        if (first) heads.push(first);
      }
      return `<article class="day-card">
        <h3><a href="/digest.html?date=${date}&topic=${topics[0].id}">${dateLabel(date)}</a></h3>
        <div class="day-topics">${topics
          .map((t) => `<a class="tag" href="/digest.html?date=${date}&topic=${t.id}">${escapeHtml(t.label)}</a>`)
          .join("")}</div>
        <ul class="day-heads">${heads
          .map(
            (it) => `<li><a href="/digest.html?date=${date}&topic=${it.topic}&i=${it.idx}">${escapeHtml(it.title)}</a>${catList(it)
              .map((c) => ` <span class="${catBadgeClass(c)}">${escapeHtml(c)}</span>`)
              .join("")}</li>`
          )
          .join("")}</ul>
      </article>`;
    })
    .join("");
  box.innerHTML = `<h2>Recent days</h2><div class="recent-grid">${cards}</div>`;
  box.hidden = false;
}

function withHay(it) {
  // Every label counts as a search word: "dev tools", "game changer", "ending soon".
  const hay = `${it.title} ${catList(it).join(" ")} ${it.section || ""} ${(it.domains || []).join(" ")} ${it.text} ${topicLabel(it.topic)} ${it.topic} ${it.date}`;
  return { ...it, hay: hay.toLowerCase() };
}

// Domains of the links in an item, for the source filter.
function domainsOf(text) {
  const out = new Set();
  for (const m of String(text || "").matchAll(/\]\((https?:\/\/[^)\s]+)\)/g)) {
    try {
      out.add(new URL(m[1]).hostname.replace(/^www\./, ""));
    } catch {
      /* skip a bad link */
    }
  }
  return [...out];
}

// Slow way: read every digest file and list its news items. Used when the search index file is missing.
async function buildSearchIndex(index) {
  const jobs = [];
  for (const [date, topics] of Object.entries(index.days || {})) {
    for (const topic of topics) jobs.push({ date, topic });
  }
  const out = [];
  for (let i = 0; i < jobs.length; i += 6) {
    const batch = jobs.slice(i, i + 6);
    const docs = await Promise.all(
      batch.map(async ({ date, topic }) => {
        try {
          const r = await fetch(`/data/${topic}/${date}.html`);
          if (!r.ok) return null;
          const html = await r.text();
          return { date, topic, doc: new DOMParser().parseFromString(html, "text/html") };
        } catch {
          return null;
        }
      })
    );
    for (const d of docs) {
      if (!d || !d.doc.body) continue;
      findItemInfos(d.doc, { topic: d.topic, date: d.date }).forEach((it, idx) => {
        const body = itemText(it.el);
        const domains = domainsOf(body);
        out.push(
          withHay({
            date: d.date,
            topic: d.topic,
            idx,
            title: it.display,
            ...(catList(it).length ? { cat: catList(it)[0], cats: catList(it) } : {}),
            ...(it.section ? { section: it.section } : {}),
            ...(domains.length ? { domains } : {}),
            text: body,
          })
        );
      });
    }
  }
  return out;
}

// Fast way: /data/search-index.json lists the month files in /data/search/YYYY-MM.json.
async function fetchMonth(file, stamp) {
  const r = await fetch(file, { cache: "no-cache" });
  if (!r.ok) throw new Error(r.status);
  const data = await r.json();
  if (!data || data.stamp !== stamp || !Array.isArray(data.items)) throw new Error("old search month");
  return data.items;
}

async function loadSearchItems(index) {
  try {
    const r = await fetch("/data/search-index.json", { cache: "no-cache" });
    if (r.ok) {
      const data = await r.json();
      if (data && data.stamp === index.stamp) {
        if (Array.isArray(data.items)) return data.items.map(withHay);
        if (Array.isArray(data.months)) {
          const parts = await Promise.all(data.months.map((m) => fetchMonth(m.file, index.stamp)));
          return parts.flat().map(withHay);
        }
      }
    }
  } catch {
    /* fall back to reading the digest files */
  }
  return buildSearchIndex(index);
}

function plain(text) {
  return text.replace(/\[([^\]]+)\]\((https?:[^)]+)\)/g, "$1");
}

function snippet(text, words) {
  const s = plain(text);
  const lower = s.toLowerCase();
  let pos = -1;
  for (const w of words) {
    const p = lower.indexOf(w);
    if (p >= 0 && (pos < 0 || p < pos)) pos = p;
  }
  if (pos < 0) pos = 0;
  const start = Math.max(0, pos - 60);
  const end = Math.min(s.length, pos + 140);
  return (start > 0 ? "…" : "") + s.slice(start, end) + (end < s.length ? "…" : "");
}

async function main() {
  const box = document.getElementById("calendars");
  const notice = document.getElementById("notice");
  const searchInput = document.getElementById("search");
  const searchTopic = document.getElementById("search-topic");
  const searchFrom = document.getElementById("search-from");
  const searchTo = document.getElementById("search-to");
  const exportBtn = document.getElementById("export-btn");
  const results = document.getElementById("search-results");
  const status = document.getElementById("search-status");
  const latestLink = document.getElementById("latest-daily");
  const catSel = document.getElementById("search-cat");
  const sectionSel = document.getElementById("search-section");
  const srcSel = document.getElementById("search-src");
  const groupBox = document.getElementById("search-group");
  searchTopic.innerHTML =
    `<option value="">All topics</option>` +
    TOPICS.map((t) => `<option value="${t.id}">${escapeHtml(t.label)}</option>`).join("");

  function setExportButton(n) {
    exportBtn.disabled = n === 0;
    exportBtn.textContent = n === 0 ? "Export to Markdown" : n === 1 ? "Export 1 match to Markdown" : `Export ${n} matches to Markdown`;
  }

  let index;
  try {
    const res = await fetch("/data/index.json", { cache: "no-cache" });
    if (!res.ok) throw new Error(res.status);
    index = await res.json();
  } catch (e) {
    notice.innerHTML = `<div class="notice">Could not load the digest index. Drop the daily HTML files into <code>public/data/&lt;topic&gt;/&lt;date&gt;.html</code> and rebuild.</div>`;
    return;
  }

  const perTopic = new Map();
  for (const [date, topics] of Object.entries(index.days || {})) {
    for (const t of topics) {
      if (!perTopic.has(t)) perTopic.set(t, new Set());
      perTopic.get(t).add(date);
    }
  }

  const allDates = Object.keys(index.days || {}).sort();
  const weeklyIds = new Set(TOPICS.filter((t) => t.weekly).map((t) => t.id));
  const latestDaily = [...allDates].reverse().find((d) => index.days[d].some((id) => !weeklyIds.has(id)));
  const weeklyParts = TOPICS.filter((t) => t.weekly && perTopic.has(t.id)).map(
    (t) => `${t.label} ${[...perTopic.get(t.id)].sort().pop()}`
  );
  let leadText = allDates.length ? `One calendar per digest. Click a day to read it here. Latest daily day: ${latestDaily || "none"}.` : "No digest days yet.";
  if (weeklyParts.length) leadText += ` Latest weekly: ${weeklyParts.join("; ")}.`;
  document.getElementById("lead").textContent = leadText;

  if (latestDaily) {
    const firstTopic = index.days[latestDaily].find((id) => !weeklyIds.has(id));
    if (firstTopic) {
      latestLink.href = `/digest.html?date=${latestDaily}&topic=${firstTopic}`;
      latestLink.textContent = `Read latest daily digest — ${dateLabel(latestDaily)}`;
      latestLink.hidden = false;
    }
  }

  box.innerHTML = TOPICS.filter((t) => perTopic.has(t.id))
    .map((t) => miniCalendar(t.id, perTopic.get(t.id)))
    .join("");

  const missing = TOPICS.filter((t) => !perTopic.has(t.id));
  if (missing.length) {
    notice.innerHTML = `<div class="notice">No files yet for: ${missing.map((t) => t.label).join(", ")}.</div>`;
  }

  // Category, Section and Source lists follow the chosen topic: only values that occur in that
  // digest are shown. With no topic, every digest is used.
  let allItems = [];
  const poolFor = (topic) => (topic ? allItems.filter((it) => it.topic === topic) : allItems);
  const fillFilters = (list) => {
    const all = list || allItems;
    const cats = [...new Set(all.flatMap((it) => catList(it)))].sort();
    const sections = [...new Set(all.map((it) => it.section).filter(Boolean))].sort();
    const domains = [...new Set(all.flatMap((it) => it.domains || []))].sort();
    const keep = (sel, values) => {
      const cur = sel.value;
      sel.innerHTML = sel.dataset.blank + values.map((v) => `<option value="${escapeHtml(v)}">${escapeHtml(v)}</option>`).join("");
      if (values.includes(cur)) sel.value = cur;
    };
    keep(catSel, cats);
    keep(sectionSel, sections);
    keep(srcSel, domains);
  };

  // The search word and filters are kept in the link: /?q=word&topic=ai&cat=Paper&section=...&src=...&from=...&to=...&group=0
  const params = new URLSearchParams(location.search);
  searchInput.value = params.get("q") || "";
  const t0 = params.get("topic") || "";
  searchTopic.value = TOPICS.some((t) => t.id === t0) ? t0 : "";
  searchFrom.value = params.get("from") || "";
  searchTo.value = params.get("to") || "";
  groupBox.checked = params.get("group") !== "0";
  const c0 = params.get("cat") || "";
  const s0 = params.get("section") || "";
  const d0 = params.get("src") || "";
  const hasFilters = Boolean(
    searchInput.value.trim() || searchTopic.value || searchFrom.value || searchTo.value || c0 || s0 || d0
  );
  let initialDone = false;
  // Filter lists come from the items, so the link values go in after they are built.
  const applyInitial = () => {
    if (initialDone) return;
    initialDone = true;
    catSel.value = c0;
    sectionSel.value = s0;
    srcSel.value = d0;
    if (hasFilters) runSearch();
  };

  let searchItems = loadSearchItems(index);
  searchItems
    .then((all) => {
      if (!allItems.length) allItems = all;
      renderRecentDays(index, all);
      fillFilters(poolFor(searchTopic.value));
      applyInitial();
    })
    .catch(() => {});
  let seq = 0;
  let current = { hits: [], q: "", topic: "", from: "", to: "", cat: "", section: "", src: "" };
  let timer = null;

  const writeUrl = () => {
    const p = new URLSearchParams();
    const q = searchInput.value.trim();
    if (q) p.set("q", q);
    if (searchTopic.value) p.set("topic", searchTopic.value);
    if (searchFrom.value) p.set("from", searchFrom.value);
    if (searchTo.value) p.set("to", searchTo.value);
    if (catSel.value) p.set("cat", catSel.value);
    if (sectionSel.value) p.set("section", sectionSel.value);
    if (srcSel.value) p.set("src", srcSel.value);
    if (!groupBox.checked) p.set("group", "0");
    const s = p.toString();
    history.replaceState(null, "", s ? `?${s}` : location.pathname);
  };

  const resultCard = (it, words) => `<article class="item">
    <div class="item-head">
      <a class="title" href="/digest.html?date=${it.date}&topic=${it.topic}&i=${it.idx}">${escapeHtml(it.title)}</a>
      ${catList(it)
        .map((c) => `<span class="${catBadgeClass(c)}">${escapeHtml(c)}</span>`)
        .join("")}
    </div>
    <div class="meta"><span class="tag topic">[${escapeHtml(it.topic)}]</span><span class="src">${escapeHtml(topicLabel(it.topic))} · ${dateLabel(it.date)}${(it.domains || []).length ? ` · ${escapeHtml(it.domains[0])}` : ""}</span></div>
    <p class="snippet">${escapeHtml(snippet(it.text, words))}</p>
    ${relatedSlot(it.topic, it.date, it.idx, true)}
  </article>`;

  const runSearch = async () => {
    const qRaw = searchInput.value.trim();
    const q = qRaw.toLowerCase();
    const topic = searchTopic.value;
    const from = searchFrom.value;
    const to = searchTo.value;
    const cat = catSel.value;
    const section = sectionSel.value;
    const src = srcSel.value;
    const my = ++seq;
    writeUrl();
    if (!q && !topic && !from && !to && !cat && !section && !src) {
      current = { hits: [], q: "", topic: "", from: "", to: "", cat: "", section: "", src: "" };
      box.hidden = false;
      results.hidden = true;
      results.innerHTML = "";
      status.hidden = true;
      setExportButton(0);
      return;
    }
    box.hidden = true;
    results.hidden = false;
    status.hidden = false;
    status.textContent = "Searching all digests…";
    if (!searchItems) searchItems = loadSearchItems(index);
    const all = await searchItems;
    if (my !== seq) return;
    if (!allItems.length) allItems = all;
    if (!catSel.options.length) fillFilters(poolFor(topic));
    const words = q.split(/\s+/).filter(Boolean);
    const hits = all
      .filter((it) => (!topic || it.topic === topic) && (!from || it.date >= from) && (!to || it.date <= to))
      .filter((it) => (!cat || catList(it).includes(cat)) && (!section || it.section === section))
      .filter((it) => (!src || (it.domains || []).includes(src)))
      .filter((it) => words.every((w) => it.hay.includes(w)))
      .sort((a, b) => b.date.localeCompare(a.date) || a.idx - b.idx || a.topic.localeCompare(b.topic));
    current = { hits, q: qRaw, topic, from, to, cat, section, src };
    setExportButton(hits.length);
    const shown = hits.slice(0, CAP);
    status.textContent = hits.length
      ? `${hits.length} item${hits.length === 1 ? "" : "s"} found${hits.length > CAP ? `. First ${CAP} shown.` : "."}`
      : "No item matches this search.";
    if (groupBox.checked) {
      const byDate = new Map();
      for (const it of shown) {
        if (!byDate.has(it.date)) byDate.set(it.date, []);
        byDate.get(it.date).push(it);
      }
      results.innerHTML = [...byDate]
        .map(
          ([date, list]) =>
            `<section class="result-group"><h2 class="result-date">${dateLabel(date)} <span class="src">${list.length} item${list.length === 1 ? "" : "s"}</span></h2><div class="list">${list
              .map((it) => resultCard(it, words))
              .join("")}</div></section>`
        )
        .join("");
    } else {
      results.innerHTML = shown.map((it) => resultCard(it, words)).join("");
    }
    fillRelated(results);
  };

  searchInput.addEventListener("input", () => {
    clearTimeout(timer);
    timer = setTimeout(runSearch, 180);
  });
  // A new topic changes the three lists, so they are rebuilt before the search runs.
  searchTopic.addEventListener("change", () => {
    if (allItems.length) fillFilters(poolFor(searchTopic.value));
  });
  for (const el of [searchTopic, searchFrom, searchTo, catSel, sectionSel, srcSel, groupBox]) {
    el.addEventListener("change", () => {
      clearTimeout(timer);
      runSearch();
    });
  }

  exportBtn.addEventListener("click", async () => {
    const { hits, q, topic, from, to, cat, section, src } = current;
    if (!hits.length) return;
    exportBtn.disabled = true;
    exportBtn.textContent = "Preparing export…";
    try {
      const p = new URLSearchParams();
      if (q) p.set("q", q);
      if (topic) p.set("topic", topic);
      if (from) p.set("from", from);
      if (to) p.set("to", to);
      if (cat) p.set("cat", cat);
      if (section) p.set("section", section);
      if (src) p.set("src", src);
      const filters = [];
      if (q) filters.push(`search: "${q}"`);
      if (topic) filters.push(`topic: ${topicLabel(topic)} (${topic})`);
      if (cat) filters.push(`category: ${cat}`);
      if (section) filters.push(`section: ${section}`);
      if (src) filters.push(`source: ${src}`);
      if (from) filters.push(`from: ${from}`);
      if (to) filters.push(`to: ${to}`);
      const md = await buildMarkdown({
        origin: location.origin,
        pagePath: "/" + (p.toString() ? `?${p}` : ""),
        title: "Digest search results",
        filters,
        rows: hits,
        bodyFor: (it) => it.text,
      });
      downloadText(`digest-search-${new Date().toISOString().slice(0, 10)}.md`, md);
      status.textContent = `Exported ${hits.length} item${hits.length === 1 ? "" : "s"} to a Markdown file. Attach that file in Freebuff.`;
    } catch {
      status.textContent = "Export failed. Try again.";
    } finally {
      setExportButton(current.hits.length);
    }
  });

  // A link with no category, section or source filter needs no item list before it runs.
  if (!c0 && !s0 && !d0) applyInitial();
  loadRelated();
}
initRelatedSwitch();
main();
