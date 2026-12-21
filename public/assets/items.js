// Shared digest item finder and title rules: used by the digest view, the archive search
// fallback, the Selected page and (with tools/extract.mjs) the search index build.
import { SECTION_OVERRIDES, SECTION_HEADINGS } from "./sections.js";

const NUMBERED = /^\d+[.)]\s+/;
// A heading that carries its section before the number: "World: 1. Title".
const INLINE_SECTION = /^([^:]{1,60}):\s*\d+[.)]\s+(.+)$/;

// Short section name: no "Part 1:" prefix, no parenthetical model notes, no end punctuation.
export function cleanSection(s) {
  return String(s || "")
    .replace(/^\s*part\s+\d+\s*[:.\-–—]\s*/i, "")
    .replace(/\s*\([^)]*\)/g, "")
    .replace(/[\s:.\-–—]+$/, "")
    .replace(/\s+/g, " ")
    .trim();
}

// Old-format pages (before 22 Dec 2026) put the category at the start of the title,
// as "Paper: ..." or "New model: ...". Only the closed list of a topic counts.
const CATEGORIES = {
  algo: ["Paper", "Study", "Test"],
  models: ["New model", "Price cut", "Price rise", "Free tier"],
  ai: ["Paper"],
};

// "Paper: Title" with the topic's own labels gives { cat: "Paper", title: "Title" }.
export function splitCategory(title, topic) {
  const list = CATEGORIES[topic] || [];
  for (const label of list) {
    const m = String(title || "").match(new RegExp(`^${label.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\s*:\\s*`, "i"));
    if (m) return { cat: label, title: title.slice(m[0].length).trim() };
  }
  return { cat: "", title };
}

// Splits a raw item heading into the section name (if the heading has one) and the title.
export function parseTitle(text) {
  const t = String(text || "").replace(/\s+/g, " ").trim();
  const m = t.match(INLINE_SECTION);
  if (m) return { section: cleanSection(m[1]), title: m[2].trim() };
  if (NUMBERED.test(t)) return { section: "", title: t.replace(NUMBERED, "").trim() };
  return { section: "", title: t };
}

export function displayTitle(title, section) {
  return section ? `${section} > ${title}` : title;
}

// The first child node that is not empty text. Same as leading whitespace in the HTML string.
function firstRealChild(el) {
  for (const n of el.childNodes) {
    if (n.nodeType === 3 && !n.nodeValue.trim()) continue;
    return n;
  }
  return null;
}

// True when the paragraph HTML starts with this tag, e.g. "<a " or "<strong".
function startsWithTag(el, tag) {
  const n = firstRealChild(el);
  return Boolean(n && n.nodeType === 1 && n.tagName === tag);
}

// The link that starts the paragraph, after an optional leading number ("1. <a ...>").
function leadingAnchor(el) {
  let afterNumber = false;
  for (const n of el.childNodes) {
    if (n.nodeType === 8) continue;
    if (n.nodeType === 3) {
      let v = n.nodeValue;
      if (!afterNumber) {
        if (!v.trim()) continue;
        const m = v.match(/^\s*\d+[.)]\s+/);
        if (m) {
          v = v.slice(m[0].length);
          afterNumber = true;
          if (!v.trim()) continue;
        }
      }
      if (!v.trim()) continue;
      return null;
    }
    if (n.nodeType === 1) return n.tagName === "A" ? n : null;
  }
  return null;
}

