// Checks the source links in digest files before deploy.
// Usage: node tools/check-links.mjs            (newest day, or every day when the health file is a week old)
//        node tools/check-links.mjs 2026-12-21 (one day)
//        node tools/check-links.mjs --all      (every day)
//        node tools/check-links.mjs --force    (newest day, no weekly refresh)
// Writes link-report.txt with the item titles next to each BROKEN or BLOCKED link.
// It also keeps the health of every checked link in link-health.json: a run on one day does not
// erase the health of the older days, so the Sources page can show every site.
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import { TOPICS } from "./topics.mjs";
import { extractItems } from "./extract.mjs";

const TIMEOUT_MS = 12000;
const CONCURRENCY = 8;
const HEALTH_FILE = "link-health.json";
// The Sources page shows the health of every link. The daily run reads the newest day only, so
// the health of the older days would grow old. When the health file is a week old, the run reads
// every day and refreshes all of it.
const STALE_DAYS = 7;
// Sites that refuse bots. A browser still opens these. 406 is a server that does not like our
// headers; the file downloads in a browser.
const BLOCKED = new Set([401, 403, 405, 406, 429, 999]);
// Some sites close the connection at once for server IPs. A browser still opens them.
const NO_REPLY_CODES = new Set(["UND_ERR_SOCKET", "ECONNRESET", "EPIPE", "ECONNABORTED"]);

function datesFromIndex() {
  const p = "public/data/index.json";
  if (!existsSync(p)) return [];
  try {
    const index = JSON.parse(readFileSync(p, "utf8"));
    return Object.keys(index.days || {}).sort();
  } catch {
    return [];
  }
}

function healthAgeDays() {
  if (!existsSync(HEALTH_FILE)) return Infinity;
  try {
    const stamp = JSON.parse(readFileSync(HEALTH_FILE, "utf8")).stamp;
    if (!stamp) return Infinity;
    return (Date.now() - new Date(stamp).getTime()) / 86400000;
  } catch {
    return Infinity;
  }
}

const args = process.argv.slice(2);
const one = args.find((a) => /^\d{4}-\d{2}-\d{2}$/.test(a));
let all = args.includes("--all");
if (!all && !one && !args.includes("--force")) {
  const age = healthAgeDays();
  if (age >= STALE_DAYS) {
    all = true;
    console.log(
      `link-health.json is ${Number.isFinite(age) ? Math.floor(age) + " day(s)" : "missing"} old: a weekly refresh checks every day.`
    );
  }
}
const allDates = datesFromIndex();
const dates = all ? allDates : one ? [one] : allDates.slice(-1);

if (!dates.length) {
  console.log("No digest dates found. Run node tools/build-data.mjs first.");
  process.exit(0);
}

// files: [{ path, topic, date }]
const files = [];
for (const date of dates) {
  let topics = [];
  try {
    const index = JSON.parse(readFileSync("public/data/index.json", "utf8"));
    topics = (index.days || {})[date] || TOPICS;
  } catch {
    topics = TOPICS;
  }
  for (const topic of topics) {
    const p = join("raw", topic, `${date}.html`);
    if (existsSync(p)) files.push({ path: p, topic, date });
  }
}

const HREF_RE = /href=["'](https?:\/\/[^"'\s]+)["']/gi;
const html = (p) => readFileSync(p, "utf8").replace(/&amp;/g, "&");
const cleanUrl = (u) => u.replace(/[.,;)]+$/, "");

// url -> Map("topic/date" -> Set of item titles)
const urlInfo = new Map();
for (const f of files) {
  const where = `${f.topic}/${f.date}`;
  const src = html(f.path);
  const items = extractItems(src, { topic: f.topic, date: f.date });
  let m;
  HREF_RE.lastIndex = 0;
  while ((m = HREF_RE.exec(src))) {
    const u = cleanUrl(m[1]);
    if (!urlInfo.has(u)) urlInfo.set(u, new Map());
    const byFile = urlInfo.get(u);
    if (!byFile.has(where)) byFile.set(where, new Set());
    for (const it of items) if (it.text.includes(u)) byFile.get(where).add(it.title);
  }
}

