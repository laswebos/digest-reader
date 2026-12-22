// Selected page: filter by topics and tags, search, sort, batch actions, export.
import { TOPICS, topicLabel } from "./topics.js";
import {
  getItems,
  updateItems,
  setItems,
  saveLocal,
  mergeItems,
  syncKey,
  setSyncKey,
  cleanSyncKey,
} from "./store.js";
import { openTagDialog, openTagManager, knownTags, escapeHtml, cleanTag } from "./ui.js";
import { findItemInfos, findItemElements, itemText, catList, catBadgeClass } from "./items.js";
import { dateLabel, buildMarkdown, downloadText } from "./export.js";

const list = document.getElementById("list");
const filters = document.getElementById("filters");
const searchInput = document.getElementById("search");
const sortSelect = document.getElementById("sort");
const exportBtn = document.getElementById("export-btn");
const backupBtn = document.getElementById("backup-btn");
const restoreBtn = document.getElementById("restore-btn");
const restoreFile = document.getElementById("restore-file");
const topicFilters = document.getElementById("topic-filters");
const tagFilters = document.getElementById("tag-filters");
const editTagsBtn = document.getElementById("edit-tags");
const lead = document.getElementById("lead");
const notice = document.getElementById("notice");
const syncBtn = document.getElementById("sync-btn");
const syncStatus = document.getElementById("sync-status");
const syncForm = document.getElementById("sync-form");
const syncKeyInput = document.getElementById("sync-key");
const syncSave = document.getElementById("sync-save");
const syncStop = document.getElementById("sync-stop");
const syncStopRow = document.getElementById("sync-stop-row");
const syncMsg = document.getElementById("sync-msg");
const batchBar = document.getElementById("batch-bar");
const selectAll = document.getElementById("select-all");
const selectAllLabel = document.getElementById("select-all-label");
const batchActions = document.getElementById("batch-actions");
const batchCount = document.getElementById("batch-count");
const batchTag = document.getElementById("batch-tag");
const batchAddTag = document.getElementById("batch-add-tag");
const batchTopic = document.getElementById("batch-topic");
const batchRemove = document.getElementById("batch-remove");

let items = [];
const state = { topics: new Set(), tags: new Set(), query: "", sort: "added" };
const picked = new Set();

// Keeps the search word, filters and sort order in the link, so a reload or a shared link shows the same list.
function writeUrl() {
  const p = new URLSearchParams();
  const q = searchInput.value.trim();
  if (q) p.set("q", q);
  if (state.topics.size) p.set("topic", [...state.topics].join(","));
  if (state.tags.size) p.set("tag", [...state.tags].join(","));
  if (state.sort !== "added") p.set("sort", state.sort);
  const s = p.toString();
  history.replaceState(null, "", s ? `?${s}` : location.pathname);
}

function readUrl() {
  const p = new URLSearchParams(location.search);
  const q = p.get("q") || "";
  searchInput.value = q;
  state.query = q.trim().toLowerCase();
  state.topics = new Set((p.get("topic") || "").split(",").filter(Boolean));
  state.tags = new Set((p.get("tag") || "").split(",").filter(Boolean));
  state.sort = p.get("sort") === "digest" ? "digest" : "added";
  sortSelect.value = state.sort;
}

function renderFilters() {
  const usedTopics = TOPICS.filter((t) => items.some((i) => i.topic === t.id) || state.topics.has(t.id));
  const tags = [...new Set([...knownTags(items), ...state.tags])].sort();
  topicFilters.innerHTML = usedTopics
    .map(
      (t) =>
        `<button class="chip" data-topic="${t.id}" aria-pressed="${state.topics.has(t.id)}">${t.label}</button>`
    )
    .join("");
  tagFilters.innerHTML = tags.length
    ? tags
        .map((t) => `<button class="chip" data-tag="${escapeHtml(t)}" aria-pressed="${state.tags.has(t)}">#${escapeHtml(t)}</button>`)
        .join("")
    : `<span class="src">No tags yet.</span>`;
  filters.hidden = items.length === 0;
  editTagsBtn.hidden = tags.length === 0;

  topicFilters.querySelectorAll("[data-topic]").forEach((b) =>
    b.addEventListener("click", () => {
      const id = b.dataset.topic;
      state.topics.has(id) ? state.topics.delete(id) : state.topics.add(id);
      writeUrl();
      renderFilters();
      renderList();
    })
  );
  tagFilters.querySelectorAll("[data-tag]").forEach((b) =>
    b.addEventListener("click", () => {
      const t = b.dataset.tag;
      state.tags.has(t) ? state.tags.delete(t) : state.tags.add(t);
      writeUrl();
      renderFilters();
      renderList();
    })
  );
}

