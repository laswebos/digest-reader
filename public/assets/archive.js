// Archive page: one mini calendar per digest, plus a search over all digest items.
import { TOPICS, topicLabel, isPeriodic } from "./topics.js";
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

// Calendar date of one issue. Monthly issues are dated on the 1st of the next month, but they sit
// on the period they review: on the 1st of the covered month. A yearly issue is dated on
// 1 January and stays on that January page only.
function issueDate(topic, iso) {
  const def = TOPICS.find((t) => t.id === topic) || {};
  const [y, m, d] = String(iso).split("-").map(Number);
  if (def.monthly) {
    let ny = y;
    let nm = m - 1;
    if (nm < 1) {
      nm = 12;
      ny -= 1;
    }
    return `${ny}-${String(nm).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
  }
  return iso;
}

// One month grid for one topic. The month name sits in the picker above, so the grid starts at the week row.
// shown maps a calendar day to the real issue date (they differ for monthly and yearly issues).
function monthCalendar(topic, y, m, shown) {
  const cell = [];
  for (let i = 0; i < firstWeekday(y, m); i++) cell.push('<span class="day"></span>');
  for (let d = 1; d <= daysInMonth(y, m); d++) {
    const iso = `${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
    const actual = shown.get(iso);
    cell.push(
      actual
        ? `<a class="day" href="/digest.html?date=${actual}&topic=${topic}" title="${actual}">${d}</a>`
        : `<span class="day">${d}</span>`
    );
  }
  return `<div class="cal-month">
    <div class="cal-grid">${DOW.map((d) => `<span class="dow">${d}</span>`).join("")}${cell.join("")}</div>
  </div>`;
}

// One calendar for one month. A topic with no issue in that month gets a quiet card.
function miniCalendar(topic, dateSet, ym) {
  const shown = new Map();
  for (const d of dateSet || []) {
    const key = issueDate(topic, d);
    if (key.slice(0, 7) === ym) shown.set(key, d);
  }
  const count = shown.size;
  const def = TOPICS.find((t) => t.id === topic) || {};
  const unit = def.monthly || def.yearly ? (count === 1 ? "issue" : "issues") : count === 1 ? "day" : "days";
  return `<section class="calendar${count ? "" : " is-quiet"}">
    <h3>${topicLabel(topic)} <span class="cal-count">${count} ${unit}</span></h3>
    ${
      count
        ? monthCalendar(topic, Number(ym.slice(0, 4)), Number(ym.slice(5, 7)), shown)
        : `<p class="cal-empty">No issue this month.</p>`
    }
  </section>`;
}

// Recent daily days at the top of the Archive, with up to three headlines each.
function renderRecentDays(index, items) {
  const box = document.getElementById("recent-days");
  const dates = Object.keys(index.days || {})
    .sort()
    .reverse()
    .filter((d) => index.days[d].some((id) => !isPeriodic(TOPICS.find((t) => t.id === id))))
    .slice(0, 5);
  if (!dates.length) return;
  const cards = dates
    .map((date) => {
      const topics = TOPICS.filter((t) => !isPeriodic(t) && index.days[date].includes(t.id));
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
  const periodicIds = new Set(TOPICS.filter(isPeriodic).map((t) => t.id));
  const latestDaily = [...allDates].reverse().find((d) => index.days[d].some((id) => !periodicIds.has(id)));
  const weeklyParts = TOPICS.filter((t) => t.weekly && perTopic.has(t.id)).map(
    (t) => `${t.label} ${[...perTopic.get(t.id)].sort().pop()}`
  );
  const reviewParts = TOPICS.filter((t) => (t.monthly || t.yearly) && perTopic.has(t.id)).map((t) => {
    const last = [...perTopic.get(t.id)].sort().pop();
    const shown = issueDate(t.id, last);
    if (t.monthly) return `${t.label} ${MONTHS[Number(shown.slice(5, 7)) - 1]} ${shown.slice(0, 4)}`;
    return `${t.label} ${String(Number(last.slice(0, 4)) - 1)}`;
  });
  let leadText = allDates.length ? `One calendar per digest. Click a day to read it here. Latest daily day: ${latestDaily || "none"}.` : "No digest days yet.";
  if (weeklyParts.length) leadText += ` Latest weekly: ${weeklyParts.join("; ")}.`;
  if (reviewParts.length) leadText += ` Latest review: ${reviewParts.join("; ")}.`;
  document.getElementById("lead").textContent = leadText;

  if (latestDaily) {
    const firstTopic = index.days[latestDaily].find((id) => !periodicIds.has(id));
    if (firstTopic) {
      latestLink.href = `/digest.html?date=${latestDaily}&topic=${firstTopic}`;
      latestLink.textContent = `Read latest daily digest — ${dateLabel(latestDaily)}`;
      latestLink.hidden = false;
    }
  }

  // Calendar month picker: one month at a time, with the newest month that has issues as the default.
  const calBar = document.getElementById("cal-bar");
  const monthSel = document.getElementById("cal-month");
  const prevBtn = document.getElementById("cal-prev");
  const nextBtn = document.getElementById("cal-next");
  const monthHint = document.getElementById("cal-hint");
  const monthLabel = (ym) => `${MONTHS[Number(ym.slice(5, 7)) - 1]} ${ym.slice(0, 4)}`;
  const shownMonths = new Set();
  for (const [date, topics] of Object.entries(index.days || {})) {
    for (const id of topics) shownMonths.add(issueDate(id, date).slice(0, 7));
  }
  const months = [...shownMonths].sort();
  const haveMonth = new Set(months);
  const newestMonth = months[months.length - 1] || "";
  let month = newestMonth;

  // Every month from the oldest to the newest is in the list. A gap month stays visible and disabled,
  // so the list grows by itself when older months arrive.
  if (months.length) {
    const range = [];
    let y = Number(months[0].slice(0, 4));
    let m = Number(months[0].slice(5, 7));
    const endY = Number(newestMonth.slice(0, 4));
    const endM = Number(newestMonth.slice(5, 7));
    while (y < endY || (y === endY && m <= endM)) {
      range.push(`${y}-${String(m).padStart(2, "0")}`);
      m += 1;
      if (m > 12) {
        m = 1;
        y += 1;
      }
    }
    monthSel.innerHTML = [...new Set(range.map((ym) => ym.slice(0, 4)))]
      .map(
        (year) => `<optgroup label="${year}">${range
          .filter((ym) => ym.slice(0, 4) === year)
          .map((ym) =>
            haveMonth.has(ym)
              ? `<option value="${ym}">${monthLabel(ym)}</option>`
              : `<option value="${ym}" disabled>${monthLabel(ym)} — no issues</option>`
          )
          .join("")}</optgroup>`
      )
      .join("");
  }

  function renderMonth(ym) {
    month = haveMonth.has(ym) ? ym : newestMonth;
    if (!month) return;
    monthSel.value = month;
    const prev = months.filter((x) => x < month).pop();
    const next = months.find((x) => x > month);
    prevBtn.disabled = !prev;
    nextBtn.disabled = !next;
    prevBtn.dataset.month = prev || "";
    nextBtn.dataset.month = next || "";
    // Year in review belongs to January only, so it is left off every other month.
    const known = TOPICS.filter((t) => !t.yearly || month.endsWith("-01"));
    const live = known.filter((t) => [...(perTopic.get(t.id) || [])].some((d) => issueDate(t.id, d).slice(0, 7) === month));
    const quiet = known.filter((t) => !live.includes(t));
    box.innerHTML =
      live.map((t) => miniCalendar(t.id, perTopic.get(t.id) || new Set(), month)).join("") +
      quiet.map((t) => miniCalendar(t.id, perTopic.get(t.id) || new Set(), month)).join("");
    monthHint.textContent = `${monthLabel(month)}: ${live.length} of ${known.length} topics have an issue.${
      quiet.length ? ` No issue this month: ${quiet.map((t) => t.label).join(", ")}.` : ""
    }`;
    calBar.hidden = false;
  }

  // A link to a month with no files falls back to the newest month, and the link drops the stale value.
  const wantMonth = new URLSearchParams(location.search).get("month") || "";
  renderMonth(wantMonth || newestMonth);
  if (wantMonth && wantMonth !== month) {
    const p = new URLSearchParams(location.search);
    p.delete("month");
    const s = p.toString();
    history.replaceState(null, "", s ? `?${s}` : location.pathname);
  }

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

  const writeUrl = (push = false) => {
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
    if (month && month !== newestMonth) p.set("month", month);
    const s = p.toString();
    const url = s ? `?${s}` : location.pathname;
    if (push) history.pushState(null, "", url);
    else history.replaceState(null, "", url);
  };

  // The chosen month goes in the link, so a month can be shared and Back/Forward steps through months.
  const stepMonth = (ym, push = false) => {
    if (!ym || ym === month) return;
    renderMonth(ym);
    writeUrl(push);
  };
  monthSel.addEventListener("change", () => stepMonth(monthSel.value, true));
  prevBtn.addEventListener("click", () => stepMonth(prevBtn.dataset.month, true));
  nextBtn.addEventListener("click", () => stepMonth(nextBtn.dataset.month, true));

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

  // Back/Forward goes back to the month and the filters of that link.
  window.addEventListener("popstate", () => {
    const p = new URLSearchParams(location.search);
    renderMonth(p.get("month") || newestMonth);
    searchInput.value = p.get("q") || "";
    const t = p.get("topic") || "";
    searchTopic.value = TOPICS.some((x) => x.id === t) ? t : "";
    searchFrom.value = p.get("from") || "";
    searchTo.value = p.get("to") || "";
    groupBox.checked = p.get("group") !== "0";
    if (allItems.length) fillFilters(poolFor(searchTopic.value));
    catSel.value = p.get("cat") || "";
    sectionSel.value = p.get("section") || "";
    srcSel.value = p.get("src") || "";
    runSearch();
  });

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
