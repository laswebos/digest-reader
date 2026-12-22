// Finds the news items of a digest HTML string and turns their text into Markdown.
// Same rules as findItemInfos and itemText in public/assets/items.js.
import { readFileSync } from "node:fs";
import { SECTION_OVERRIDES, SECTION_HEADINGS } from "./sections.mjs";

const stripTags = (s) => s.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();

function decodeEntities(s) {
  return s
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)));
}

// Old-format pages (before 22 Dec 2026) put the category at the start of the title,
// as "Paper: ..." or "New model: ...". Only the closed list of a topic counts.
const CATEGORIES = {
  algo: ["Paper", "Study", "Test"],
  models: ["New model", "Price cut", "Price rise", "Free tier"],
  ai: ["Paper"],
};

function splitCategory(title, topic) {
  const list = CATEGORIES[topic] || [];
  for (const label of list) {
    const m = String(title || "").match(new RegExp(`^${label.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\s*:\\s*`, "i"));
    if (m) return { cat: label, title: title.slice(m[0].length).trim() };
  }
  return { cat: "", title };
}

const NUMBERED = /^\d+[.)]\s+/;
// A heading that carries its section before the number: "World: 1. Title".
const INLINE_SECTION = /^([^:]{1,60}):\s*\d+[.)]\s+(.+)$/;
const PLAIN_CLASS = /class\s*=\s*["'][^"']*\bplain\b[^"']*["']/i;

// New stricter HTML from 22 Dec 2026: h2 = section (h2.plain = service heading),
// h3 = one news item with an optional number and an optional <span class="cat">.
// Detect it by its markers, so old-style weekly files still use the old rules.
function isNewFormat(body, heads) {
  if (/<(?:h2|span|p)\b[^>]*class\s*=\s*["'][^"']*\b(?:plain|cat|note)\b/i.test(body)) return true;
  return heads.some((h) => h.tag === "H3" && !NUMBERED.test(h.text));
}

// Title and categories of one new-format h3. The number and the span.cat text are not part of
// the title. Every leading span.cat counts, in order: the type label, then maybe "Game changer".
function parseNewHeading(h) {
  const cats = [];
  const inner = h.inner.replace(/<span\b([^>]*)>([\s\S]*?)<\/span>/gi, (all, attrs, body) => {
    if (/\bclass\s*=\s*["'][^"']*\bcat\b/i.test(attrs)) {
      const label = decodeEntities(stripTags(body)).replace(/\s+/g, " ").trim();
      if (label) cats.push(label);
      return " ";
    }
    return all;
  });
  const title = decodeEntities(stripTags(inner)).replace(/\s+/g, " ").trim().replace(NUMBERED, "").trim();
  return { title, cats };
}

// Short section name: no "Part 1:" prefix, no parenthetical model notes, no end punctuation.
function cleanSection(s) {
  return String(s || "")
    .replace(/^\s*part\s+\d+\s*[:.\-–—]\s*/i, "")
    .replace(/\s*\([^)]*\)/g, "")
    .replace(/[\s:.\-–—]+$/, "")
    .replace(/\s+/g, " ")
    .trim();
}

function parseTitle(text) {
  const t = String(text || "").replace(/\s+/g, " ").trim();
  const m = t.match(INLINE_SECTION);
  if (m) return { section: cleanSection(m[1]), title: m[2].trim() };
  if (NUMBERED.test(t)) return { section: "", title: t.replace(NUMBERED, "").trim() };
  return { section: "", title: t };
}

const displayTitle = (title, section) => (section ? `${section} > ${title}` : title);

// Inline HTML as Markdown, with links kept as links. Same result as itemMarkdown in items.js.
function toMarkdown(inner) {
  let s = inner
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/(p|li|ul|ol|div|blockquote|h[1-6]|tr)>/gi, "\n")
    .replace(/<a\b[^>]*href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi, (all, href, label) => {
      const text = decodeEntities(stripTags(label));
      return text && /^https?:\/\//i.test(href) ? `[${text}](${href})` : text;
    })
    .replace(/<[^>]+>/g, "");
  return decodeEntities(s)
    .replace(/[ \t]+/g, " ")
    .replace(/ *\n */g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

// For a heading item, the body runs from the end of the heading to the next heading.
function headingBody(body, heads, i) {
  const cur = heads[i];
  let end = body.length;
  for (let j = i + 1; j < heads.length; j++) {
    if (heads[j].start >= cur.end) {
      end = heads[j].start;
      break;
    }
  }
  return toMarkdown(body.slice(cur.end, end)) || toMarkdown(cur.inner);
}

// Finds the news items of one digest file. Returns [{ title, section, text }].
// title is the display title: "Section > Title", or just the title with no number.
// opts: { topic, date } for manual section names.
export function extractItems(html, opts = {}) {
  const start = html.search(/<body[^>]*>/i);
  const body = start >= 0 ? html.slice(start) : html;

  const heads = [];
  const reH = /<(h[1-3])([^>]*)>([\s\S]*?)<\/\1>/gi;
  let m;
  while ((m = reH.exec(body))) {
    heads.push({
      tag: m[1].toUpperCase(),
      attrs: m[2],
      inner: m[3],
      text: stripTags(m[3]),
      start: m.index,
      end: m.index + m[0].length,
    });
  }
  const key = `${opts.topic || ""}/${opts.date || ""}`;

  if (isNewFormat(body, heads)) {
    let section = "";
    const items = [];
    heads.forEach((h, i) => {
      if (h.tag === "H2") {
        if (PLAIN_CLASS.test(h.attrs)) return;
        section = cleanSection(decodeEntities(h.text));
      } else if (h.tag === "H3") {
        const parsed = parseNewHeading(h);
        items.push({
          title: displayTitle(parsed.title, section),
          section,
          ...(parsed.cats.length ? { cat: parsed.cats[0], cats: parsed.cats } : {}),
          text: headingBody(body, heads, i),
        });
      }
    });
    return items;
  }

  const numberedHeads = heads.filter((h) => NUMBERED.test(h.text) || INLINE_SECTION.test(h.text));
  const headingsAsSections = SECTION_HEADINGS.includes(key);

  let items;
  if (numberedHeads.length && !headingsAsSections) {
    const itemSet = new Set(numberedHeads);
    items = numberedHeads.map((h) => {
      const parsed = parseTitle(decodeEntities(h.text));
      let section = parsed.section;
      if (!section) {
        // The nearest heading above this item that is not itself an item is its section.
        for (let j = heads.indexOf(h) - 1; j >= 0; j--) {
          if (heads[j].tag === "H1" || itemSet.has(heads[j])) continue;
          const s = cleanSection(decodeEntities(heads[j].text).replace(NUMBERED, ""));
          if (s) {
            section = s;
            break;
          }
        }
      }
      const split = splitCategory(parsed.title, opts.topic);
      return {
        title: displayTitle(split.title, section),
        section,
        ...(split.cat ? { cat: split.cat } : {}),
        text: headingBody(body, heads, heads.indexOf(h)),
      };
    });
  } else {
    const ps = [];
    const reP = /<p[^>]*>([\s\S]*?)<\/p>/gi;
    while ((m = reP.exec(body))) {
      ps.push({ inner: m[1], text: stripTags(m[1]), start: m.index });
    }
    // Section: the last heading above this paragraph.
    const sectionFor = (p) => {
      for (let j = heads.length - 1; j >= 0; j--) {
        if (heads[j].tag === "H1") continue;
        if (heads[j].start < p.start) {
          const s = cleanSection(decodeEntities(heads[j].text).replace(NUMBERED, ""));
          if (s) return s;
        }
      }
      return "";
    };
    const fromP = (p) => {
      const strong = p.inner.match(/<strong[^>]*>([\s\S]*?)<\/strong>/i);
      const lead = strong ? decodeEntities(stripTags(strong[1])) : "";
      // A paragraph with no bold lead: a link at the start is the title, after an optional "1. ".
      const first = p.inner.replace(/^\s*\d+[.)]\s+/, "").match(/^<a\b[^>]*>([\s\S]*?)<\/a>/i);
      const rawTitle = lead || (first ? decodeEntities(stripTags(first[1])) : "") || decodeEntities(p.text).replace(/^\s*[-•–—]\s*/, "");
      const parsed = parseTitle(rawTitle);
      const section = parsed.section || sectionFor(p);
      return { title: displayTitle(parsed.title, section), section, text: toMarkdown(p.inner) };
    };
    const numberedPs = ps.filter((p) => NUMBERED.test(p.text));
    if (numberedPs.length) {
      items = numberedPs.map(fromP);
    } else {
      const bullets = ps.filter((p) => /^[-•–—]\s/.test(p.text) && /<strong/i.test(p.inner));
      const strongPs = ps.filter(
        (p) => /^<strong/i.test(p.inner.trim()) && p.text.length > 80 && !/^(worth reading|what to watch)/i.test(p.text)
      );
      const linkPs = ps.filter((p) => /^<a\s/i.test(p.inner.trim()) && p.text.length > 40);
      if (bullets.length) items = bullets.map(fromP);
      else if (strongPs.length) items = strongPs.map(fromP);
      else if (linkPs.length >= 2) items = linkPs.map(fromP);
      else {
        const closing = /^(notes?|worth reading|what to watch next|watch next|nothing new|also noted|sources that failed)$/i;
        const open = heads.filter((h) => h.tag !== "H1" && !closing.test(decodeEntities(h.text).trim()));
        const h2 = open.filter((h) => h.tag === "H2");
        const picked = h2.length ? h2 : open.filter((h) => h.tag === "H3");
        items = picked.map((h) => {
          const parsed = parseTitle(decodeEntities(h.text));
          const split = splitCategory(parsed.title, opts.topic);
          return {
            title: displayTitle(split.title, ""),
            section: "",
            ...(split.cat ? { cat: split.cat } : {}),
            text: headingBody(body, heads, heads.indexOf(h)),
          };
        });
      }
    }
  }

  const override = SECTION_OVERRIDES[key];
  if (Array.isArray(override)) {
    items.forEach((it, i) => {
      if (i < override.length && override[i] !== undefined) {
        const plain = it.title.includes(" > ") ? it.title.slice(it.title.indexOf(" > ") + 3) : it.title;
        it.section = cleanSection(override[i]);
        it.title = displayTitle(plain, it.section);
      }
    });
  }
  return items;
}
