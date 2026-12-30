// Status page: counts, coverage and the last link check, from /data/stats.json.
import { escapeHtml } from "./ui.js";
import { dateLabel } from "./export.js";

const tiles = document.getElementById("tiles");
const notice = document.getElementById("notice");

const when = (iso) => {
  if (!iso) return "never";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toISOString().replace("T", " ").slice(0, 16) + " UTC";
};

function tile(n, label) {
  return `<div class="tile"><strong>${n}</strong><span>${label}</span></div>`;
}

function barRow(name, count, max, label) {
  const w = max ? Math.max(2, Math.round((count / max) * 100)) : 0;
  return `<div class="bar-row"><span class="bar-name">${escapeHtml(name)}</span><span class="bar-track"><span class="bar-fill" style="width:${w}%"></span></span><span class="bar-count">${count}${label ? ` <span class="src">${escapeHtml(label)}</span>` : ""}</span></div>`;
}

async function main() {
  let stats;
  try {
    const r = await fetch("/data/stats.json", { cache: "no-cache" });
    if (!r.ok) throw new Error(r.status);
    stats = await r.json();
  } catch (e) {
    notice.innerHTML = `<div class="notice">Could not load the build stats. Run <code>node tools/build-data.mjs</code> and deploy again.</div>`;
    return;
  }

  document.title = `Status — build ${stats.generated} — Digest reader`;
  document.getElementById("lead").textContent = `Last build: ${when(stats.stamp)}. Days ${stats.days.first || "-"} to ${stats.days.last || "-"}.`;
  tiles.innerHTML = [
    tile(stats.days.count, "days"),
    tile(stats.files, "digest files"),
    tile(stats.items, "items"),
    tile(stats.sections, "sections"),
    tile(stats.categories.length, "categories"),
    tile(stats.feed.items, "feed items"),
  ].join("");

  const cadence = (t) => (t.yearly ? "yearly" : t.monthly ? "monthly" : t.weekly ? "weekly" : "");
  document.getElementById("topic-rows").innerHTML = stats.topics
    .map(
      (t) => `<tr>
        <td>${escapeHtml(t.label)} <span class="src">${escapeHtml(t.id)}</span>${cadence(t) ? ` <span class="tag">${cadence(t)}</span>` : ""}${
          t.description ? `<div class="src">${escapeHtml(t.description)}</div>` : ""
        }</td>
        <td>${t.days}</td>
        <td>${t.items}</td>
        <td>${t.first ? dateLabel(t.first) : "-"}</td>
        <td>${t.last ? dateLabel(t.last) : "-"}</td>
      </tr>`
    )
    .join("");

  const days = [...stats.byDay].reverse().slice(0, 14);
  const maxItems = Math.max(0, ...days.map((d) => d.items));
  document.getElementById("day-rows").innerHTML = days
    .map((d) => barRow(dateLabel(d.date), d.items, maxItems, `${d.topics} topic${d.topics === 1 ? "" : "s"}`))
    .join("");

  const maxCat = Math.max(0, ...stats.categories.map((c) => c.count));
  document.getElementById("cat-rows").innerHTML = stats.categories.length
    ? stats.categories.map((c) => barRow(c.name, c.count, maxCat, "")).join("")
    : `<p class="src">No categories in the current digests.</p>`;

  const links = stats.links;
  const list = (title, rows) =>
    rows.length
      ? `<h3 class="sub">${title} (${rows.length})</h3><ul class="link-list">${rows
          .map(
            (r) =>
              `<li><span class="tag">${escapeHtml(r.status)}</span> <a href="${escapeHtml(r.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(r.url)}</a>${
                r.where ? `<div class="src">${escapeHtml(r.where)}</div>` : ""
              }</li>`
          )
          .join("")}</ul>`
      : "";
  document.getElementById("links").innerHTML = links
    ? `<p>${links.checked} link${links.checked === 1 ? "" : "s"} in ${links.files} file${links.files === 1 ? "" : "s"}. OK: ${links.ok}. Broken: ${links.broken.length}. Blocked for bots: ${links.blocked.length}.</p>
       ${list("Broken", links.broken)}
       ${list("Blocked for bots", links.blocked)}
       ${!links.broken.length ? '<p class="src">No broken links in the last check.</p>' : ""}`
    : `<p class="src">No link report yet. Run <code>node tools/check-links.mjs</code> before deploy.</p>`;

  document.getElementById("feed-note").textContent = `Newest ${stats.feed.items} items, updated ${when(stats.stamp)}.`;
}

main();
