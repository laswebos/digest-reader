// Source audit: per digest topic, every host with its number of items, the date it was first
// and last seen, and a status: healthy (last 7 days), degraded (8 to 30 days ago), failed
// (older than 30 days or never seen). Reads the built search index in public/data/search/ and
// falls back to the raw digest HTML when the build data is missing.
// Run: node tools/source-audit.mjs [topic] [--json]
import { readFileSync, existsSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { TOPICS } from "./topics.mjs";
import { extractItems } from "./extract.mjs";

const args = process.argv.slice(2);
const jsonOut = args.includes("--json");
const onlyTopic = args.find((a) => !a.startsWith("--"));
if (onlyTopic && !TOPICS.includes(onlyTopic)) {
  console.error(`Unknown topic "${onlyTopic}". Topics: ${TOPICS.join(", ")}`);
  process.exit(1);
}

const today = new Date().toISOString().slice(0, 10);
const utc = (iso) => {
  const [y, m, d] = iso.split("-").map(Number);
  return Date.UTC(y, m - 1, d);
};
const dayDiff = (a, b) => Math.round((utc(a) - utc(b)) / 86400000);
const statusOf = (last) => {
  if (!last) return "failed"; // never seen
  const d = dayDiff(today, last);
  if (d <= 7) return "healthy";
  if (d <= 30) return "degraded";
  return "failed";
};

const hostOf = (url) => {
  try {
    return new URL(url.replace(/[.,;)]+$/, "")).hostname.replace(/^www\./, "");
  } catch {
    return "";
  }
};

// [{ topic, date, domains }] from the built search index, or from raw/<topic>/*.html.
let entries = [];
const searchIndex = "public/data/search-index.json";
if (existsSync(searchIndex)) {
  try {
    const idx = JSON.parse(readFileSync(searchIndex, "utf8"));
    for (const m of idx.months || []) {
      const file = join("public/data", String(m.file || "").replace(/^\/data\//, ""));
      if (!existsSync(file)) continue;
      for (const it of JSON.parse(readFileSync(file, "utf8")).items || []) {
        if (it.domains && it.domains.length) entries.push({ topic: it.topic, date: it.date, domains: it.domains });
      }
    }
  } catch {
    entries = [];
  }
}
if (!entries.length) {
  for (const topic of TOPICS) {
    const dir = join("raw", topic);
    if (!existsSync(dir)) continue;
    for (const f of readdirSync(dir).filter((n) => n.endsWith(".html")).sort()) {
      const date = f.replace(/\.html$/, "");
      if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) continue;
      const items = extractItems(readFileSync(join(dir, f), "utf8"), { topic, date });
      for (const it of items) {
        const domains = new Set();
        for (const m of String(it.text || "").matchAll(/\]\((https?:\/\/[^)\s]+)\)/g)) {
          const h = hostOf(m[1]);
          if (h) domains.add(h);
        }
        if (domains.size) entries.push({ topic, date, domains: [...domains] });
      }
    }
  }
}

// topic -> host -> { items, first, last }
const byTopic = new Map();
for (const topic of TOPICS) byTopic.set(topic, new Map());
for (const e of entries) {
  const hosts = byTopic.get(e.topic);
  if (!hosts) continue;
  for (const host of e.domains) {
    let r = hosts.get(host);
    if (!r) {
      r = { host, items: 0, first: "", last: "" };
      hosts.set(host, r);
    }
    r.items += 1;
    if (!r.first || e.date < r.first) r.first = e.date;
    if (!r.last || e.date > r.last) r.last = e.date;
  }
}

const topics = (onlyTopic ? [onlyTopic] : TOPICS).map((topic) => {
  const rows = [...byTopic.get(topic).values()]
    .map((r) => ({ ...r, status: statusOf(r.last) }))
    .sort((a, b) => b.items - a.items || a.host.localeCompare(b.host));
  return { topic, hosts: rows.length, items: rows.reduce((n, r) => n + r.items, 0), rows };
});

if (jsonOut) {
  const out = { date: today, topics: {} };
  for (const t of topics) {
    out.topics[t.topic] = { hosts: t.hosts, items: t.items, sources: t.rows };
  }
  console.log(JSON.stringify(out, null, 1));
} else {
  console.log(`Source audit — ${today}`);
  console.log("Status: healthy = seen in the last 7 days; degraded = 8 to 30 days ago; failed = older than 30 days or never.");
  for (const t of topics) {
    console.log(`\n${t.topic}: ${t.hosts} host(s), ${t.items} item(s)`);
    if (!t.rows.length) {
      console.log("  (no hosts)");
      continue;
    }
    const wHost = Math.max(4, ...t.rows.map((r) => r.host.length));
    console.log(`  ${"host".padEnd(wHost)}  ${"items".padStart(5)}  first       last        status`);
    for (const r of t.rows) {
      console.log(`  ${r.host.padEnd(wHost)}  ${String(r.items).padStart(5)}  ${r.first || "-"}  ${r.last || "-"}  ${r.status}`);
    }
  }
}
