#!/usr/bin/env node
// Build the source history HTML page from sources/source-history.tsv.
//
// Reads:  sources/source-history.tsv
// Writes: docs/sources/digest-sources-history.html
//
// TSV columns: date (YYYY-MM-DD), digest key, digest name, section, source name, url, note
// Newest date first on the page.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const TSV = path.join(ROOT, 'sources', 'source-history.tsv');
const OUT = path.join(ROOT, 'docs', 'sources', 'digest-sources-history.html');

const ORDER = ['ai', 'models', 'tech', 'finance', 'investments', 'crypto', 'algo', 'hardware', 'ht', 'launches'];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;');
}

const E = escapeHtml;

const lines = fs.readFileSync(TSV, 'utf8').replace(/^\uFEFF/, '').replace(/\r/g, '').split('\n');
lines.shift(); // header

const rows = [];
for (const line of lines) {
  if (!line.trim()) continue;
  const parts = line.split('\t');
  while (parts.length < 7) parts.push('');
  const [date, key, digest, section, name, url, note] = parts;
  rows.push({ date, key, digest, section, name, url, note, pos: rows.length });
}

const orderIndex = (key) => {
  const i = ORDER.indexOf(key);
  return i === -1 ? 0 : i;
};

// Newest date first. Inside a date keep digest order and section order as in the list.
rows.sort((a, b) => {
  if (a.date !== b.date) return a.date < b.date ? 1 : -1;
  const ka = orderIndex(a.key);
  const kb = orderIndex(b.key);
  if (ka !== kb) return ka - kb;
  return a.pos - b.pos;
});

const byDate = new Map();
for (const r of rows) {
  if (!byDate.has(r.date)) byDate.set(r.date, []);
  byDate.get(r.date).push(r);
}

const total = rows.length;

function pretty(d) {
  const [y, m, dd] = d.split('-');
  return `${parseInt(dd, 10)} ${MONTHS[parseInt(m, 10) - 1]} ${y}`;
}

const style =
  ':root{--bg:#f7f7f5;--card:#fff;--ink:#1c1c1a;--muted:#6b6b66;--line:#e4e4df;--accent:#1f6f4a}' +
  '@media(prefers-color-scheme:dark){:root{--bg:#151513;--card:#1e1e1b;--ink:#ecece7;--muted:#9a9a93;--line:#33332e;--accent:#6fc79a}}' +
  '*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Arial,sans-serif}' +
  'header{padding:32px 20px 8px;max-width:1000px;margin:0 auto}h1{margin:0 0 4px;font-size:28px}header p{margin:0;color:var(--muted)}' +
  'main{max-width:1000px;margin:0 auto;padding:8px 20px 60px}a{color:var(--accent);text-decoration:none}a:hover{text-decoration:underline}' +
  '.day{background:var(--card);border:1px solid var(--line);border-radius:10px;padding:16px 20px;margin:0 0 20px}' +
  '.day h2{margin:0 0 8px;font-size:20px}table{width:100%;border-collapse:collapse;font-size:14px}' +
  'th{text-align:left;color:var(--muted);font-weight:600;padding:6px 8px;border-bottom:1px solid var(--line)}' +
  'td{padding:6px 8px;border-bottom:1px dotted var(--line);vertical-align:top}tr:last-child td{border-bottom:0}' +
  '.digest{white-space:nowrap;font-weight:600}.sec{color:var(--muted)}.note{color:var(--muted);font-size:13px}' +
  'footer{max-width:1000px;margin:0 auto;padding:0 20px 40px;color:var(--muted);font-size:13px}';

const updated = rows.length ? pretty(rows[0].date) : '';

const out = [
  '<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">',
  '<title>Digest sources history</title>',
  `<style>${style}</style></head><body id="top">`,
  `<header><h1>Digest sources history</h1><p>Every source added to a digest list, newest first. Each row names the digest, the section and the source it came from. Updated ${updated}.</p></header>`,
  '<main>',
];

for (const [d, items] of byDate) {
  out.push(`<section class="day"><h2>${pretty(d)}</h2><table><thead><tr><th>Digest</th><th>Section</th><th>Source</th><th>Note</th></tr></thead><tbody>`);
  for (const r of items) {
    const nm = E(r.name);
    const src = r.url ? `<a href="${E(r.url)}" target="_blank" rel="noopener">${nm}</a>` : nm;
    out.push(`<tr><td class="digest">${E(r.digest)}</td><td class="sec">${E(r.section)}</td><td>${src}</td><td class="note">${E(r.note)}</td></tr>`);
  }
  out.push('</tbody></table></section>');
}

out.push(`</main><footer>${total} sources in total across ${byDate.size} dates. Built from the source lists in laswebos/digest-reader.</footer></body></html>`);

fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, out.join('\n'), 'utf8');

console.log('ok', total, 'rows,', byDate.size, 'dates ->', OUT);
