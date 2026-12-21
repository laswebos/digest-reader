// Read batch.txt lines: dest<TAB>key<TAB>date<TAB>signature  -> download to dest.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname } from "node:path";

const BASE =
  "https://temp.4d4f16c61d89ec64e760039c4ec50717.r2.cloudflarestorage.com/project_scope/ok_bkBnOA7zWt4E/pr_HH0KLGeox_X0/files/";
const lines = readFileSync("batch.txt", "utf8").trim().split("\n").filter(Boolean);
let ok = 0;
for (const line of lines) {
  const [dest, key, date, sig] = line.split(/\s+/);
  if (!sig) { console.log("SKIP", line); continue; }
  const url =
    `${BASE}${key}?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD` +
    `&X-Amz-Credential=7685aa30fee07632b83ea58979a398d0%2F20261220%2Fus-east-1%2Fs3%2Faws4_request` +
    `&X-Amz-Date=${date}&X-Amz-Expires=3600&X-Amz-Signature=${sig}&X-Amz-SignedHeaders=host&x-id=GetObject`;
  const res = await fetch(url);
  const buf = Buffer.from(await res.arrayBuffer());
  const head = buf.toString("utf8", 0, 300).toLowerCase();
  if (res.ok && buf.length > 500 && head.includes("<")) {
    mkdirSync(dirname(dest), { recursive: true });
    writeFileSync(dest, buf);
    ok++;
  } else {
    console.log("FAIL", dest, res.status, buf.length);
  }
}
console.log("ok", ok, "of", lines.length);
