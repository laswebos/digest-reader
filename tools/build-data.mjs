// Copy raw/<topic>/<date>.html into public/data, write public/data/index.json
// and the search index: public/data/search-index.json (a small list of months)
// plus one file per month in public/data/search/YYYY-MM.json for the Archive search.
// It also writes one Markdown and one JSON file per digest, the Atom feed /feed.xml,
// the related-story map public/data/related.json and the site stats public/data/stats.json.
import { readFileSync, writeFileSync, mkdirSync, readdirSync, copyFileSync, unlinkSync, existsSync } from "node:fs";
import { join } from "node:path";
import { TOPICS, TOPIC_DEFS } from "./topics.mjs";
import { extractItems } from "./extract.mjs";
import { buildThreads } from "./build-threads.mjs";

const SITE = "https://digest-reader.freebuff.site";
const stamp = new Date().toISOString();
const days = {};
const titles = {};
const searchItems = [];
const digestInfo = [];

const MO = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
function dateLabel(iso) {
  if (!iso) return "";
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${MO[m - 1]} ${y}`;
}
const xml = (s) =>
  String(s || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
const plain = (md) =>
  String(md || "")
    .replace(/\[([^\]]+)\]\((https?:[^)]+)\)/g, "$1")
    .replace(/[*_`#>]+/g, "")
    .replace(/\s+/g, " ")
    .trim();

// Domains of the links inside one item, for the "source" filter.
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

// Absolute links inside one item, for the related-story match.
function urlsOf(text) {
  return [...String(text || "").matchAll(/\]\((https?:\/\/[^)\s]+)\)/g)].map((m) => m[1].replace(/[.,;)]+$/, ""));
}

const linkReport = () => {
  const p = "link-report.txt";
  if (!existsSync(p)) return null;
  const raw = readFileSync(p, "utf8");
  const out = { checked: 0, files: 0, ok: 0, broken: [], blocked: [] };
  const line = (raw.match(/^Checked: (\d+) links? in (\d+) files?/m) || []);
  out.checked = Number(line[1] || 0);
  out.files = Number(line[2] || 0);
  const okLine = raw.match(/^OK: (\d+), broken: (\d+), blocked for bots: (\d+)/m);
  if (okLine) out.ok = Number(okLine[1]);
  let list = null;
  for (const l of raw.split(/\r?\n/)) {
    if (/^BROKEN:/.test(l)) list = out.broken;
    else if (/^BLOCKED/.test(l)) list = out.blocked;
    const m = l.match(/^- ([^:]+): (\S+)$/);
    if (m && list) list.push({ status: m[1], url: m[2], where: "" });
    else if (/^ {2}\S/.test(l) && list && list.length) {
      const last = list[list.length - 1];
      last.where = last.where ? `${last.where}; ${l.trim()}` : l.trim();
    }
  }
  out.brokenCount = out.broken.length;
  out.blockedCount = out.blocked.length;
  return out;
};

