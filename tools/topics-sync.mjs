// Keep the digest list of public/assets/topics.js in the order and shape of the main copy,
// docs/digest-sections.md. That file is the main copy; the Google Doc is only a copy for reading.
// The tool reads no network data. It checks two things:
//   1. The order and the ids: every `## Name` heading of the main copy, in order, and every entry
//      of topics.js. Headings the map does not know and ids the file does not name are reported.
//   2. The sections: the section names a digest file uses must be the ones the main copy names.
//      This part reads the new-format digest files only (22 Dec 2026 and later).
// Labels and the weekly flag stay as they are. Ids that the main copy does not name stay at the end.
// Run it after a change of the order or of the sections: node tools/topics-sync.mjs
import { readFileSync, writeFileSync, readdirSync, existsSync } from "node:fs";
import { join } from "node:path";
import { extractItems } from "./extract.mjs";

const DOC = "docs/digest-sections.md";
const FILE = "public/assets/topics.js";
const NEW_FORMAT_FROM = "2026-12-22";

// Name of a heading in the main copy -> topic id on the site.
const NAMES = {
  "ai coding": "ai",
  "ai models and offers": "models",
  tech: "tech",
  finance: "finance",
  investments: "investments",
  crypto: "crypto",
  "algo trading": "algo",
  "my hardware": "hardware",
  hardware: "hardware",
  "ht project": "ht",
  "startups and product launches": "launches",
  "week in review": "review",
  "month in review": "monthly",
  "year in review": "yearly",
};

// The main copy, cut into blocks: one block per `## Name` heading, with the lines under it.
const docText = readFileSync(DOC, "utf8");
const blocks = [];
for (const line of docText.split(/\r?\n/)) {
  const m = line.match(/^##\s+(.+?)\s*$/);
  if (m) {
    blocks.push({ name: m[1].replace(/\s*\(.*?\)\s*$/, "").trim(), lines: [] });
    continue;
  }
  if (blocks.length) blocks[blocks.length - 1].lines.push(line);
}

// The section names of one block, from its "- Разделы: ..." line. "нет" means the digest has none.
// Names are split at a semicolon when the line has one, so a name may hold a comma;
// otherwise they are split at a comma, as in the other blocks.
function sectionsOf(lines) {
  for (const line of lines) {
    const m = line.match(/^-\s+Раздел\S*[^:]*:\s*(.+)$/);
    if (!m) continue;
    const value = m[1].trim();
    if (/^нет\b/i.test(value)) return [];
    const sep = value.includes(";") ? /[;]+\s*/ : /,\s*/;
    return value
      .replace(/\.\s*$/, "")
      .split(sep)
      .map((s) => s.trim())
      .filter(Boolean);
  }
  return [];
}

const order = [];
const docSections = new Map();
const unknownHeadings = [];
for (const b of blocks) {
  const id = NAMES[b.name.toLowerCase()];
  if (!id) {
    unknownHeadings.push(b.name);
    continue;
  }
  if (order.includes(id)) {
    console.warn(`the main copy names ${b.name} two times: only the first place counts`);
    continue;
  }
  order.push(id);
  docSections.set(id, sectionsOf(b.lines));
}
if (!order.length) {
  console.error("No digest names found in", DOC);
  process.exit(1);
}

// topics.js: the entries of the TOPICS list, in file order.
const src = readFileSync(FILE, "utf8");
const start = src.indexOf("export const TOPICS = [");
const end = src.indexOf("];", start);
if (start < 0 || end < 0) {
  console.error("Cannot find the TOPICS list in", FILE);
  process.exit(1);
}
const idOf = (entry) => (entry.match(/\bid:\s*"([a-z0-9-]+)"/) || [])[1];
const entries = [...src.slice(start, end).matchAll(/\{[^{}]*\}/g)]
  .map((m) => m[0])
  .filter((s) => /\bid:\s*"/.test(s));
const byId = new Map(entries.map((e) => [idOf(e), e]));
const fileOrder = entries.map(idOf);
const missing = fileOrder.filter((id) => !order.includes(id));
const notOnSite = order.filter((id) => !byId.has(id));
const sorted = [
  ...order.filter((id) => byId.has(id)).map((id) => byId.get(id)),
  ...entries.filter((e) => missing.includes(idOf(e))),
];

const body = `export const TOPICS = [\n${sorted.map((e) => `  ${e},`).join("\n")}\n`;
writeFileSync(FILE, src.slice(0, start) + body + src.slice(end));

// Report 1: the order.
const sameOrder =
  fileOrder.length === sorted.map(idOf).length &&
  fileOrder.every((id, i) => id === idOf(sorted[i]));
console.log("main copy:", DOC);
console.log("topics.js order:", sorted.map(idOf).join(", "));
if (sameOrder) {
  console.log("order: topics.js and the main copy have the same order");
} else {
  console.log("order: topics.js was put in the order of the main copy. Before:", fileOrder.join(", "));
}
if (missing.length) console.warn("kept at the end (the main copy does not name them):", missing.join(", "));
if (notOnSite.length) console.warn("named in the main copy, no entry in topics.js:", notOnSite.join(", "));
if (unknownHeadings.length) console.warn("headings with no topic id in tools/topics-sync.mjs NAMES:", unknownHeadings.join(", "));

// Report 2: the sections of the new-format digest files.
let checked = 0;
let problems = 0;
for (const id of order) {
  const want = docSections.get(id) || [];
  let files = [];
  try {
    files = readdirSync(join("raw", id))
      .filter((f) => f.endsWith(".html") && f.replace(/\.html$/, "") >= NEW_FORMAT_FROM)
      .sort();
  } catch {
    continue;
  }
  if (!files.length) continue;
  const seen = new Map();
  for (const f of files) {
    const date = f.replace(/\.html$/, "");
    const html = readFileSync(join("raw", id, f), "utf8");
    for (const it of extractItems(html, { topic: id, date })) {
      if (!it.section) continue;
      if (!seen.has(it.section)) seen.set(it.section, date);
    }
  }
  checked += 1;
  const extra = [...seen.keys()].filter((s) => !want.some((w) => w.toLowerCase() === s.toLowerCase()));
  const unused = want.filter((w) => ![...seen.keys()].some((s) => s.toLowerCase() === w.toLowerCase()));
  if (extra.length) {
    problems += 1;
    console.warn(
      `sections in ${id} digests, not named in the main copy:`,
      extra.map((s) => `${s} (${seen.get(s)})`).join(", ")
    );
  }
  if (unused.length) {
    console.log(`sections named in the main copy, not seen in ${id} digests:`, unused.join(", "));
  }
}
if (!checked) console.log(`sections: no new-format digest files yet (${NEW_FORMAT_FROM} and later)`);
else if (!problems) console.log(`sections: the names in ${checked} topic(s) match the main copy`);
