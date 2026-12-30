// Topic list for the tools, read from public/assets/topics.js so the site and the tools share one source.
import { readFileSync } from "node:fs";

const src = readFileSync(new URL("../public/assets/topics.js", import.meta.url), "utf8");
export const TOPIC_DEFS = [...src.matchAll(/\{[^{}]*\}/g)]
  .map((m) => m[0])
  .filter((s) => /\bid:\s*"/.test(s))
  .map((s) => ({
    id: (s.match(/\bid:\s*"([a-z0-9-]+)"/) || [])[1],
    label: (s.match(/\blabel:\s*"([^"]*)"/) || [])[1] || "",
    weekly: /\bweekly:\s*true\b/.test(s),
    monthly: /\bmonthly:\s*true\b/.test(s),
    yearly: /\byearly:\s*true\b/.test(s),
    description: (s.match(/\bdescription:\s*"([^"]*)"/) || [])[1] || "",
  }))
  .filter((t) => t.id);
export const TOPICS = TOPIC_DEFS.map((t) => t.id);
if (!TOPICS.length) throw new Error("No topic ids found in public/assets/topics.js");