// All news items of a digest document with their section and display title.
// Returns [{ el, section, title, display, digest }].
// display is "Section > Title" (Selected, search, export).
// digest is the same, except that a section from a visible heading is left off (the heading shows it).
// opts: { topic, date } for manual section names.
export function findItemInfos(doc, opts = {}) {
  const body = doc.body;
  const text = (el) => el.textContent.replace(/\s+/g, " ").trim();
  const heads = [...body.querySelectorAll("h2, h3")];

  // New stricter HTML from 22 Dec 2026: h2 = section (h2.plain = service heading),
  // h3 = one news item with an optional number and an optional <span class="cat">.
  // Detect it by its markers, so old-style weekly files still use the old rules.
  const h3s = heads.filter((h) => h.tagName === "H3");
  const isNew =
    Boolean(body.querySelector("h2.plain, span.cat, p.note")) ||
    h3s.some((h) => !NUMBERED.test(text(h)));
  if (isNew) {
    const items = [];
    let section = "";
    for (const h of body.querySelectorAll("h1, h2, h3")) {
      if (h.tagName === "H2") {
        if (h.classList.contains("plain")) continue;
        section = cleanSection(text(h));
      } else if (h.tagName === "H3") {
        const catEl = [...h.querySelectorAll("span")].find((s) => s.classList.contains("cat"));
        const cat = catEl ? text(catEl) : "";
        const clone = h.cloneNode(true);
        [...clone.querySelectorAll("span")]
          .filter((s) => s.classList.contains("cat"))
          .forEach((s) => s.replaceWith(" "));
        const title = clone.textContent.replace(/\s+/g, " ").trim().replace(NUMBERED, "").trim();
        items.push({ el: h, section, title, cat, display: displayTitle(title, section), digest: title });
      }
    }
    return items;
  }

  const key = `${opts.topic || ""}/${opts.date || ""}`;
  const numberedHeads = heads.filter((h) => NUMBERED.test(text(h)) || INLINE_SECTION.test(text(h)));
  const headingsAsSections = SECTION_HEADINGS.includes(key);

  let els;
  let kind;
  if (numberedHeads.length && !headingsAsSections) {
    els = numberedHeads;
    kind = "head";
  } else {
    const ps = [...body.children].filter((el) => el.tagName === "P");
    const numberedPs = ps.filter((p) => NUMBERED.test(text(p)));
    // "- <strong>Title.</strong> body text"
    const bullets = ps.filter((p) => /^[-•–—]\s/.test(text(p)) && p.querySelector("strong"));
    // "<strong>Title.</strong> body text"  (skip the closing "Worth reading" notes)
    const strongPs = ps.filter((p) => {
      if (!startsWithTag(p, "STRONG")) return false;
      if (/^(worth reading|what to watch)/i.test(text(p))) return false;
      return text(p).length > 80;
    });
    // A paragraph that starts with a link, e.g. "<a href=...>Title</a> — body".
    const linkPs = ps.filter((p) => startsWithTag(p, "A") && text(p).length > 40);
    if (numberedPs.length) {
      els = numberedPs;
      kind = "p";
    } else if (bullets.length) {
      els = bullets;
      kind = "p";
    } else if (strongPs.length) {
      els = strongPs;
      kind = "p";
    } else if (linkPs.length >= 2) {
      els = linkPs;
      kind = "p";
    } else {
      const closing = /^(notes?|worth reading|what to watch next|watch next|nothing new|also noted|sources that failed)$/i;
      const open = heads.filter((h) => !closing.test(text(h)));
      const h2 = open.filter((h) => h.tagName === "H2");
      els = h2.length ? h2 : open.filter((h) => h.tagName === "H3");
      kind = "head";
    }
  }

  const itemSet = new Set(els);
  const items = els.map((el) => {
    if (kind === "head") {
      const parsed = parseTitle(text(el));
      let section = parsed.section;
      let fromHeading = false;
      if (!section) {
        // The nearest heading above this item that is not itself an item is its section.
        for (let j = heads.indexOf(el) - 1; j >= 0; j--) {
          if (itemSet.has(heads[j])) continue;
          const s = cleanSection(text(heads[j]).replace(NUMBERED, ""));
          if (s) {
            section = s;
            fromHeading = true;
            break;
          }
        }
      }
      const split = splitCategory(parsed.title, opts.topic);
      return makeInfo(el, section, split.title, fromHeading, split.cat);
    }
    const strong = el.querySelector("strong");
    const anchor = strong ? null : leadingAnchor(el);
    const rawTitle = strong
      ? text(strong)
      : anchor
        ? text(anchor)
        : text(el).replace(/^\s*[-•–—]\s*/, "");
    const parsed = parseTitle(rawTitle);
    let section = parsed.section;
    let fromHeading = false;
    if (!section) {
      for (let j = heads.length - 1; j >= 0; j--) {
        if (heads[j].compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING) {
          const s = cleanSection(text(heads[j]).replace(NUMBERED, ""));
          if (s) {
            section = s;
            fromHeading = true;
            break;
          }
        }
      }
    }
    const split = splitCategory(parsed.title, opts.topic);
    return makeInfo(el, section, split.title, fromHeading, split.cat);
  });

  const override = SECTION_OVERRIDES[key];
  if (Array.isArray(override)) {
    items.forEach((it, i) => {
      if (i < override.length && override[i] !== undefined) {
        const section = cleanSection(override[i]);
        Object.assign(it, makeInfo(it.el, section, it.title, false));
      }
    });
  }
  return items;
}

function makeInfo(el, section, title, fromHeading, cat = "") {
  return {
    el,
    section,
    title,
    cat,
    display: displayTitle(title, section),
    digest: section && !fromHeading ? displayTitle(title, section) : title,
  };
}

// The digest items, in digest order.
export function findItemElements(doc, opts = {}) {
  return findItemInfos(doc, opts).map((it) => it.el);
}

// The heading text of an item; for a paragraph item it is the bold lead, if any.
export function headingText(el) {
  const strong = el.tagName === "P" ? el.querySelector("strong") : null;
  if (strong) return strong.textContent.replace(/\s+/g, " ").trim();
  return el.textContent.replace(/^\s*[-•–—]\s*/, "").replace(/\s+/g, " ").trim();
}

const BLOCKS = new Set(["P", "LI", "DIV", "UL", "OL", "BLOCKQUOTE", "TR"]);
const HEADING = /^H[1-3]$/;

// Text of a node, with anchors kept as Markdown links.
function inlineMarkdown(node) {
  if (node.nodeType === 3) return (node.nodeValue || "").replace(/\s+/g, " ");
  if (node.nodeType !== 1) return "";
  if (node.tagName === "BR") return "\n";
  if (node.tagName === "A") {
    const label = node.textContent.replace(/\s+/g, " ").trim();
    const href = node.getAttribute("href") || "";
    if (!label) return "";
    return /^https?:\/\//i.test(href) ? `[${label}](${href})` : label;
  }
  const inner = [...node.childNodes].map(inlineMarkdown).join("");
  return BLOCKS.has(node.tagName) ? inner + "\n" : inner;
}

// Text of one element as Markdown. Links stay as links.
export function itemMarkdown(el) {
  if (!el) return "";
  return inlineMarkdown(el)
    .replace(/[ \t]+/g, " ")
    .replace(/ *\n */g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

// Full text of one item as Markdown. For a heading item, the text runs to the next heading.
export function itemText(el) {
  if (!el) return "";
  if (!HEADING.test(el.tagName)) return itemMarkdown(el);
  const parts = [];
  for (let node = el.nextElementSibling; node && !HEADING.test(node.tagName); node = node.nextElementSibling) {
    const md = itemMarkdown(node);
    if (md) parts.push(md);
  }
  return parts.join("\n\n") || itemMarkdown(el);
}