for (const topic of TOPICS) {
  let files = [];
  try {
    files = readdirSync(join("raw", topic)).filter((f) => f.endsWith(".html")).sort();
  } catch {
    continue;
  }
  mkdirSync(join("public/data", topic), { recursive: true });
  mkdirSync(join("public/data/md", topic), { recursive: true });
  mkdirSync(join("public/data/json", topic), { recursive: true });
  for (const f of files) {
    const src = join("raw", topic, f);
    const html = readFileSync(src, "utf8");
    const date = f.replace(/\.html$/, "");
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) continue;
    copyFileSync(src, join("public/data", topic, f));
    (days[date] ||= []).push(topic);
    const t = (html.match(/<title>([^<]*)<\/title>/i) || [])[1];
    titles[`${topic}/${date}`] = (t || "").trim();
    const h1 = (html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i) || [])[1];
    const heading = plain((h1 || "").replace(/<[^>]+>/g, " ")) || titles[`${topic}/${date}`] || topic;

    const items = extractItems(html, { topic, date });
    items.forEach((it, idx) => {
      const domains = domainsOf(it.text);
      const cats = Array.isArray(it.cats) && it.cats.length ? it.cats : it.cat ? [it.cat] : [];
      searchItems.push({
        date,
        topic,
        idx,
        title: it.title,
        ...(cats.length ? { cat: cats[0], cats } : {}),
        ...(it.section ? { section: it.section } : {}),
        ...(domains.length ? { domains } : {}),
        text: it.text,
      });
    });

    // One Markdown file and one JSON file per digest, with the same titles as the site.
    const md = [
      `# ${heading}`,
      "",
      `Topic: ${topic}`,
      `Date: ${date}`,
      `Digest page: ${SITE}/digest.html?date=${date}&topic=${topic}`,
      `Source file: /data/${topic}/${date}.html`,
      `Items: ${items.length}`,
      "",
    ];
    let lastSection = null;
    items.forEach((it, idx) => {
      const sec = it.section || "";
      if (sec !== lastSection) {
        lastSection = sec;
        if (sec) md.push("", `## ${sec}`, "");
      }
      const cats = Array.isArray(it.cats) && it.cats.length ? it.cats : it.cat ? [it.cat] : [];
      md.push(
        `### ${idx + 1}. ${it.title.replace(/^\d+[.)]\s+/, "")}${cats.length ? " `" + cats.join(", ") + "`" : ""}`,
        ""
      );
      if (it.section) md.push(`- Section: ${it.section}`);
      if (cats.length) md.push(`- Category: ${cats.join(", ")}`);
      md.push("", it.text || "No text.", "");
    });
    writeFileSync(join("public/data/md", topic, `${date}.md`), md.join("\n").trim() + "\n");
    writeFileSync(
      join("public/data/json", topic, `${date}.json`),
      JSON.stringify(
        {
          topic,
          date,
          title: heading,
          page: `${SITE}/digest.html?date=${date}&topic=${topic}`,
          source: `/data/${topic}/${date}.html`,
          items: items.map((it, idx) => ({
            idx,
            title: it.title,
            section: it.section,
            cat: it.cat || "",
            cats: Array.isArray(it.cats) && it.cats.length ? it.cats : it.cat ? [it.cat] : [],
            text: it.text,
          })),
        },
        null,
        1
      )
    );
    digestInfo.push({ topic, date, title: heading, count: items.length });
  }
}

const index = { stamp, generated: stamp.slice(0, 10), topics: TOPICS, days, titles };
writeFileSync("public/data/index.json", JSON.stringify(index, null, 1));

const byMonth = new Map();
for (const it of searchItems) {
  const month = it.date.slice(0, 7);
  if (!byMonth.has(month)) byMonth.set(month, []);
  byMonth.get(month).push(it);
}
const searchDir = "public/data/search";
mkdirSync(searchDir, { recursive: true });
const months = [];
for (const month of [...byMonth.keys()].sort()) {
  const items = byMonth.get(month);
  const file = `search/${month}.json`;
  writeFileSync(join("public/data", file), JSON.stringify({ stamp, month, count: items.length, items }));
  months.push({ month, count: items.length, file: `/data/${file}` });
}
for (const f of readdirSync(searchDir)) {
  if (f.endsWith(".json") && !byMonth.has(f.replace(/\.json$/, ""))) unlinkSync(join(searchDir, f));
}
writeFileSync("public/data/search-index.json", JSON.stringify({ stamp, count: searchItems.length, months }, null, 1));

// Remove Markdown and JSON files of digests that are gone.
for (const kind of ["md", "json"]) {
  const dir = join("public/data", kind);
  for (const topic of readdirSync(dir)) {
    const tdir = join(dir, topic);
    let files = [];
    try {
      files = readdirSync(tdir);
    } catch {
      continue;
    }
    for (const f of files) {
      const date = f.replace(/\.(md|json)$/, "");
      if (!(days[date] || []).includes(topic)) unlinkSync(join(tdir, f));
    }
  }
}

