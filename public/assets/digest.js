// Digest view: load one digest HTML file, keep it intact, add an icon before each item heading.
import { TOPICS, topicLabel } from "./topics.js";
import { getItems, updateItems, itemKey } from "./store.js";
import { openTagDialog, escapeHtml } from "./ui.js";
import { findItemInfos, catList, catClass } from "./items.js";
import { relatedInner, onRelatedChange, loadRelated, initRelatedSwitch } from "./related.js";

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const params = new URLSearchParams(location.search);
let topic = (params.get("topic") || "").toLowerCase();
let date = params.get("date") || "";
const focusIndex = params.get("i");

const frame = document.getElementById("frame");
const topicbar = document.getElementById("topicbar");
const datebar = document.getElementById("datebar");
const notice = document.getElementById("notice");

let index = null;
let selected = [];
let headings = [];
// The "Also in" line under each heading, and the item index it belongs to.
const relLines = [];

function paintFrameRelated() {
  for (const { el, idx } of relLines) {
    if (!el.isConnected) continue;
    const html = relatedInner(topic, date, idx, true);
    el.hidden = !html;
    el.innerHTML = html;
    if (!html) continue;
    for (const a of el.querySelectorAll("a")) {
      a.href = new URL(a.getAttribute("href"), location.origin).href;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
    }
  }
  resize();
}

// The style block that digest files carry themselves since 20 December 2026. A digest file with
// no style block of its own (some thin backfill pages) gets these rules here, so every page has
// the same font, width, padding, colours and dark mode. A file with its own style keeps it.
const SHARED_CSS = `
  body{font:16px/1.55 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;max-width:760px;margin:24px auto;padding:0 16px;color:#1b1f24;background:#fff}
  a{color:#0b62d6}
  h1{font-size:26px;line-height:1.2;margin:.2em 0 .6em}
  h2{font-size:20px;margin:1.4em 0 .4em}
  p{margin:.5em 0}
  code{font-size:.95em}
  @media (prefers-color-scheme: dark){
    body{background:#111417;color:#dde3e8}
    a{color:#7ab3ff}
  }
`;

const FRAME_CSS = `
  .dg-btn{
    display:inline-flex;align-items:center;justify-content:center;
    width:20px;height:20px;margin-right:.4em;
    border:1px solid #c3cbd4;border-radius:5px;background:#fff;color:#5c6672;
    font:600 12px/1 system-ui,sans-serif;cursor:pointer;vertical-align:middle;padding:0;
    -webkit-appearance:none;appearance:none;position:relative;top:-1px;
  }
  .dg-btn:hover{border-color:#0b62d6;color:#0b62d6}
  .dg-btn.is-on{background:#e6f4ec;border-color:#0f7b47;color:#0f7b47}
  .dg-badge{
    display:inline-block;margin-left:.5em;font:600 11px/1.6 ui-monospace,SFMono-Regular,Menlo,monospace;
    padding:0 6px;border-radius:4px;background:#e8f0fe;color:#0b62d6;vertical-align:middle;white-space:nowrap;
  }
  .dg-badge.dg-topic{background:#e6f4ec;color:#0f7b47;margin-left:.45em}
  .dg-badge+.dg-badge{margin-left:.25em}
  .dg-cat{
    display:inline-block;margin-left:.5em;font:600 11px/1.6 ui-monospace,SFMono-Regular,Menlo,monospace;
    padding:0 6px;border-radius:4px;background:#eef1f4;color:#5c6672;vertical-align:middle;white-space:nowrap;
  }
  .dg-cat.dg-gc{background:#e6f4ec;color:#0f7b47}
  .dg-cat.dg-red{background:#fdeaea;color:#a01818}
  .dg-cat.dg-orange{background:#ffedd6;color:#9a4f00}
  .dg-cat.dg-violet{background:#efe8fd;color:#5b21b6}
  .dg-cat.dg-teal{background:#e0f4f0;color:#0e6e66}
  .dg-cat.dg-pink{background:#fbe8fb;color:#a21caf}
  .dg-cat.dg-def{background:#eef1f4;color:#5c6672}
  @media (prefers-color-scheme: dark){
    .dg-cat{background:#242b33;color:#aab4bf}
    .dg-cat.dg-gc{background:#12331f;color:#7fd6a0}
    .dg-cat.dg-red{background:#3a1616;color:#f0a3a3}
    .dg-cat.dg-orange{background:#3a2410;color:#f5b36b}
    .dg-cat.dg-violet{background:#2a1f45;color:#c3a6ff}
    .dg-cat.dg-teal{background:#10302c;color:#66d4c6}
    .dg-cat.dg-pink{background:#3a1738;color:#f0a6e8}
    .dg-cat.dg-def{background:#242b33;color:#aab4bf}
  }
  .dg-focus{background:#fff5c2;box-shadow:0 0 0 4px #fff5c2;border-radius:4px}
  .dg-related{margin:.15em 0 .7em;font:13px/1.5 system-ui,sans-serif;color:#5c6672}
  .dg-related a{color:#0b62d6;text-decoration:none}
  .dg-related a:hover{text-decoration:underline}
  .dg-related .src{color:#7a838e}
`;