function matchesQuery(i) {
  const q = state.query;
  if (!q) return true;
  const hay = [
    i.title || "",
    ...catList(i),
    ...(i.tags || []),
    i.topic || "",
    topicLabel(i.topic || ""),
    i.sourceTopic || "",
    i.date || "",
  ]
    .join(" ")
    .toLowerCase();
  return q.split(/\s+/).every((w) => hay.includes(w));
}

function visible() {
  return items
    .filter((i) => (state.topics.size ? state.topics.has(i.topic) : true))
    .filter((i) => (state.tags.size ? (i.tags || []).some((t) => state.tags.has(t)) : true))
    .filter(matchesQuery)
    .sort(
      state.sort === "digest"
        ? (a, b) => (b.date || "").localeCompare(a.date || "") || (b.addedAt || "").localeCompare(a.addedAt || "")
        : (a, b) => (b.addedAt || "").localeCompare(a.addedAt || "")
    );
}

function setExportButton(count) {
  exportBtn.disabled = count === 0;
  exportBtn.textContent = count === 1 ? "Export 1 item to Markdown" : `Export ${count} items to Markdown`;
}

function syncBatchBar(rows) {
  batchBar.hidden = rows.length === 0;
  if (batchBar.hidden) return;
  const n = picked.size;
  const all = rows.length > 0 && rows.every((r) => picked.has(r.key));
  selectAll.checked = all;
  selectAll.indeterminate = n > 0 && !all;
  selectAllLabel.textContent = `Select all visible (${rows.length})`;
  batchActions.hidden = n === 0;
  batchCount.textContent = `${n} selected`;
}

// Makes one change for all picked items on the latest list from the server.
async function applyBatch(change) {
  const keys = new Set(picked);
  if (!keys.size) return;
  const { items: next, saved } = await updateItems((base) => change(base, keys));
  items = next;
  picked.clear();
  if (!saved) notice.innerHTML = `<div class="notice">Saved in this browser only. The server did not answer.</div>`;
  renderFilters();
  renderList();
}

async function removeOne(key) {
  const { items: next, saved } = await updateItems((base) => base.filter((x) => x.key !== key));
  items = next;
  if (!saved) notice.innerHTML = `<div class="notice">Saved in this browser only. The server did not answer.</div>`;
  renderFilters();
  renderList();
}