// Related stories between topics and days: the same source link, or enough shared words and word
// pairs in the title. Rare words count more than common ones, so a story needs a real subject in
// common. This is word matching only, with no model and no outside data.
const STOP = new Set(
  "the and for with from that this its after over into new more than will have has are was were how why what when who now not but you your our their they his her one two three just also only very much many most some all about says said can could would should may might first next last week day top best big small per off out against amid via set gets get make makes made adds added release released today report reports news stories trending github reddit talk update updates version build builds".split(
    /\s+/
  )
);
// Title words in order, without the section prefix, the pairs of words next to each other, and
// the names (words with a capital letter after the first one).
function titleWords(title) {
  const raw = String(title || "").replace(/\b[A-Za-z]+ > /g, "");
  const names = new Set();
  const tokens = raw.split(/\s+/);
  for (let i = 1; i < tokens.length; i++) {
    const t = tokens[i].replace(/[^A-Za-z0-9-]/g, "");
    if (/^[A-Z][a-z0-9]/.test(t)) names.add(t.toLowerCase());
  }
  const t = raw.toLowerCase().replace(/[^a-z0-9\s-]/g, " ");
  const list = [];
  for (const w of t.split(/[\s-]+/)) {
    if (w.length >= 4 && !STOP.has(w) && !/^\d+$/.test(w) && !list.includes(w)) list.push(w);
  }
  const pairs = new Set();
  for (let i = 0; i + 1 < list.length; i++) pairs.add(`${list[i]} ${list[i + 1]}`);
  return { list, pairs, names };
}
const prepared = searchItems.map((it) => {
  const { list, pairs, names } = titleWords(it.title);
  return { it, words: list, pairs, names, urls: new Set(urlsOf(it.text)) };
});
// How many titles use each word, word pair or name. A common one says little about the story.
const wordCount = new Map();
const pairCount = new Map();
const nameCount = new Map();
for (const p of prepared) {
  for (const w of p.words) wordCount.set(w, (wordCount.get(w) || 0) + 1);
  for (const g of p.pairs) pairCount.set(g, (pairCount.get(g) || 0) + 1);
  for (const n of p.names) nameCount.set(n, (nameCount.get(n) || 0) + 1);
}
// The default map is the wide one: the same source link, or two shared title words. It keeps
// borderline links that only share a brand name ("Claude Code"). The site has a switch for the
// stricter map.
const relatedAll = {};
for (let i = 0; i < prepared.length; i++) {
  const a = prepared[i];
  const hits = [];
  for (let j = 0; j < prepared.length; j++) {
    if (i === j) continue;
    const b = prepared[j];
    const other = b.it;
    if (other.topic === a.it.topic && other.date === a.it.date) continue;
    let sameLink = false;
    for (const u of a.urls) if (b.urls.has(u)) sameLink = true;
    const shared = a.words.filter((w) => b.words.includes(w));
    if (!sameLink && shared.length < 2) continue;
    hits.push({ score: shared.length + (sameLink ? 1 : 0), other });
  }
  if (!hits.length) continue;
  hits.sort(
    (x, y) =>
      y.score - x.score ||
      y.other.date.localeCompare(x.other.date) ||
      x.other.topic.localeCompare(y.other.topic) ||
      x.other.idx - y.other.idx
  );
  relatedAll[`${a.it.topic}/${a.it.date}/${a.it.idx}`] = hits.slice(0, 3).map((h) => ({
    topic: h.other.topic,
    date: h.other.date,
    idx: h.other.idx,
    title: h.other.title,
  }));
}
writeFileSync("public/data/related.json", JSON.stringify({ stamp, mode: "all", related: relatedAll }));

// The strict map drops the noisy links: rare words, rare word pairs and names count more, and an
// item needs a score of 7 with two shared words.
const weightOf = (count) => (count <= 3 ? 3 : count <= 8 ? 2 : 1);
const related = {};
for (let i = 0; i < prepared.length; i++) {
  const a = prepared[i];
  const hits = [];
  for (let j = 0; j < prepared.length; j++) {
    if (i === j) continue;
    const b = prepared[j];
    const other = b.it;
    if (other.topic === a.it.topic && other.date === a.it.date) continue;
    let sameLink = false;
    for (const u of a.urls) if (b.urls.has(u)) sameLink = true;
    const bWords = new Set(b.words);
    const bPairs = b.pairs;
    const sharedWords = a.words.filter((w) => bWords.has(w));
    let score = sameLink ? 5 : 0;
    for (const w of sharedWords) score += weightOf(wordCount.get(w) || 1);
    for (const g of a.pairs) if (bPairs.has(g)) score += weightOf(pairCount.get(g) || 1);
    for (const n of a.names) if (b.names.has(n)) score += weightOf(nameCount.get(n) || 1);
    // Two shared words at least. One shared word alone is not a story match.
    if (score >= 7 && sharedWords.length >= 2) hits.push({ score, other });
  }
  if (!hits.length) continue;
  hits.sort(
    (x, y) =>
      y.score - x.score ||
      y.other.date.localeCompare(x.other.date) ||
      x.other.topic.localeCompare(y.other.topic) ||
      x.other.idx - y.other.idx
  );
  related[`${a.it.topic}/${a.it.date}/${a.it.idx}`] = hits.slice(0, 3).map((h) => ({
    topic: h.other.topic,
    date: h.other.date,
    idx: h.other.idx,
    title: h.other.title,
  }));
}
writeFileSync("public/data/related-few.json", JSON.stringify({ stamp, mode: "few", related }));