function renderBars() {
  const days = Object.keys(index.days).sort();
  const dayTopics = index.days[date] || [];
  const barTopics = TOPICS.filter((t) => dayTopics.includes(t.id));
  topicbar.innerHTML = barTopics
    .map((t) => `<a class="pill ${t.id === topic ? "on" : ""}" href="/digest.html?date=${date}&topic=${t.id}">${t.label}</a>`)
    .join("");

  // Step through the dates of this topic only, so weekly digests do not jump to other topics.
  const topicDays = days.filter((d) => index.days[d].includes(topic));
  const i = topicDays.indexOf(date);
  const prev = topicDays[i - 1];
  const next = topicDays[i + 1];
  datebar.innerHTML = `
    <button class="pill" id="prev" ${prev ? "" : "disabled"}>&larr; ${prev ? dateText(topic, prev) : "No earlier digest"}</button>
    <strong style="font-size:15px">${dateText(topic, date)}</strong>
    <button class="pill" id="next" ${next ? "" : "disabled"}>${next ? dateText(topic, next) : "No later digest"} &rarr;</button>
    <a class="pill" href="/data/md/${topic}/${date}.md" download title="Download this digest as Markdown">Markdown</a>
    <a class="pill" href="/data/json/${topic}/${date}.json" download title="Download this digest as JSON">JSON</a>
    <a class="pill" href="/days.html" style="margin-left:auto">All days</a>`;
  const go = (d) => {
    if (d) location.href = `/digest.html?date=${d}&topic=${topic}`;
  };
  document.getElementById("prev").addEventListener("click", () => go(prev));
  document.getElementById("next").addEventListener("click", () => go(next));
}

function dateLabel(iso) {
  const [y, m, d] = iso.split("-").map(Number);
  const MO = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return `${d} ${MO[m - 1]} ${y}`;
}

// The period of a monthly or yearly review, or an empty string for other topics.
function issuePeriod(topicId, iso) {
  const def = TOPICS.find((t) => t.id === topicId) || {};
  if (def.monthly) {
    const [y, m] = iso.split("-").map(Number);
    let ny = y;
    let nm = m - 1;
    if (nm < 1) {
      nm = 12;
      ny -= 1;
    }
    return `${MONTHS[nm - 1]} ${ny}`;
  }
  if (def.yearly) return String(Number(iso.slice(0, 4)) - 1);
  return "";
}

function dateText(topicId, iso) {
  return issuePeriod(topicId, iso) || dateLabel(iso);
}

function itemState(key) {
  return selected.find((s) => s.key === key);
}

