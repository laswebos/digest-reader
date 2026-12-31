#!/usr/bin/env node
// Build the digest sources HTML page from the source lists.
// Reads:  sources/<key>.txt
// Writes: docs/sources/digest-sources.html

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const SRC = path.join(ROOT, 'sources');
const OUT = path.join(ROOT, 'docs', 'sources', 'digest-sources.html');

const UPDATED = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Dubai',
  day: 'numeric',
  month: 'long',
  year: 'numeric',
}).format(new Date());

const NAMES = [
  ['ai', 'AI coding digest'],
  ['models', 'AI models and offers digest'],
  ['tech', 'Tech news digest'],
  ['finance', 'Finance digest'],
  ['investments', 'Investments digest'],
  ['crypto', 'Crypto digest'],
  ['algo', 'Algo trading digest'],
  ['hardware', 'My hardware digest'],
  ['ht', 'HT project digest'],
  ['launches', 'Startups and product launches digest'],
];

const LINK_RE = /\[([^\]]+)\]\((https?:\/\/[^)]+)\)/g;
const RSS_RE = /(rss|feed)\s*:?\s*$/i;

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;');
}

function parse(file) {
  const txt = fs.readFileSync(file, 'utf8').replace(/^\uFEFF/, '').replace(/\r/g, '');
  const secs = [];
  let cur = null;
  for (const line of txt.split('\n')) {
    if (line.startsWith('## ')) {
      const h = line.slice(3).trim();
      if (h.toLowerCase().startsWith('digest rules')) {
        cur = null;
        continue;
      }
      cur = { title: h, items: [] };
      secs.push(cur);
      continue;
    }
    if (cur === null) continue;
    if (!line.startsWith('- ')) continue;
    const all = [...line.matchAll(LINK_RE)];
    const links = [];
    let prev = 2;
    for (const m of all) {
      const seg = line.slice(prev, m.index);
      prev = m.index + m[0].length;
      // A link labelled RSS or Feed is a feed for the item above, not a source item.
      if (RSS_RE.test(seg)) continue;
      links.push([m[1], m[2]]);
    }
    if (!links.length) continue;
    const before = line.slice(2).split('[')[0].trim();
    let desc = line.includes('—') ? line.slice(line.indexOf('—') + 1).trim() : '';
    desc = desc.replace(LINK_RE, '$1');
    links.forEach(([label, url], i) => {
      let name = label;
      if (i === 0 && before && before.endsWith(':')) name = before.slice(0, -1).trim();
      cur.items.push([name || label, url, label, i === 0 ? desc : '']);
    });
  }
  return secs.filter((s) => s.items.length);
}

const digests = NAMES.map(([key, name]) => {
  const secs = parse(path.join(SRC, `${key}.txt`));
  return [key, name, secs, secs.reduce((n, s) => n + s.items.length, 0)];
});

const E = escapeHtml;

const nav = digests.map(([key, name, secs, n]) => {
  const subs = secs
    .map((s, i) => `<li><a href="#${key}-${i + 1}">${E(s.title)}</a> <span class="count">${s.items.length}</span></li>`)
    .join('');
  return `<li><a href="#${key}">${E(name)}</a> <span class="count">${n}</span><ul class="sub">${subs}</ul></li>`;
});

const CSS =
  ':root{--bg:#f7f7f5;--card:#fff;--ink:#1c1c1a;--muted:#6b6b66;--line:#e4e4df;--accent:#1f6f4a}' +
  '@media(prefers-color-scheme:dark){:root{--bg:#151513;--card:#1e1e1b;--ink:#ecece7;--muted:#9a9a93;--line:#33332e;--accent:#6fc79a}}' +
  '*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Arial,sans-serif}' +
  'header{padding:32px 20px 8px;max-width:900px;margin:0 auto}h1{margin:0 0 4px;font-size:28px}header p{margin:0;color:var(--muted)}' +
  'main{max-width:900px;margin:0 auto;padding:8px 20px 60px}a{color:var(--accent);text-decoration:none}a:hover{text-decoration:underline}' +
  '.nav{background:var(--card);border:1px solid var(--line);border-radius:10px;padding:16px 20px;margin:20px 0 32px}' +
  '.nav>ul{columns:2;column-gap:32px}.nav ul{list-style:none;margin:0;padding:0}.nav>ul>li{break-inside:avoid;margin-bottom:14px;font-weight:600}' +
  '.nav .sub{margin:4px 0 0;font-weight:400;font-size:14px}.nav .sub li{margin:2px 0}.count{color:var(--muted);font-weight:400;font-size:12px}' +
  '.digest{background:var(--card);border:1px solid var(--line);border-radius:10px;padding:20px 24px;margin:0 0 24px}' +
  '.digest h2{margin:0 0 4px;font-size:22px}.digest>.meta{margin:0 0 12px;color:var(--muted);font-size:14px}' +
  '.section{margin:18px 0 0}.section h3{margin:0 0 8px;font-size:17px;padding-bottom:4px;border-bottom:1px solid var(--line)}' +
  '.section ul{list-style:none;margin:0;padding:0}.section li{padding:6px 0;border-bottom:1px dotted var(--line)}.section li:last-child{border-bottom:0}' +
  '.desc{display:block;color:var(--muted);font-size:14px;margin-top:1px}.url{color:var(--muted);font-size:12px;margin-left:6px;word-break:break-all}' +
  '.back{font-size:13px}footer{max-width:900px;margin:0 auto;padding:0 20px 40px;color:var(--muted);font-size:13px}' +
  '@media(max-width:640px){.nav>ul{columns:1}}';

const out = [
  '<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Digest sources</title>',
  `<style>${CSS}</style></head><body>`,
  `<header><h1>Digest sources</h1><p>Every source I check for your digests. Tap a digest to see its sections and links. Updated ${UPDATED}.</p></header>`,
  `<main><nav class="nav" aria-label="Digests"><ul>${nav.join('')}</ul></nav>`,
];

for (const [key, name, secs, n] of digests) {
  out.push(`<section class="digest" id="${key}"><h2>${E(name)}</h2><p class="meta">${n} sources in ${secs.length} sections</p>`);
  secs.forEach((s, i) => {
    out.push(`<div class="section" id="${key}-${i + 1}"><h3>${E(s.title)}</h3><ul>`);
    for (const [nm, url, label, desc] of s.items) {
      const d = desc ? `<span class="desc">${E(desc)}</span>` : '';
      const show = label && label !== nm && !label.startsWith('http') ? label : '';
      const span = show ? `<span class="url">${E(show)}</span>` : '';
      out.push(`<li><a href="${E(url)}" target="_blank" rel="noopener">${E(nm)}</a>${span}${d}</li>`);
    }
    out.push('</ul></div>');
  });
  out.push('<p class="back"><a href="#top">Back to top</a></p></section>');
}

const total = digests.reduce((n, d) => n + d[3], 0);
out.push(`</main><footer>${total} sources across ${digests.length} digests. Built from the source lists in laswebos/digest-reader.</footer></body></html>`);

fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, out.join('\n').replace('<body>', '<body id="top">'), 'utf8');

console.log('ok', total);
for (const [, name, secs, n] of digests) console.log(name, n, secs.length);