// Atom feed with the newest items of every digest.
const topicOrder = new Map(TOPIC_DEFS.map((t, i) => [t.id, i]));
const feedItems = [...searchItems]
  .sort(
    (a, b) =>
      b.date.localeCompare(a.date) ||
      (topicOrder.get(a.topic) ?? 99) - (topicOrder.get(b.topic) ?? 99) ||
      a.idx - b.idx
  )
  .slice(0, 60);
const updated = `${(Object.keys(days).sort().pop() || stamp.slice(0, 10))}T08:00:00Z`;
const atom = [
  '<?xml version="1.0" encoding="utf-8"?>',
  '<feed xmlns="http://www.w3.org/2005/Atom">',
  `  <title>Digest reader — LasWebos digests</title>`,
  `  <subtitle>AI coding, tech news, finance, crypto, algo trading, hardware, HT project, AI models and offers, startups and product launches, the week, month and year in review.</subtitle>`,
  `  <link href="${SITE}/feed.xml" rel="self"/>`,
  `  <link href="${SITE}/"/>`,
  `  <id>${SITE}/</id>`,
  `  <updated>${updated}</updated>`,
  `  <generator>tools/build-data.mjs</generator>`,
  ...feedItems.flatMap((it) => {
    const url = `${SITE}/digest.html?date=${it.date}&topic=${it.topic}&i=${it.idx}`;
    return [
      "  <entry>",
      `    <title>${xml(it.title)}</title>`,
      `    <link href="${xml(url)}"/>`,
      `    <id>${xml(url)}</id>`,
      `    <updated>${it.date}T08:00:00Z</updated>`,
      `    <category term="${xml(it.topic)}"/>`,
      ...(it.cat ? [`    <category term="${xml(it.cat)}"/>`] : []),
      `    <summary>${xml(plain(it.text).slice(0, 500))}</summary>`,
      "  </entry>",
    ];
  }),
  "</feed>",
  "",
].join("\n");
writeFileSync("public/feed.xml", atom);

// Sources page: one row per site (link domain) with counts and health from the last link check.
const report = linkReport();
// Days of the last link check, from the first line of the report.
const checkDates = (() => {
  if (!existsSync("link-report.txt")) return [];
  const m = readFileSync("link-report.txt", "utf8").match(/^Digest link check — (.+)$/m);
  return m ? m[1].split(/,\s*/).filter((d) => /^\d{4}-\d{2}-\d{2}$/.test(d)) : [];
})();
const hostOf = (url) => {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return "";
  }
};
// Health of every link, kept in link-health.json by tools/check-links.mjs. A check of one day does
// not erase the older rows, so every site can show a full health.
const healthLinks = (() => {
  if (!existsSync("link-health.json")) return {};
  try {
    return JSON.parse(readFileSync("link-health.json", "utf8")).links || {};
  } catch {
    return {};
  }
})();
const hostHealth = new Map();
for (const [url, h] of Object.entries(healthLinks)) {
  const host = hostOf(url);
  if (!host) continue;
  const e = hostHealth.get(host) || { checked: 0, ok: 0, broken: 0, blocked: 0, last: "" };
  e.checked += 1;
  if (h.kind === "broken") e.broken += 1;
  else if (h.kind === "blocked") e.blocked += 1;
  else e.ok += 1;
  if (h.at && h.at > e.last) e.last = h.at;
  hostHealth.set(host, e);
}
const sourceMap = new Map();
for (const it of searchItems) {
  for (const h of it.domains || []) {
    let e = sourceMap.get(h);
    if (!e) {
      e = { host: h, items: 0, days: new Set(), topics: new Set(), last: "" };
      sourceMap.set(h, e);
    }
    e.items += 1;
    e.days.add(it.date);
    e.topics.add(it.topic);
    if (it.date > e.last) e.last = it.date;
  }
}
const sources = [...sourceMap.values()]
  .map((e) => {
    const h = hostHealth.get(e.host) || { checked: 0, ok: 0, broken: 0, blocked: 0, last: "" };
    let health = "ok";
    if (h.broken) health = "broken";
    else if (h.blocked) health = "blocked";
    else if (!h.checked) health = "unchecked";
    return {
      host: e.host,
      items: e.items,
      days: e.days.size,
      topics: TOPIC_DEFS.filter((t) => e.topics.has(t.id)).map((t) => t.id),
      last: e.last,
      checked: h.checked,
      ok: h.ok,
      broken: h.broken,
      blocked: h.blocked,
      checkedAt: h.last,
      health,
    };
  })
  .sort((a, b) => b.items - a.items || a.host.localeCompare(b.host));
