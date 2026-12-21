// Sources page: one row per site (link domain) with counts and health, from /data/sources.json.
import { escapeHtml } from "./ui.js";
import { topicLabel } from "./topics.js";
import { dateLabel } from "./export.js";

const HEALTH = {
  ok: { label: "OK", cls: "ok", note: "a link of this site was in the last check and did not fail" },
  blocked: { label: "Blocked for bots", cls: "warn", note: "the site refuses bots; a browser still opens it" },
  broken: { label: "Broken link", cls: "bad", note: "at least one link of this site failed the last check" },
  unchecked: { label: "Not checked", cls: "mute", note: "no link of this site has been checked yet" },
};
const ORDER = ["broken", "blocked", "unchecked", "ok"];

const notice = document.getElementById("notice");
const tiles = document.getElementById("tiles");
const rows = document.getElementById("source-rows");
const shown = document.getElementById("shown");
const search = document.getElementById("source-search");
const chips = document.getElementById("health-chips");

let data = null;
let filter = "all";
let query = "";

const tile = (n, label) => `<div class="tile"><strong>${n}</strong><span>${label}</span></div>`;
const when = (iso) => {
  if (!iso) return "never";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toISOString().replace("T", " ").slice(0, 16) + " UTC";
};
const badge = (health) => {
  const h = HEALTH[health] || HEALTH.unchecked;
  return `<span class="tag ${h.cls}" title="${escapeHtml(h.note)}">${escapeHtml(h.label)}</span>`;
};

function draw() {
  if (!data) return;
  const q = query.trim().toLowerCase();
  const list = data.sources.filter(
    (s) => (filter === "all" || s.health === filter) && (!q || s.host.toLowerCase().includes(q))
  );
  rows.innerHTML = list.length
    ? list
        .map(
          (s) => `<tr>
        <td><a href="/?src=${encodeURIComponent(s.host)}" title="Search the Archive for this source">${escapeHtml(s.host)}</a>
          ${s.topics.length ? `<div class="src">${s.topics.map((t) => escapeHtml(topicLabel(t))).join(", ")}</div>` : ""}</td>
        <td>${s.items}</td>
        <td>${s.days}</td>
        <td>${s.last ? dateLabel(s.last) : "-"}</td>
        <td>${s.checked ? `${s.ok}/${s.checked}` : "-"}</td>
        <td>${s.broken ? `<a href="/status.html">${s.broken} broken</a>` : ""}${
            s.broken && s.blocked ? ", " : ""
          }${s.blocked ? `${s.blocked} blocked` : ""}${!s.broken && !s.blocked ? "-" : ""}</td>
        <td>${badge(s.health)}</td>
      </tr>`
        )
        .join("")
    : `<tr><td colspan="7" class="src">No source matches this filter.</td></tr>`;
  shown.textContent = `${list.length} of ${data.sources.length} sources.`;
}

function drawChips() {
  const counts = { all: data.sources.length };
  for (const k of ORDER) counts[k] = data.summary[k] || 0;
  chips.innerHTML = ["all", ...ORDER]
    .map(
      (k) =>
        `<button type="button" class="chip" data-health="${k}" aria-pressed="${
          filter === k ? "true" : "false"
        }">${k === "all" ? "All" : HEALTH[k].label} (${counts[k]})</button>`
    )
    .join("");
  chips.querySelectorAll("button").forEach((b) =>
    b.addEventListener("click", () => {
      filter = b.dataset.health;
      drawChips();
      draw();
    })
  );
}

async function main() {
  try {
    const r = await fetch("/data/sources.json", { cache: "no-cache" });
    if (!r.ok) throw new Error(r.status);
    data = await r.json();
  } catch {
    notice.innerHTML = `<div class="notice">Could not load the sources. Run <code>node tools/build-data.mjs</code> and deploy again.</div>`;
    return;
  }

  const s = data.summary;
  tiles.innerHTML = [
    tile(s.sources, "sources"),
    tile(s.items, "items"),
    tile(s.ok, "healthy"),
    tile(s.blocked, "blocked for bots"),
    tile(s.broken, "with a broken link"),
    tile(s.unchecked, "not checked"),
  ].join("");

  document.getElementById("lead").textContent = `${s.sources} sites bring the ${s.items} items of the digests. Health comes from the last link check.`;

  const c = data.check;
  const h = data.health;
  // The health file is refreshed on the newest day every day, and on every day once a week.
  const ageDays = h.to ? Math.floor((Date.now() - new Date(h.to).getTime()) / 86400000) : null;
  const old = ageDays !== null && ageDays >= 7;
  const scope = c ? (c.allDays ? `all ${c.dates.length} days` : dateLabel(c.from)) : "";
  document.getElementById("health").innerHTML = `
    <p>${
      c
        ? `Last check (${scope}): ${c.checked} links in ${c.files} digest files. OK ${c.ok}, broken ${c.broken}, blocked for bots ${c.blocked}.`
        : "No link check yet. Run <code>node tools/check-links.mjs --all</code>."
    }</p>
    <ul class="link-list health-legend">
      ${["ok", "blocked", "broken", "unchecked"]
        .map((k) => `<li>${badge(k)} <span class="src">${escapeHtml(HEALTH[k].note)}.</span></li>`)
        .join("")}
    </ul>
    <p class="src">${
      h.links
        ? `Health of a site comes from the last result of each of its links: ${h.links} links checked${h.from ? `, newest ${when(h.to)}` : ""}. A check of one day keeps the older results, so the table stays full. Every link is checked again at least once a week.`
        : ""
    }</p>
    ${old ? `<p class="notice">The health data is ${ageDays} days old. Run <code>node tools/check-links.mjs --all</code>, then <code>node tools/build-data.mjs</code>, and deploy.</p>` : ""}`;

  drawChips();
  draw();
  search.addEventListener("input", () => {
    query = search.value;
    draw();
  });
}

main();
