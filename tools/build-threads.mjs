// Build story threads from story-memory/<topic>.md into public/data/threads/<topic>.json
// and the index public/data/threads/index.json.
import { readFileSync, writeFileSync, mkdirSync, readdirSync, existsSync, unlinkSync } from "node:fs";
import { join } from "node:path";
import { TOPIC_DEFS } from "./topics.mjs";

const DAILY = TOPIC_DEFS.filter((t) => !t.weekly && !t.monthly && !t.yearly);
const DAILY_IDS = new Set(DAILY.map((t) => t.id));
const LABELS = new Map(DAILY.map((t) => [t.id, t.label]));
const OUT = "public/data/threads";
const MEMORY = "story-memory";

const DAY = 86400000;
function dayNumber(iso) {
  return Math.round(Date.parse(`${iso}T00:00:00Z`) / DAY);
}

function splitRow(line) {
  const cells = line.trim().split("|");
  if (!cells[0].trim()) cells.shift();
  if (cells.length && !cells[cells.length - 1].trim()) cells.pop();
  return cells.map((c) => c.trim().replace(/&#124;/g, "|").replace(/\\\|/g, "|"));
}

function slugify(text) {
  const s = String(text || "")
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .split("-")
    .filter(Boolean)
    .slice(0, 6)
    .join("-")
    .slice(0, 48)
    .replace(/-+$/g, "");
  return s || "story";
}

function parseTable(text) {
  const rows = [];
  let cols = null;
  for (const line of text.split(/\r?\n/)) {
    const t = line.trim();
    if (!t.startsWith("|")) continue;
    const cells = splitRow(t);
    if (!cells.length) continue;
    if (!cols) {
      const names = cells.map((c) => c.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim());
      if (!names.includes("date") || !names.includes("story")) continue;
      cols = {
        date: names.indexOf("date"),
        story: names.indexOf("story"),
        note: names.findIndex((n) => ["one line note", "note", "summary", "one line summary"].includes(n)),
        url: names.findIndex((n) => ["source url", "url", "source"].includes(n)),
        thread: names.indexOf("thread"),
      };
      continue;
    }
    if (cells.every((c) => /^:?-{3,}:?$/.test(c))) continue;
    const pick = (i) => (i >= 0 ? (cells[i] || "").trim() : "");
    const date = pick(cols.date);
    const story = pick(cols.story);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !story) continue;
    rows.push({
      date,
      story,
      note: pick(cols.note) || story,
      url: pick(cols.url),
      thread: pick(cols.thread),
    });
  }
  return rows;
}


// Story memory rows can give the same thread id to tell one story over several days. A follow-up
// row with no thread id is matched to an existing story in the same topic by its entities and key
// terms (company and product names, people, incident names and versions), not only by its title.
const STOPWORDS = new Set(
  "the of to in for on at by with from and or that this its it is are was were be been as a an about after before over under into up out new says said say will would may might can could has have had not no more most less than then now today yesterday tomorrow also but his her their they them he she you your our we us who whom which what when where why how one two three first second last year years month week day days".split(" ")
);
const GENERIC = new Set(
  "report reports reported company companies user people million billion percent update updates news story stories issue plan plans launch launches launched make makes made get gets got take takes took add adds added cut cuts first second year years today".split(" ")
);

function normTerm(word) {
  return String(word || "")
    .toLowerCase()
    .replace(/['’]s$/, "")
    .replace(/[^a-z0-9.+-]/g, "")
    .replace(/[.+-]+$/, "");
}

// Proper nouns in the title and note: names of companies, products, people and incidents.
function properNouns(text, titleOnly = false) {
  const out = new Set();
  const sentences = titleOnly ? [text] : text.split(/(?<=[.!?])\s+/);
  for (const sentence of sentences) {
    const words = sentence.split(/\s+/);
    for (let k = 0; k < words.length; k++) {
      const w = words[k].replace(/^["“(]+|["”.,;:)!?]+$/g, "");
      if (!w) continue;
      if (/^[A-Z][A-Za-z0-9&'’-]+$/.test(w) && (titleOnly || k > 0)) {
        const n = normTerm(w);
        if (n.length >= 2 && !STOPWORDS.has(n)) out.add(n);
      }
      if (/^[A-Z]{2,}$/.test(w)) {
        const n = normTerm(w);
        if (!STOPWORDS.has(n)) out.add(n);
      }
    }
  }
  for (const m of text.matchAll(/["“]([A-Z][^"”]{2,30})["”]/g)) {
    for (const w of m[1].split(/\s+/)) {
      const n = normTerm(w);
      if (n.length >= 2 && !STOPWORDS.has(n)) out.add(n);
    }
  }
  return out;
}

function storyFeatures(row) {
  const text = `${row.story}. ${row.note}`;
  const entities = properNouns(text);
  const terms = new Set();
  for (const m of text.toLowerCase().matchAll(/[a-z0-9][a-z0-9.+-]*/g)) {
    const n = normTerm(m[0]);
    if (n.length < 3 || STOPWORDS.has(n) || GENERIC.has(n)) continue;
    terms.add(n);
  }
  return { entities, terms, titleEntities: properNouns(row.story, true) };
}

const versionSet = (text) => new Set(String(text).match(/\b\d+\.\d+(?:\.\d+)?\b/g) || []);

// Weighted cosine over entities (weight 2.5) and key terms, with IDF so common words count less.
function storyScore(a, b, df, total) {
  const weight = (feat, term) => {
    const idf = Math.log(1 + total / (1 + (df.get(term) || 0)));
    return (feat.entities.has(term) ? 2.5 : 1) * idf;
  };
  const A = new Set([...a.entities, ...a.terms]);
  const B = new Set([...b.entities, ...b.terms]);
  let dot = 0;
  let na = 0;
  let nb = 0;
  for (const t of A) {
    const wa = weight(a, t);
    na += wa * wa;
    if (B.has(t)) dot += wa * weight(b, t);
  }
  for (const t of B) {
    const wb = weight(b, t);
    nb += wb * wb;
  }
  const shared = [...A].filter((t) => B.has(t));
  const strong = shared.filter(
    (t) =>
      (a.entities.has(t) && b.entities.has(t)) ||
      /\d/.test(t) ||
      ((df.get(t) || 0) <= 4 && !STOPWORDS.has(t) && !GENERIC.has(t))
  );
  return { cos: dot / (Math.sqrt(na * nb) || 1), strong };
}

// Find the thread that an unlabelled row belongs to. Returns "" when no story is close enough.
function matchThread(row, others, df, total) {
  const f = storyFeatures(row);
  const mine = versionSet(row.story);
  let best = { id: "", score: 0 };
  for (const other of others) {
    if (Math.abs(dayNumber(row.date) - dayNumber(other.row.date)) > 30) continue;
    const theirs = versionSet(other.row.story);
    if (mine.size && theirs.size && ![...mine].some((v) => theirs.has(v))) continue;
    // A different rare product or model name in the two titles means two stories.
    const unsharedMine = [...f.titleEntities].filter((t) => !other.feat.titleEntities.has(t) && (df.get(t) || 0) <= 4);
    const unsharedTheirs = [...other.feat.titleEntities].filter((t) => !f.titleEntities.has(t) && (df.get(t) || 0) <= 4);
    if (unsharedMine.length && unsharedTheirs.length) continue;
    const s = storyScore(f, other.feat, df, total);
    if (s.cos >= 0.5 && s.strong.length >= 2 && s.cos > best.score) best = { id: other.id, score: s.cos };
  }
  return best.id;
}

function statusOf(dates, today) {
  if (dates.length <= 1) return "SEEN ONCE";
  const age = dayNumber(today) - dayNumber(dates[dates.length - 1]);
  return age <= 7 ? "ONGOING" : "DORMANT";
}

export function buildThreads({ stamp = new Date().toISOString(), today = stamp.slice(0, 10) } = {}) {
  mkdirSync(OUT, { recursive: true });
  const topicData = [];
  const totals = { ongoing: 0, seen: 0, dormant: 0, total: 0 };

  for (const topic of DAILY) {
    const id = topic.id;
    const file = join(MEMORY, `${id}.md`);
    const rows = existsSync(file) ? parseTable(readFileSync(file, "utf8")) : [];
    const grouped = new Map();
    const feats = rows.map(storyFeatures);
    const df = new Map();
    for (const f of feats) for (const t of new Set([...f.entities, ...f.terms])) df.set(t, (df.get(t) || 0) + 1);
    // Rows with an explicit thread id keep it. A row with no thread id is matched to an existing
    // thread by its entities and key terms; if no story is close, it starts a new thread.
    const known = [];
    rows.forEach((row, i) => {
      if (!row.thread) return;
      if (!grouped.has(row.thread)) grouped.set(row.thread, []);
      grouped.get(row.thread).push({ ...row, i });
      known.push({ id: row.thread, row, feat: feats[i] });
    });
    rows.forEach((row, i) => {
      if (row.thread) return;
      const match = matchThread(row, known, df, rows.length);
      const threadId = match || `${id}-${slugify(row.story)}-${row.date}`;
      if (!grouped.has(threadId)) grouped.set(threadId, []);
      grouped.get(threadId).push({ ...row, i });
      if (!match) known.push({ id: threadId, row, feat: feats[i] });
    });

    const threads = [];
    for (const [threadId, list] of grouped) {
      list.sort((a, b) => a.date.localeCompare(b.date) || a.i - b.i);
      const dates = [...new Set(list.map((r) => r.date))].sort();
      const latest = list[list.length - 1];
      const status = statusOf(dates, today);
      threads.push({
        id: threadId,
        topic: id,
        status,
        title: latest.story,
        summary: latest.note,
        url: latest.url,
        first: dates[0],
        last: dates[dates.length - 1],
        updates: dates.length,
        dates,
      });
    }
    // ONGOING first, then seen once, then dormant. Within a group: newest date first.
    const order = { ONGOING: 0, "SEEN ONCE": 1, DORMANT: 2 };
    threads.sort(
      (a, b) =>
        order[a.status] - order[b.status] ||
        b.last.localeCompare(a.last) ||
        b.updates - a.updates ||
        a.title.localeCompare(b.title)
    );
    const counts = {
      ongoing: threads.filter((t) => t.status === "ONGOING").length,
      seen: threads.filter((t) => t.status === "SEEN ONCE").length,
      dormant: threads.filter((t) => t.status === "DORMANT").length,
      total: threads.length,
    };
    totals.ongoing += counts.ongoing;
    totals.seen += counts.seen;
    totals.dormant += counts.dormant;
    totals.total += counts.total;
    const payload = {
      stamp,
      today,
      topic: id,
      label: LABELS.get(id) || id,
      counts,
      threads,
    };
    writeFileSync(join(OUT, `${id}.json`), JSON.stringify(payload));
    topicData.push({ id, label: LABELS.get(id) || id, file: `/data/threads/${id}.json`, counts });
  }

  // Remove stale topic files that are no longer daily topics.
  for (const f of readdirSync(OUT)) {
    if (f.endsWith(".json") && f !== "index.json" && !DAILY_IDS.has(f.replace(/\.json$/, ""))) {
      unlinkSync(join(OUT, f));
    }
  }

  const index = {
    stamp,
    today,
    topics: topicData,
    totals,
  };
  writeFileSync(join(OUT, "index.json"), JSON.stringify(index, null, 1));
  return { index, totals, topicData };
}

if (process.argv[1] && process.argv[1].endsWith("build-threads.mjs")) {
  const { totals, topicData } = buildThreads();
  console.log(
    "threads:",
    totals.total,
    `in ${topicData.filter((t) => t.counts.total).length} topic(s)`,
    `(${totals.ongoing} ongoing, ${totals.seen} seen once, ${totals.dormant} dormant)`
  );
  for (const t of topicData) console.log(`  ${t.id}: ${t.counts.total} threads`);
}
