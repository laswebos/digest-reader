// Show the newest day already imported for each topic, and warn about a late weekly, monthly or
// yearly digest.
import { readdirSync, readFileSync, existsSync } from "node:fs";
import { TOPIC_DEFS } from "./topics.mjs";

const have = new Map();

for (const t of TOPIC_DEFS) {
  let files = [];
  try {
    files = readdirSync(`raw/${t.id}`).filter((f) => /^\d{4}-\d{2}-\d{2}\.html$/.test(f)).sort();
  } catch {}
  have.set(t.id, new Set(files.map((f) => f.slice(0, 10))));
  console.log(`${t.id.padEnd(9)} ${files.length} file(s), newest ${files.length ? files[files.length - 1].slice(0, 10) : "-"}`);
}

const index = existsSync("public/data/index.json") ? JSON.parse(readFileSync("public/data/index.json", "utf8")) : { days: {} };
const days = Object.keys(index.days || {}).sort();
console.log(`\nsite index: ${days.length} day(s), ${days[0] || "-"} to ${days[days.length - 1] || "-"}`);
console.log("already imported:", TOPIC_DEFS.map((t) => `\n  ${t.id}: ${[...have.get(t.id)].join(" ")}`).join(""));

// Weekly digests: launches on Saturday (day 6), review on Sunday (day 0). Dates from docs/daily.md.
const WEEKLY = [
  { id: "launches", day: 6, first: "2026-12-26" },
  { id: "review", day: 0, first: "2026-12-27" },
];
// Calendar reviews: monthly on the 1st of the next month, yearly on 1 January of the next year.
// The first issue of each is for December 2026 / 2026, dated 2027-01-01.
const CALENDAR = [
  { id: "monthly", first: "2027-01-01" },
  { id: "yearly", first: "2027-01-01" },
];
// A monthly or yearly issue is late when its 1st is more than this many days past.
const GRACE_DAYS = 3;
const dubaiNow = new Date(Date.now() + 4 * 3600 * 1000);
const today = dubaiNow.toISOString().slice(0, 10);
const warnings = [];
for (const w of WEEKLY) {
  if (!TOPIC_DEFS.some((t) => t.id === w.id && t.weekly)) continue;
  const back = (dubaiNow.getUTCDay() - w.day + 7) % 7;
  const due = new Date(dubaiNow);
  due.setUTCDate(due.getUTCDate() - back);
  const expected = due.toISOString().slice(0, 10);
  if (expected < w.first) continue;
  const newest = [...have.get(w.id)].sort().pop() || "";
  if (newest < expected) warnings.push(`WARNING: weekly ${w.id} digest for ${expected} is not imported yet (newest: ${newest || "none"}).`);
}
for (const c of CALENDAR) {
  if (!TOPIC_DEFS.some((t) => t.id === c.id && (t.monthly || t.yearly))) continue;
  // The issue due on the 1st of this month: monthly covers last month, yearly covers last year.
  const expected = c.id === "yearly" ? `${today.slice(0, 4)}-01-01` : `${today.slice(0, 7)}-01`;
  if (expected < c.first) continue;
  const due = new Date(`${expected}T00:00:00Z`);
  if (dubaiNow - due <= GRACE_DAYS * 86400000) continue;
  const newest = [...have.get(c.id)].sort().pop() || "";
  if (newest < expected) warnings.push(`WARNING: ${c.id} digest for ${expected} is late (newest: ${newest || "none"}).`);
}
if (warnings.length) console.log("\n" + warnings.join("\n") + `\n(Today in Dubai: ${today})`);
