// Download staged Drive files listed in staged.tsv (dest<TAB>url).
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname } from "node:path";

const rows = readFileSync("staged.tsv", "utf8").trim().split("\n").filter(Boolean);
let ok = 0,
  bad = 0;
for (const row of rows) {
  const [dest, url] = row.split("\t");
  if (!dest || !url) continue;
  mkdirSync(dirname(dest), { recursive: true });
  const res = await fetch(url);
  const buf = Buffer.from(await res.arrayBuffer());
  if (res.ok && buf.length > 500 && buf.toString("utf8", 0, 200).toLowerCase().includes("html")) {
    writeFileSync(dest, buf);
    ok++;
  } else {
    console.log("FAIL", dest, res.status, buf.length);
    bad++;
  }
}
console.log("downloaded", ok, "failed", bad);