function paintHeading(el) {
  const key = el.dataset.dgKey;
  const saved = itemState(key);
  const btn = el.querySelector(".dg-btn");
  btn.classList.toggle("is-on", Boolean(saved));
  btn.textContent = saved ? "\u2713" : "+";
  btn.title = saved ? "Selected — click to change tags or remove" : "Add to selected";
  btn.setAttribute("aria-label", btn.title);
  el.querySelectorAll(".dg-badge").forEach((b) => b.remove());
  if (saved) {
    const badges = [
      `<span class="dg-badge dg-topic">[${escapeHtml(saved.topic)}]</span>`,
      ...(saved.tags || []).map((t) => `<span class="dg-badge">#${escapeHtml(t)}</span>`),
    ];
    el.insertAdjacentHTML("beforeend", badges.join(""));
  }
}

async function onIconClick(el) {
  const key = el.dataset.dgKey;
  const saved = itemState(key);
  const result = await openTagDialog({
    items: selected,
    item: {
      title: el.dataset.dgTitle,
      sourceTopic: topic,
      topic: saved ? saved.topic : topic,
      tags: saved ? saved.tags : [],
      isAdded: Boolean(saved),
    },
  });
  if (result.action === "cancel") return;

  // Change the latest list from the server, not this page's copy, so another device's
  // changes made while this page was open are kept.
  const { items: next, saved: ok } = await updateItems((base) => {
    if (result.action === "remove") return base.filter((s) => s.key !== key);
    const found = base.find((s) => s.key === key);
    const cats = el.dataset.dgCats ? JSON.parse(el.dataset.dgCats) : [];
    const entry = {
      key,
      title: el.dataset.dgTitle,
      ...(cats.length ? { cat: cats[0], cats } : {}),
      topic: result.topic,
      tags: result.tags,
      sourceTopic: topic,
      date,
      addedAt: found ? found.addedAt : new Date().toISOString(),
    };
    return [...base.filter((s) => s.key !== key), entry];
  });
  selected = next;
  if (!ok) notice.innerHTML = `<div class="notice">Saved in this browser only. The server did not answer.</div>`;
  paintAll();
}

function paintAll() {
  headings.forEach(paintHeading);
}

