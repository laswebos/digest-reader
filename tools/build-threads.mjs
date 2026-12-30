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
    rows.forEach((row, i) => {
      const threadId = row.thread || `${id}-${slugify(row.story)}-${row.date}`;
      if (!grouped.has(threadId)) grouped.set(threadId, []);
      grouped.get(threadId).push({ ...row, i });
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
