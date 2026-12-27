import { readFileSync, readdirSync } from "node:fs";
const dir = process.argv[2], topic = process.argv[3];
const allowed = JSON.parse(process.argv[4]);
const files = readdirSync(dir).filter((f) => f.startsWith("2026-05")).sort();
const MON = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const stripTitle = (s) => s.replace(/<title>[^<]*<\/title>/, "<title>X</title>");
const refHead = stripTitle(readFileSync("raw/ai/2026-12-27.html", "utf8").match(/^<!doctype html>[\s\S]*?<body>/)[0]);
let problems = 0, items = 0, empty = [];
for (const f of files) {
  const html = readFileSync(`${dir}/${f}`, "utf8");
  const head = stripTitle(html.match(/^<!doctype html>[\s\S]*?<body>/)[0]);
  const h1 = (html.match(/<h1>([^<]*)<\/h1>/) || [])[1] || "";
  const title = (html.match(/<title>([^<]*)<\/title>/) || [])[1] || "";
  const d = f.slice(0, 10);
  const label = `${Number(d.slice(8, 10))} ${MON[Number(d.slice(5, 7)) - 1]} ${d.slice(0, 4)}`;
  if (head !== refHead) { console.log(`HEAD differs: ${f}`); problems++; }
  if (title !== h1) { console.log(`title != h1: ${f}`); problems++; }
  if (!h1.endsWith(`— ${label}`)) { console.log(`h1 date wrong: ${f} -> ${h1}`); problems++; }
  const cats = [...html.matchAll(/<span class="cat">([^<]*)<\/span>/g)].map((m) => m[1]);
  for (const c of cats) if (c !== "Game changer" && !allowed.includes(c)) { console.log(`bad cat ${c} in ${f}`); problems++; }
  if (new Set(cats.filter((c) => c === "Game changer")).size && cats.filter((c) => c === "Game changer").length > 2) { console.log(`too many GC in ${f}`); problems++; }
  const n = (html.match(/<h3>/g) || []).length;
  items += n;
  if (!n) {
    if (!/class="note"/.test(html)) { console.log(`no items and no note: ${f}`); problems++; }
    else empty.push(f.slice(0, 10));
  }
  for (const blk of html.split("<h3>").slice(1)) {
    if (!/<a href="https?:/.test(blk)) { console.log(`item without link: ${f}`); problems++; }
    if (!/Source: <a href=/.test(blk)) { console.log(`item without Source line: ${f}`); problems++; }
  }
}
console.log(`${topic}: ${files.length} files, ${items} items, ${problems} problems${empty.length ? ", note-only days: " + empty.join(" ") : ""}`);
process.exit(problems ? 1 : 0);