function decorate() {
  const doc = frame.contentDocument;
  if (!doc || !doc.body) return;

  // Only a style that came with the digest file counts. The frame style below is marked with a
  // data attribute, so it is not mistaken for a page style.
  if (!doc.querySelector("head style:not([data-dg]), head link[rel='stylesheet']")) {
    const shared = doc.createElement("style");
    shared.textContent = SHARED_CSS;
    doc.head.insertBefore(shared, doc.head.firstChild);
  }

  const style = doc.createElement("style");
  style.dataset.dg = "1";
  style.textContent = FRAME_CSS;
  doc.head.appendChild(style);

  // The page header above the frame already shows the topic and the date. Hide an h1 in the frame
  // when it repeats that title, so the date is not shown twice.
  const h1 = doc.querySelector("h1");
  if (h1) {
    const norm = (s) => String(s || "").replace(/\s+/g, " ").trim().toLowerCase();
    if (norm(h1.textContent) === norm(document.title)) h1.hidden = true;
  }

  const infos = findItemInfos(doc, { topic, date });
  headings = infos.map((it) => it.el);
  const itemEls = new Set(headings);
  // A section heading with a number, such as "1. Echo Show 5 (cronos)": hide the number.
  doc.querySelectorAll("h2, h3").forEach((h) => {
    if (itemEls.has(h)) return;
    const t = h.textContent.trim();
    if (/^\d+[.)]\s+/.test(t)) h.textContent = t.replace(/^\d+[.)]\s+/, "");
  });
  relLines.length = 0;
  infos.forEach((info, i) => {
    const el = info.el;
    if (el.dataset.dgReady) return;
    el.dataset.dgReady = "1";
    el.dataset.dgKey = itemKey(topic, date, i);
    el.dataset.dgTitle = info.display;
    const cats = catList(info);
    if (cats.length) el.dataset.dgCats = JSON.stringify(cats);
    el.id = `dg-item-${i}`;
    // Show the title without its number. Add "Section > " only when the section has no
    // heading of its own in the digest. The source HTML stays as it is.
    if (/^H[1-3]$/.test(el.tagName)) {
      el.textContent = info.digest;
      for (const label of cats) {
        const badge = doc.createElement("span");
        badge.className = `dg-cat dg-${catClass(label).replace(/^cat-/, "")}`;
        badge.textContent = label;
        el.appendChild(badge);
      }
    } else {
      const strong = el.querySelector("strong");
      if (strong) strong.textContent = info.digest;
      else {
        // A link-only paragraph: hide a leading number such as "1. " and keep the body.
        for (const n of el.childNodes) {
          if (n.nodeType === 3) {
            if (!n.nodeValue.trim()) continue;
            n.nodeValue = n.nodeValue.replace(/^\s*\d+[.)]\s+/, "");
            break;
          }
          if (n.nodeType === 1) break;
        }
      }
    }
    const btn = doc.createElement("button");
    btn.type = "button";
    btn.className = "dg-btn";
    btn.textContent = "+";
    btn.addEventListener("click", () => onIconClick(el));
    el.prepend(btn);
    // Other digests with the same story, right under the title.
    const rel = doc.createElement("p");
    rel.className = "dg-related";
    rel.hidden = true;
    el.insertAdjacentElement("afterend", rel);
    relLines.push({ el: rel, idx: i });
  });
  paintAll();
  paintFrameRelated();
  resize();

  // Source links open in a new tab. Many sites refuse to load inside a frame.
  // A GitHub trending link points at the repo root; open that day's list file instead,
  // because the repo page only lists the last 7 days.
  const dayList = `https://github.com/JackEasons/github-trending/blob/main/${date.slice(0, 4)}/${date}.md`;
  doc.querySelectorAll("a[href]").forEach((a) => {
    const href = a.getAttribute("href") || "";
    if (!/^https?:\/\//i.test(href)) return;
    if (/^\d{4}-\d{2}-\d{2}$/.test(date) && /^https?:\/\/github\.com\/JackEasons\/github-trending\/?(#.*)?$/i.test(href)) {
      a.href = dayList;
    }
    a.target = "_blank";
    a.rel = "noopener noreferrer";
  });
  if (!doc.documentElement.dataset.dgLinks) {
    doc.documentElement.dataset.dgLinks = "1";
    doc.addEventListener("click", (e) => {
      const a = e.target && e.target.closest ? e.target.closest("a[href]") : null;
      if (!a) return;
      const href = a.getAttribute("href") || "";
      if (!/^https?:\/\//i.test(href)) return;
      e.preventDefault();
      window.open(href, "_blank", "noopener,noreferrer");
    });
  }
}

// The needed height of the digest document, margins included.
// Use the body box, not scrollHeight: a short document reports the frame height.
function contentHeight(doc) {
  const body = doc.body;
  if (!body) return 0;
  const win = doc.defaultView;
  const mb = parseFloat(win.getComputedStyle(body).marginBottom) || 0;
  const bottom = (el) => el.getBoundingClientRect().bottom + (win.scrollY || 0);
  let h = bottom(body) + mb;
  const last = body.lastElementChild;
  if (last) h = Math.max(h, bottom(last) + mb);
  return Math.ceil(h) + 2;
}

// Size the frame to its content so the page scrolls, not the frame. Do it twice per call:
// a taller frame can remove the page scrollbar, which widens the frame and reflows the text.
let fitRunning = false;
function resize() {
  if (fitRunning) return;
  fitRunning = true;
  const step = () => {
    try {
      const doc = frame.contentDocument;
      if (!doc || !doc.body) return;
      const h = contentHeight(doc);
      const now = Math.round(frame.getBoundingClientRect().height);
      if (h && Math.abs(h - now) > 1) frame.style.height = `${h}px`;
    } catch {
      /* ignore */
    }
  };
  step();
  requestAnimationFrame(() => {
    step();
    fitRunning = false;
  });
}

let frameRO = null;
let innerRO = null;
function watchFrame() {
  const doc = frame.contentDocument;
  const win = frame.contentWindow;
  if (!doc || !doc.body || !win) return;
  win.addEventListener("resize", resize);
  try {
    doc.fonts.ready.then(resize).catch(() => {});
  } catch {
    /* ignore */
  }
  doc.querySelectorAll("img").forEach((img) => {
    if (!img.complete) img.addEventListener("load", resize);
  });
  setTimeout(resize, 250);
  try {
    if (innerRO) innerRO.disconnect();
    innerRO = new ResizeObserver(() => resize());
    innerRO.observe(doc.body);
  } catch {
    /* ignore */
  }
}

// Scroll the page to the item named by ?i=N. The item lives inside the frame, so add the
// frame's own position on the page. Run again while the frame settles, unless the user scrolls.
let focusStop = false;
function stopFocusOnUser() {
  focusStop = true;
  ["wheel", "touchstart", "keydown", "mousedown"].forEach((t) => window.removeEventListener(t, stopFocusOnUser, true));
}
function scrollToFocus() {
  if (focusIndex === null || focusIndex === "") return;
  const idx = Number(focusIndex);
  if (!Number.isInteger(idx) || idx < 0) return;
  const target = headings[idx];
  if (!target) return;
  target.classList.add("dg-focus");
  const go = (smooth) => {
    if (focusStop || !target.isConnected) return;
    resize();
    const fr = frame.getBoundingClientRect();
    const y = fr.top + window.scrollY + target.getBoundingClientRect().top;
    window.scrollTo({ top: Math.max(0, y - 70), behavior: smooth ? "smooth" : "auto" });
  };
  ["wheel", "touchstart", "keydown", "mousedown"].forEach((t) =>
    window.addEventListener(t, stopFocusOnUser, { capture: true, passive: true })
  );
  requestAnimationFrame(() => go(true));
  [350, 800, 1400].forEach((ms) => setTimeout(() => go(true), ms));
}

async function main() {
  const res = await fetch("/data/index.json", { cache: "no-cache" });
  index = await res.json();
  const days = Object.keys(index.days).sort();
  if (!days.length) {
    notice.innerHTML = `<div class="notice">No digest files loaded yet.</div>`;
    return;
  }
  if (!date || !index.days[date]) date = days[days.length - 1];
  if (!topic || !index.days[date].includes(topic)) topic = index.days[date][0];

  const period = issuePeriod(topic, date);
  document.title = period ? `${topicLabel(topic)} — ${period}` : `${topicLabel(topic)} digest — ${dateLabel(date)}`;
  renderBars();

  selected = await getItems();

  const html = await fetch(`/data/${topic}/${date}.html`, { cache: "no-cache" }).then((r) => {
    if (!r.ok) throw new Error(r.status);
    return r.text();
  }).catch(() => null);

  if (!html) {
    notice.innerHTML = `<div class="notice">This digest file is missing: <code>data/${topic}/${date}.html</code>.</div>`;
    return;
  }

  frame.addEventListener("load", () => {
    decorate();
    watchFrame();
    scrollToFocus();
  });
  frame.srcdoc = html;
  window.addEventListener("resize", resize);
  // The frame width changes when the page scrollbar appears or goes away; size it again then.
  try {
    frameRO = new ResizeObserver(() => resize());
    frameRO.observe(frame);
  } catch {
    /* ignore */
  }
}
initRelatedSwitch();
onRelatedChange(paintFrameRelated);
loadRelated();
main();