async function check(url) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(url, {
      method: "GET",
      redirect: "follow",
      signal: ctrl.signal,
      headers: {
        "user-agent": "Mozilla/5.0 (compatible; DigestReaderLinkCheck/1.0)",
        accept: "text/html,application/xhtml+xml,*/*;q=0.8",
      },
    });
    try {
      if (res.body) await res.body.cancel();
    } catch {}
    return { url, status: res.status };
  } catch (e) {
    if (e.name === "AbortError") return { url, status: 0, error: "timeout" };
    const code = (e.cause && e.cause.code) || e.code || "";
    return { url, status: 0, error: NO_REPLY_CODES.has(code) ? "no reply" : "network error" };
  } finally {
    clearTimeout(timer);
  }
}

const urls = [...urlInfo.keys()];
console.log(`Checking ${urls.length} link${urls.length === 1 ? "" : "s"} in ${files.length} file${files.length === 1 ? "" : "s"} (${dates.join(", ")})…`);

const results = new Array(urls.length);
let next = 0;
async function worker() {
  while (next < urls.length) {
    const i = next++;
    results[i] = await check(urls[i]);
  }
}
await Promise.all(Array.from({ length: Math.min(CONCURRENCY, urls.length) }, worker));

const broken = [];
const blocked = [];
const kindOf = new Map();
for (const r of results) {
  let kind = "ok";
  if (!(r.status >= 200 && r.status < 400)) {
    kind = BLOCKED.has(r.status) || r.error === "no reply" ? "blocked" : "broken";
  }
  kindOf.set(r.url, kind);
  if (kind === "broken") broken.push(r);
  else if (kind === "blocked") blocked.push(r);
}

const details = (u) =>
  [...(urlInfo.get(u) || [])].map(([where, titles]) => {
    const list = [...titles].map((t) => `"${t}"`).join(", ");
    return list ? `${where} — ${list}` : where;
  });

for (const r of broken) {
  console.log(`BROKEN ${r.status || r.error}: ${r.url}  [${details(r.url).join("; ")}]`);
}
for (const r of blocked) {
  console.log(`BLOCKED ${r.status || r.error} (open in a browser): ${r.url}  [${details(r.url).join("; ")}]`);
}

const ok = results.length - broken.length - blocked.length;
console.log(`OK: ${ok}, broken: ${broken.length}, blocked for bots: ${blocked.length}`);

const section = (title, list) =>
  list.length ? [title, ...list.flatMap((r) => [`- ${r.status || r.error}: ${r.url}`, ...details(r.url).map((d) => `  ${d}`)]), ""] : [];
const report = [
  `Digest link check — ${dates.join(", ")}`,
  `Checked: ${urls.length} link${urls.length === 1 ? "" : "s"} in ${files.length} file${files.length === 1 ? "" : "s"}`,
  `OK: ${ok}, broken: ${broken.length}, blocked for bots: ${blocked.length}`,
  "",
  ...section("BROKEN:", broken),
  ...section("BLOCKED (open in a browser):", blocked),
].join("\n");
writeFileSync("link-report.txt", report);

// Health of every link, kept between runs. A link checked today replaces its older row.
const at = new Date().toISOString();
const health = (() => {
  if (!existsSync(HEALTH_FILE)) return {};
  try {
    return JSON.parse(readFileSync(HEALTH_FILE, "utf8")).links || {};
  } catch {
    return {};
  }
})();
for (const r of results) health[r.url] = { kind: kindOf.get(r.url), at };
// Keep the file small: drop the oldest rows above 6000.
const rows = Object.entries(health);
if (rows.length > 6000) {
  rows.sort((a, b) => String(b[1].at).localeCompare(String(a[1].at)));
  for (const [url] of rows.slice(6000)) delete health[url];
}
writeFileSync(HEALTH_FILE, JSON.stringify({ stamp: at, links: health }, null, 0));
console.log(
  `link-health.json: ${Object.keys(health).length} link(s), ${results.length} checked now`
);

if (broken.length) {
  console.log("Fix the broken links in the raw digest files, then run node tools/build-data.mjs again.");
  process.exit(1);
}
