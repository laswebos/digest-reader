// Add new files from inbox/ named <date>-<topic>.html, e.g. 2026-12-21-crypto.html or
// 2026-12-26-launches.html. Files with no title or no items stay in inbox/ for a fix.
// Then run: node tools/import.mjs && node tools/build-data.mjs
import { readdirSync, readFileSync, copyFileSync, mkdirSync, unlinkSync } from "node:fs";
import { join } from "node:path";
import { TOPICS } from "./topics.mjs";
import { extractItems } from "./extract.mjs";

const inbox = "inbox";
mkdirSync(inbox, { recursive: true });

const files = readdirSync(inbox).filter((f) => f.endsWith(".html"));
if (!files.length) {
  console.log("inbox/ has no .html files. Name them <date>-<topic>.html, e.g. 2026-12-21-ai.html");
}

let added = 0;
for (const f of files) {
  const m = f.match(/^(\d{4}-\d{2}-\d{2})[-_](\w+)\.html$/i);
  if (!m) {
    console.log("skip (bad name):", f);
    continue;
  }
  const date = m[1];
  const day = new Date(`${date}T00:00:00Z`);
  if (Number.isNaN(day.getTime()) || day.toISOString().slice(0, 10) !== date) {
    console.log("skip (bad date):", f);
    continue;
  }
  const topic = m[2].toLowerCase();
  if (!TOPICS.includes(topic)) {
    console.log("skip (unknown topic):", f, "- topics:", TOPICS.join(", "));
    continue;
  }
  const html = readFileSync(join(inbox, f), "utf8");
  const title = (html.match(/<title>([^<]*)<\/title>/i) || [])[1];
  if (!title || !title.trim()) {
    console.log("skip (missing <title>):", f);
    continue;
  }
  if (!extractItems(html, { topic, date }).length) {
    console.log("skip (no news items found):", f);
    continue;
  }
  mkdirSync(join("raw", topic), { recursive: true });
  const dest = join("raw", topic, `${date}.html`);
  copyFileSync(join(inbox, f), dest);
  unlinkSync(join(inbox, f));
  added++;
  console.log("added", dest);
}
console.log(added ? `${added} file(s) added. Run node tools/build-data.mjs next.` : "nothing added.");
