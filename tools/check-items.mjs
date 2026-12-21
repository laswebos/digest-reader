// Report which elements the item finder would pick for every digest file.
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { TOPICS } from "./topics.mjs";

const strip = (s) => s.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();

function findItems(bodyHtml) {
  const heads = [];
  const re = /<(h[1-3])[^>]*>([\s\S]*?)<\/\1>/g;
  let m;
  while ((m = re.exec(bodyHtml))) heads.push({ tag: m[1].toUpperCase(), text: strip(m[2]) });
  const numbered = heads.filter((h) => /^\d+[.)]\s/.test(h.text));
  if (numbered.length) return { items: numbered, why: "1 numbered headings" };

  const ps = [];
  const pre = /<p[^>]*>([\s\S]*?)<\/p>/g;
  while ((m = pre.exec(bodyHtml))) {
    const inner = m[1];
    const text = strip(inner);
    ps.push({ inner, text });
  }
  const numberedP = ps.filter((p) => /^\d+[.)]\s/.test(p.text));
  if (numberedP.length) return { items: numberedP, why: "2 numbered paragraphs" };

  const bullets = ps.filter((p) => /^[-•–—]\s/.test(p.text) && /<strong/i.test(p.inner.split("</strong>")[0] || ""));
  if (bullets.length) return { items: bullets, why: "3 bullet strong" };

  const strongP = ps.filter((p) => /^<strong/i.test(p.inner.trim()) && p.text.length > 80 && !/^(worth reading|what to watch)/i.test(p.text));
  if (strongP.length) return { items: strongP, why: "4 strong lead" };
  const links = ps.filter((p) => /^<a\s/i.test(p.inner.trim()) && p.text.length > 40);
  if (links.length >= 2) return { items: links, why: "4 leading link" };

  const h2 = heads.filter((h) => h.tag === "H2");
  if (h2.length) return { items: h2, why: "5 h2" };
  const h3 = heads.filter((h) => h.tag === "H3");
  if (h3.length) return { items: h3, why: "6 h3" };
  return { items: [], why: "none" };
}

let low = 0;
for (const t of TOPICS) {
  if (!existsSync(`raw/${t}`)) continue;
  for (const f of readdirSync(`raw/${t}`).sort()) {
    const html = readFileSync(`raw/${t}/${f}`, "utf8");
    const { items, why } = findItems(html.slice(html.indexOf("<body")));
    if (items.length < 3) low++;
    const first = items[0] ? items[0].text.slice(0, 42) : "";
    console.log(`${t}/${f} ${why} n=${items.length} "${first}"`);
  }
}
console.log("files with fewer than 3 items:", low);
