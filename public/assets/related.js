// "Also in:" links for the Today page, the All days feed, the Archive search and the digest page.
// Two sets come from the build: related.json (more links, the default) and related-few.json
// (fewer links, less noise). A page shows a slot per item; this module fills the slots and
// refills them when the reader moves the switch.
import { escapeHtml } from "./ui.js";
import { topicLabel } from "./topics.js";
import { dateLabel } from "./export.js";

const KEY = "alsoInMode";
const sets = { all: {}, few: {} };
const listeners = new Set();
let mode = localStorage.getItem(KEY) === "few" ? "few" : "all";
let loading = null;

// The list for one item in the current mode.
export function relatedList(topic, date, idx) {
  return (sets[mode] || {})[`${topic}/${date}/${idx}`] || [];
}

// The "Also in:" text for one item, or an empty string.
export function relatedInner(topic, date, idx, withDate = false) {
  const list = relatedList(topic, date, idx);
  if (!list.length) return "";
  return `Also in: ${list
    .map(
      (r) =>
        `<span class="src">${escapeHtml(topicLabel(r.topic))}${withDate ? ` · ${dateLabel(r.date)}` : ""}</span> <a href="/digest.html?date=${r.date}&topic=${r.topic}&i=${r.idx}">${escapeHtml(
          r.title
        )}</a>`
    )
    .join(" · ")}`;
}

// Run a function after the links change, so a page that draws its own markup can redraw them.
export function onRelatedChange(fn) {
  listeners.add(fn);
}

// One slot for one item. The module fills it after the data loads.
export function relatedSlot(topic, date, idx, withDate = true) {
  return `<p class="related" data-also-in="${escapeHtml(`${topic}/${date}/${idx}`)}" data-with-date="${
    withDate ? "1" : "0"
  }" hidden></p>`;
}

// Fill every slot under root. Call it again after a page draws new markup.
export function fillRelated(root = document) {
  for (const el of root.querySelectorAll("[data-also-in]")) {
    const [topic, date, idx] = String(el.dataset.alsoIn).split("/");
    const html = relatedInner(topic, date, idx, el.dataset.withDate === "1");
    el.hidden = !html;
    el.innerHTML = html;
  }
  for (const fn of listeners) {
    try {
      fn();
    } catch {
      /* keep the other pages working */
    }
  }
}

export function loadRelated() {
  if (loading) return loading;
  const get = (file) =>
    fetch(file, { cache: "no-cache" })
      .then((r) => (r.ok ? r.json() : null))
      .catch(() => null);
  loading = Promise.all([get("/data/related.json"), get("/data/related-few.json")]).then(([all, few]) => {
    if (all && all.related) sets.all = all.related;
    if (few && few.related) sets.few = few.related;
    fillRelated();
  });
  return loading;
}

// The switch. It changes the links on the page at once and keeps the choice in this browser.
export function initRelatedSwitch() {
  const box = document.getElementById("also-in-switch");
  if (!box || box.dataset.ready) return;
  box.dataset.ready = "1";
  box.innerHTML = `<label class="also-in-switch"><input type="checkbox" id="also-in-few"${
    mode === "few" ? " checked" : ""
  } /> Fewer "Also in" links</label>`;
  box.hidden = false;
  box.querySelector("input").addEventListener("change", (e) => {
    mode = e.target.checked ? "few" : "all";
    localStorage.setItem(KEY, mode);
    fillRelated();
  });
}
