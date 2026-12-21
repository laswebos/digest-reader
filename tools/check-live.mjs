// Compare the live site's data build with the local build after deploy.
// Usage: node tools/check-live.mjs [base-url]
import { readFileSync, existsSync } from "node:fs";

const base = (process.argv[2] || process.env.SITE_URL || "https://digest-reader.freebuff.site").replace(/\/+$/, "");
if (!existsSync("public/data/index.json")) {
  console.log("No local build. Run node tools/build-data.mjs first.");
  process.exit(1);
}
const local = JSON.parse(readFileSync("public/data/index.json", "utf8"));

try {
  const res = await fetch(`${base}/data/index.json?t=${Date.now()}`, { cache: "no-store" });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const live = await res.json();
  const days = Object.keys(live.days || {}).sort();
  const same = live.stamp === local.stamp;
  console.log(`live:  ${days.length} day(s), ${days[0] || "-"} to ${days[days.length - 1] || "-"}, stamp ${live.stamp}`);
  console.log(`local: ${Object.keys(local.days || {}).length} day(s), stamp ${local.stamp}`);
  if (same) {
    console.log("OK: the live site has this build.");
  } else {
    console.log("MISMATCH: the live site is not this build yet. Deploy again, then run this check.");
    process.exitCode = 1;
  }
} catch (e) {
  console.log(`Could not read the live index: ${e.message}`);
  process.exitCode = 1;
}