const healthCount = (name) => sources.filter((s) => s.health === name).length;
const ats = Object.values(healthLinks)
  .map((h) => h.at)
  .filter(Boolean)
  .sort();
const sourcesFile = {
  stamp,
  check: report
    ? {
        dates: checkDates,
        from: checkDates[0] || "",
        to: checkDates[checkDates.length - 1] || "",
        allDays: checkDates.length > 1,
        checked: report.checked,
        files: report.files,
        ok: report.ok,
        broken: report.broken.length,
        blocked: report.blocked.length,
      }
    : null,
  health: {
    links: Object.keys(healthLinks).length,
    from: ats[0] || "",
    to: ats[ats.length - 1] || "",
  },
  summary: {
    sources: sources.length,
    items: searchItems.length,
    checked: sources.filter((s) => s.checked).length,
    ok: healthCount("ok"),
    blocked: healthCount("blocked"),
    broken: healthCount("broken"),
    unchecked: healthCount("unchecked"),
  },
  sources,
};
writeFileSync("public/data/sources.json", JSON.stringify(sourcesFile, null, 1));

// Stats for the Status page: counts, coverage per topic, categories, link check.
const catCounts = new Map();
const sectionSet = new Set();
for (const it of searchItems) {
  const cats = Array.isArray(it.cats) && it.cats.length ? it.cats : it.cat ? [it.cat] : [];
  for (const c of cats) catCounts.set(c, (catCounts.get(c) || 0) + 1);
  if (it.section) sectionSet.add(it.section);
}
const dates = Object.keys(days).sort();
const weeklyIds = TOPIC_DEFS.filter((t) => t.weekly || t.monthly || t.yearly).map((t) => t.id);
const perTopic = TOPIC_DEFS.map((t) => {
  const own = searchItems.filter((it) => it.topic === t.id);
  const ownDates = [...new Set(own.map((it) => it.date))].sort();
  return {
    id: t.id,
    label: t.label,
    description: t.description || "",
    weekly: Boolean(t.weekly),
    monthly: Boolean(t.monthly),
    yearly: Boolean(t.yearly),
    days: ownDates.length,
    items: own.length,
    first: ownDates[0] || "",
    last: ownDates[ownDates.length - 1] || "",
    md: ownDates.length,
  };
});
const stats = {
  stamp,
  generated: stamp.slice(0, 10),
  site: SITE,
  days: {
    count: dates.length,
    first: dates[0] || "",
    last: dates[dates.length - 1] || "",
    daily: dates.filter((d) => days[d].some((id) => !weeklyIds.includes(id))).length,
  },
  files: Object.values(days).reduce((n, a) => n + a.length, 0),
  items: searchItems.length,
  digests: digestInfo.length,
  sections: sectionSet.size,
  categories: [...catCounts].sort((a, b) => b[1] - a[1]).map(([name, count]) => ({ name, count })),
  topics: perTopic,
  byDay: dates.map((d) => ({
    date: d,
    topics: days[d].length,
    items: searchItems.filter((it) => it.date === d).length,
  })),
  feed: { file: "/feed.xml", items: feedItems.length },
  links: linkReport(),
};
writeFileSync("public/data/stats.json", JSON.stringify(stats, null, 1));

// Story threads from story-memory/<topic>.md: public/data/threads/<topic>.json and index.json.
const threads = buildThreads({ stamp });

const count = Object.values(days).reduce((n, a) => n + a.length, 0);
console.log("index.json:", Object.keys(days).length, "days,", count, "files");
console.log("search-index.json:", searchItems.length, "items in", months.length, "month file(s)");
console.log("per digest:", digestInfo.length, "Markdown file(s) and JSON file(s)");
console.log(
  "related.json:",
  Object.keys(relatedAll).length,
  "item(s) with related stories;",
  "related-few.json:",
  Object.keys(related).length
);
console.log("feed.xml:", feedItems.length, "item(s)");
console.log(
  "threads:",
  threads.totals.total,
  `in ${threads.topicData.filter((t) => t.counts.total).length} topic(s)`,
  `(${threads.totals.ongoing} ongoing, ${threads.totals.seen} seen once, ${threads.totals.dormant} dormant)`
);