function renderList() {
  const rows = visible();
  const keys = new Set(rows.map((r) => r.key));
  for (const k of [...picked]) if (!keys.has(k)) picked.delete(k);
  setExportButton(rows.length);
  backupBtn.disabled = items.length === 0;
  syncBatchBar(rows);
  if (!items.length) {
    list.innerHTML = `<p class="empty">Nothing selected yet. Open a digest and click the small icon before a news heading.</p>`;
    return;
  }
  if (!rows.length) {
    list.innerHTML = `<p class="empty">No item matches these filters.</p>`;
    return;
  }
  list.innerHTML = rows
    .map((it) => {
      const i = it.key.split("/").pop();
      const added = (it.addedAt || "").slice(0, 10);
      const href = `/digest.html?date=${it.date}&topic=${it.sourceTopic || it.topic}&i=${i}`;
      const title = String(it.title || "").replace(/^\d+[.)]\s+/, "");
      return `<article class="item" data-key="${escapeHtml(it.key)}">
        <div class="item-head">
          <input type="checkbox" class="pickbox" data-pick="${escapeHtml(it.key)}" ${picked.has(it.key) ? "checked" : ""} aria-label="Select item" />
          <a class="title" href="${href}">${escapeHtml(title)}</a>
          ${catList(it)
            .map((c) => `<span class="${catBadgeClass(c)}">${escapeHtml(c)}</span>`)
            .join("")}
        </div>
        <div class="meta">
          <span class="tag topic">[${escapeHtml(it.topic)}]</span>
          ${(it.tags || []).map((t) => `<span class="tag">#${escapeHtml(t)}</span>`).join("")}
          <span class="src">${escapeHtml(it.sourceTopic || "")} digest · ${dateLabel(it.date)}${added ? ` · added ${dateLabel(added)}` : ""}</span>
          <button class="linkbtn" data-edit="${escapeHtml(it.key)}">Tags</button>
          <button class="linkbtn" data-remove="${escapeHtml(it.key)}">Remove</button>
        </div>
      </article>`;
    })
    .join("");

  list.querySelectorAll(".pickbox").forEach((b) =>
    b.addEventListener("change", () => {
      const k = b.dataset.pick;
      b.checked ? picked.add(k) : picked.delete(k);
      syncBatchBar(rows);
    })
  );
  list.querySelectorAll("[data-edit]").forEach((b) =>
    b.addEventListener("click", async () => {
      const it = items.find((x) => x.key === b.dataset.edit);
      if (!it) return;
      const idx = it.key.split("/").pop();
      const result = await openTagDialog({
        items,
        item: {
          ...it,
          isAdded: true,
          href: `/digest.html?date=${it.date}&topic=${it.sourceTopic || it.topic}&i=${idx}`,
        },
      });
      if (result.action === "cancel") return;
      // Change the latest list from the server, so a change from another device stays.
      const { items: next, saved } = await updateItems((base) =>
        result.action === "remove"
          ? base.filter((x) => x.key !== it.key)
          : base.map((x) => (x.key === it.key ? { ...x, topic: result.topic, tags: result.tags } : x))
      );
      items = next;
      if (!saved) notice.innerHTML = `<div class="notice">Saved in this browser only. The server did not answer.</div>`;
      renderFilters();
      renderList();
    })
  );
  list.querySelectorAll("[data-remove]").forEach((b) =>
    b.addEventListener("click", () => removeOne(b.dataset.remove))
  );
}

function refreshLead() {
  lead.textContent = items.length
    ? `Newest first. ${items.length} item${items.length === 1 ? "" : "s"}. Pick topics and tags to filter.`
    : "Newest first. Pick topics and tags to filter.";
}

function renderSync() {
  const key = syncKey();
  syncStatus.textContent = key
    ? "Synced across devices. Type the same key on your other devices to see this list there."
    : "This list is saved in this browser only.";
  syncBtn.textContent = key ? "Change sync key" : "Sync across devices";
  syncKeyInput.value = key;
  syncStopRow.hidden = !key;
  syncForm.hidden = true;
}

function redraw() {
  refreshLead();
  renderFilters();
  renderList();
}

// Uses the key on the server: this browser's list is added to the list stored under the key.
async function saveSync() {
  const key = cleanSyncKey(syncKeyInput.value);
  syncMsg.textContent = "";
  if (!key) {
    syncMsg.textContent = "Use at least 8 letters, numbers or spaces.";
    return;
  }
  const oldKey = syncKey();
  const oldItems = items;
  syncSave.disabled = true;
  try {
    setSyncKey(key);
    const { items: next, saved } = await updateItems((base) => mergeItems(base, oldItems));
    if (!saved) throw new Error("save failed");
    items = next;
    renderSync();
    notice.innerHTML = `<div class="notice">Synced. Type the same key on your other devices to see this list there.</div>`;
    redraw();
  } catch {
    setSyncKey(oldKey);
    items = oldItems;
    saveLocal(oldItems);
    syncMsg.textContent = "The server did not answer. Try again.";
  } finally {
    syncSave.disabled = false;
  }
}

// Leaves the shared list alone on the server. This browser keeps the list as it is now.
async function stopSync() {
  setSyncKey("");
  await setItems(items);
  renderSync();
  notice.innerHTML = `<div class="notice">Stopped syncing. This browser keeps the list as it is now.</div>`;
  redraw();
}

// Reads the digest HTML files and makes one Markdown file with the visible items.
const digestCache = new Map();

function loadDigest(topicId, dateStr) {
  const k = `${topicId}/${dateStr}`;
  if (!digestCache.has(k)) {
    digestCache.set(
      k,
      fetch(`/data/${topicId}/${dateStr}.html`, { cache: "no-cache" })
        .then((r) => (r.ok ? r.text() : null))
        .then((html) => (html ? new DOMParser().parseFromString(html, "text/html") : null))
        .catch(() => null)
    );
  }
  return digestCache.get(k);
}

async function exportMarkdown() {
  const rows = visible();
  if (!rows.length) return;
  exportBtn.disabled = true;
  exportBtn.textContent = "Preparing export…";
  try {
    const filters = [];
    if (state.topics.size) filters.push("topics: " + [...state.topics].map((t) => topicLabel(t)).join(", "));
    if (state.tags.size) filters.push("tags: " + [...state.tags].map((t) => "#" + t).join(", "));
    if (state.query) filters.push(`search: "${state.query}"`);
    filters.push("sort: " + (state.sort === "digest" ? "newest digest first" : "newest added first"));
    const tagsUsed = [...new Set(rows.flatMap((r) => r.tags || []))].sort();

    const md = await buildMarkdown({
      origin: location.origin,
      pagePath: "/selected",
      title: "Selected digest items",
      filters,
      rows,
      groupByTopic: true,
      tagsLine: tagsUsed.length ? tagsUsed.map((t) => "#" + t).join(", ") : "(none)",
      bodyFor: async (it) => {
        const idx = it.key.split("/").pop();
        const src = it.sourceTopic || it.topic;
        const doc = await loadDigest(src, it.date);
        if (!doc) return "";
        return itemText(findItemElements(doc, { topic: src, date: it.date })[Number(idx)]);
      },
    });
    downloadText(`digest-selection-${new Date().toISOString().slice(0, 10)}.md`, md);
    notice.innerHTML = `<div class="notice">Exported ${rows.length} item${rows.length === 1 ? "" : "s"} to a Markdown file. Attach that file in Freebuff.</div>`;
  } catch {
    notice.innerHTML = `<div class="notice">Export failed. Try again.</div>`;
  } finally {
    setExportButton(visible().length);
  }
}

// Backup: save the whole list as a JSON file. Load: put a backup file back into the list.
function backupList() {
  if (!items.length) return;
  const data = { app: "digest-reader", kind: "selected", exportedAt: new Date().toISOString(), items };
  downloadText(`digest-selection-${new Date().toISOString().slice(0, 10)}.json`, JSON.stringify(data, null, 2), "application/json");
  notice.innerHTML = `<div class="notice">Saved ${items.length} item${items.length === 1 ? "" : "s"} to a backup file. Keep the file to load this list later.</div>`;
}

function cleanBackupItem(it) {
  if (!it || typeof it.key !== "string" || !it.key || it.key.length > 120) return null;
  const title = String(it.title || "").trim().slice(0, 400);
  if (!title) return null;
  const topic = String(it.topic || "").trim().slice(0, 24) || "ai";
  const tags = Array.isArray(it.tags) ? [...new Set(it.tags.map(cleanTag).filter(Boolean))].slice(0, 30) : [];
  // One or two labels. Old backups have one label in cat.
  const cats = (Array.isArray(it.cats) && it.cats.length ? it.cats : it.cat ? [it.cat] : [])
    .map((c) => String(c || "").trim().slice(0, 40))
    .filter(Boolean)
    .slice(0, 2);
  return {
    key: it.key,
    title,
    ...(cats.length ? { cat: cats[0], cats } : {}),
    topic,
    tags,
    sourceTopic: String(it.sourceTopic || topic).trim().slice(0, 24),
    date: String(it.date || "").slice(0, 10),
    addedAt: String(it.addedAt || new Date().toISOString()),
  };
}

async function loadBackupFile(file) {
  let data;
  try {
    data = JSON.parse(await file.text());
  } catch {
    notice.innerHTML = `<div class="notice">Could not read that file. Use a backup file made here.</div>`;
    return;
  }
  const raw = Array.isArray(data) ? data : data && Array.isArray(data.items) ? data.items : null;
  const seen = new Set();
  const loaded = (raw || []).map(cleanBackupItem).filter((it) => it && !seen.has(it.key) && seen.add(it.key));
  if (!loaded.length) {
    notice.innerHTML = `<div class="notice">No usable items in that file.</div>`;
    return;
  }
  if (items.length && !confirm(`Replace the current ${items.length} item${items.length === 1 ? "" : "s"} with the ${loaded.length} item${loaded.length === 1 ? "" : "s"} from the file?`)) return;
  const { items: next, saved } = await updateItems(() => loaded);
  items = next;
  picked.clear();
  notice.innerHTML = saved
    ? `<div class="notice">Loaded ${items.length} item${items.length === 1 ? "" : "s"} from the backup file.</div>`
    : `<div class="notice">Saved in this browser only. The server did not answer.</div>`;
  redraw();
}

// Use the digest file as the source of item titles: no numbers, and the section name when it has one.
async function enrichTitles() {
  if (!items.length) return;
  const groups = new Map();
  for (const it of items) {
    const src = it.sourceTopic || it.topic;
    const k = `${src}/${it.date}`;
    if (!groups.has(k)) groups.set(k, []);
    groups.get(k).push(it);
  }
  let changed = false;
  for (const [k, list] of groups) {
    const [src, date] = k.split("/");
    const doc = await loadDigest(src, date);
    if (!doc) continue;
    const infos = findItemInfos(doc, { topic: src, date });
    for (const it of list) {
      const idx = Number(it.key.split("/").pop());
      const info = infos[idx];
      if (info) {
        if (info.display && info.display !== it.title) {
          it.title = info.display;
          changed = true;
        }
        const fresh = catList(info);
        if (fresh.join("|") !== catList(it).join("|")) {
          if (fresh.length) {
            it.cat = fresh[0];
            it.cats = fresh;
          } else {
            delete it.cat;
            delete it.cats;
          }
          changed = true;
        }
      }
    }
  }
  if (changed) redraw();
}

async function main() {
  items = await getItems();
  renderSync();
  readUrl();

  batchTopic.innerHTML =
    `<option value="">Set topic…</option>` +
    TOPICS.map((t) => `<option value="${t.id}">${escapeHtml(t.label)}</option>`).join("");

  searchInput.addEventListener("input", () => {
    state.query = searchInput.value.trim().toLowerCase();
    writeUrl();
    renderList();
  });
  sortSelect.addEventListener("change", () => {
    state.sort = sortSelect.value === "digest" ? "digest" : "added";
    writeUrl();
    renderList();
  });
  exportBtn.addEventListener("click", exportMarkdown);
  backupBtn.addEventListener("click", backupList);
  restoreBtn.addEventListener("click", () => restoreFile.click());
  restoreFile.addEventListener("change", () => {
    const file = restoreFile.files && restoreFile.files[0];
    restoreFile.value = "";
    if (file) loadBackupFile(file);
  });

  selectAll.addEventListener("change", () => {
    const rows = visible();
    picked.clear();
    if (selectAll.checked) for (const r of rows) picked.add(r.key);
    renderList();
  });
  batchAddTag.addEventListener("click", () => {
    const parts = batchTag.value.split(/[\s,]+/).map(cleanTag).filter(Boolean);
    if (!parts.length) return;
    batchTag.value = "";
    applyBatch((base, keys) =>
      base.map((x) => (keys.has(x.key) ? { ...x, tags: [...new Set([...(x.tags || []), ...parts])] } : x))
    );
  });
  batchTag.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      batchAddTag.click();
    }
  });
  batchTopic.addEventListener("change", () => {
    const t = batchTopic.value;
    if (!t) return;
    batchTopic.value = "";
    applyBatch((base, keys) => base.map((x) => (keys.has(x.key) ? { ...x, topic: t } : x)));
  });
  batchRemove.addEventListener("click", () => applyBatch((base, keys) => base.filter((x) => !keys.has(x.key))));

  syncBtn.addEventListener("click", () => {
    syncMsg.textContent = "";
    syncForm.hidden = !syncForm.hidden;
    if (!syncForm.hidden) syncKeyInput.focus();
  });
  syncSave.addEventListener("click", saveSync);
  syncKeyInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      saveSync();
    }
  });
  syncStop.addEventListener("click", stopSync);
  editTagsBtn.addEventListener("click", async () => {
    const tags = [...new Set(knownTags(items))].sort();
    if (!tags.length) return;
    const result = await openTagManager(tags);
    if (!result || result.action === "cancel") return;
    const { items: next, saved } = await updateItems((base) => {
      if (result.action === "rename") {
        return base.map((x) =>
          (x.tags || []).includes(result.from)
            ? { ...x, tags: [...new Set(x.tags.map((t) => (t === result.from ? result.to : t)))] }
            : x
        );
      }
      if (result.action === "remove") {
        return base.map((x) =>
          (x.tags || []).includes(result.tag) ? { ...x, tags: x.tags.filter((t) => t !== result.tag) } : x
        );
      }
      return base;
    });
    items = next;
    if (result.action === "rename") {
      if (state.tags.has(result.from)) {
        state.tags.delete(result.from);
        state.tags.add(result.to);
      }
    } else if (result.action === "remove") {
      state.tags.delete(result.tag);
    }
    writeUrl();
    notice.innerHTML = saved
      ? `<div class="notice">${
          result.action === "rename" ? `Renamed #${escapeHtml(result.from)} to #${escapeHtml(result.to)} on all items.` : `Deleted #${escapeHtml(result.tag)} from all items.`
        }</div>`
      : `<div class="notice">Saved in this browser only. The server did not answer.</div>`;
    redraw();
  });
  redraw();
  enrichTitles();
}
main();
