// Tag dialog shared by the digest view and the selected page.
import { TOPICS, topicLabel } from "./topics.js";

export const cleanTag = (t) =>
  String(t || "").trim().toLowerCase().replace(/^#+/, "").replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "").slice(0, 24);

export function knownTags(items) {
  const set = new Set();
  for (const it of items) for (const t of it.tags || []) set.add(t);
  return [...set].sort();
}

/**
 * Opens the tag dialog.
 * item: { title, sourceTopic, topic, tags } (topic/tags are the saved values, or defaults)
 * items: the full selected list, used for the "existing tags" list
 * Resolves to { action: "save", topic, tags } | { action: "remove" } | { action: "cancel" }
 */
export function openTagDialog({ item, items }) {
  const dlg = document.createElement("dialog");
  dlg.className = "tagdlg";
  const state = {
    topic: item.topic || item.sourceTopic || TOPICS[0].id,
    tags: new Set(item.tags || []),
  };
  // Set inside the promise below; draw() only uses it from a click, so it is ready by then.
  let finish = () => {};

  const draw = () => {
    // Show saved tags plus the tags just added in this dialog.
    const all = [...new Set([...knownTags(items), ...state.tags])].sort();
    dlg.innerHTML = `
      <div class="dlg-head">
        <h2>${item.isAdded ? "Edit this item" : "Add this item"}</h2>
        <p class="dlg-sub">${escapeHtml(truncate(item.title, 110))}</p>
      </div>
      <div class="body">
        <fieldset>
          <legend>Topic digest</legend>
          <div class="opts" data-role="topics">
            ${TOPICS.map(
              (t) =>
                `<button type="button" class="chip" data-topic="${t.id}" aria-pressed="${state.topic === t.id}">${t.label}</button>`
            ).join("")}
          </div>
        </fieldset>
        <fieldset>
          <legend>Tags${all.length ? " — click to pick, or make a new one" : " — make a new one"}</legend>
          <div class="opts" data-role="tags">
            ${
              all.length
                ? all
                    .map(
                      (t) =>
                        `<button type="button" class="chip" data-tag="${escapeHtml(t)}" aria-pressed="${state.tags.has(t)}">#${escapeHtml(t)}</button>`
                    )
                    .join("")
                : `<span class="src">No tags yet.</span>`
            }
          </div>
          <div class="newtag">
            <input type="text" data-role="newtag" placeholder="new tag, e.g. security" aria-label="New tag" />
            <button type="button" class="btn" data-role="addtag">Add tag</button>
          </div>
        </fieldset>
      </div>
      <div class="foot">
        ${item.isAdded ? `<button type="button" class="btn danger" data-role="remove">Remove from selected</button>` : ""}
        ${item.isAdded && item.href ? `<a class="btn" href="${escapeHtml(item.href)}" target="_blank" rel="noopener">Open in digest</a>` : ""}
        <button type="button" class="btn" data-role="cancel">Cancel</button>
        <button type="button" class="btn primary" data-role="save">Save</button>
      </div>`;

    dlg.querySelectorAll("[data-topic]").forEach((b) =>
      b.addEventListener("click", () => {
        state.topic = b.dataset.topic;
        draw();
      })
    );
    dlg.querySelectorAll("[data-tag]").forEach((b) =>
      b.addEventListener("click", () => {
        const t = b.dataset.tag;
        state.tags.has(t) ? state.tags.delete(t) : state.tags.add(t);
        draw();
      })
    );
    const input = dlg.querySelector('[data-role="newtag"]');
    const addTag = () => {
      // One input can hold more than one tag: "#stocks #tokenized" or "stocks, tokenized".
      const parts = input.value.split(/[\s,]+/).map(cleanTag).filter(Boolean);
      if (!parts.length) return;
      for (const t of parts) state.tags.add(t);
      draw();
      const again = dlg.querySelector('[data-role="newtag"]');
      if (again) again.focus();
    };
    dlg.querySelector('[data-role="addtag"]').addEventListener("click", addTag);
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        addTag();
      }
    });
    dlg.querySelector('[data-role="cancel"]').addEventListener("click", () => finish({ action: "cancel" }));
    dlg.querySelector('[data-role="save"]').addEventListener("click", () =>
      finish({ action: "save", topic: state.topic, topicLabel: topicLabel(state.topic), tags: [...state.tags] })
    );
    const rm = dlg.querySelector('[data-role="remove"]');
    if (rm) rm.addEventListener("click", () => finish({ action: "remove" }));
  };

  return new Promise((resolve) => {
    finish = (result) => {
      dlg.close();
      dlg.remove();
      resolve(result);
    };
    dlg.addEventListener("cancel", () => finish({ action: "cancel" }));
    draw();
    document.body.appendChild(dlg);
    dlg.showModal();
  });
}

// Opens the tag manager: rename or delete one tag on all selected items.
// Resolves to { action: "rename", from, to } | { action: "remove", tag } | { action: "cancel" }.
export function openTagManager(tags) {
  const dlg = document.createElement("dialog");
  dlg.className = "tagdlg";
  let finish = () => {};
  const close = (result) => {
    dlg.close();
    dlg.remove();
    finish(result);
  };
  const draw = () => {
    dlg.innerHTML = `
      <div class="dlg-head">
        <h2>Edit tags</h2>
        <p class="dlg-sub">Rename or delete a tag on all selected items.</p>
      </div>
      <div class="body">
        ${tags
          .map(
            (t) => `<div class="tagrow">
              <span class="tag">#${escapeHtml(t)}</span>
              <input type="text" value="${escapeHtml(t)}" aria-label="New name for tag ${escapeHtml(t)}" />
              <button type="button" class="btn" data-rename="${escapeHtml(t)}">Rename</button>
              <button type="button" class="btn danger" data-delete="${escapeHtml(t)}">Delete</button>
            </div>`
          )
          .join("")}
      </div>
      <div class="foot">
        <button type="button" class="btn" data-role="close">Close</button>
      </div>`;
    dlg.querySelectorAll("[data-rename]").forEach((b) =>
      b.addEventListener("click", () => {
        const from = b.dataset.rename;
        const input = b.parentElement.querySelector("input");
        const to = cleanTag(input.value);
        if (!to || to === from) {
          input.value = from;
          input.focus();
          return;
        }
        close({ action: "rename", from, to });
      })
    );
    dlg.querySelectorAll("[data-delete]").forEach((b) =>
      b.addEventListener("click", () => {
        const tag = b.dataset.delete;
        if (!confirm(`Delete tag #${tag} from all selected items?`)) return;
        close({ action: "remove", tag });
      })
    );
    dlg.querySelector('[data-role="close"]').addEventListener("click", () => close({ action: "cancel" }));
  };
  return new Promise((resolve) => {
    finish = resolve;
    dlg.addEventListener("cancel", () => close({ action: "cancel" }));
    draw();
    document.body.appendChild(dlg);
    dlg.showModal();
  });
}

function truncate(s, n) {
  s = String(s || "");
  return s.length > n ? s.slice(0, n - 1) + "…" : s;
}

export function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
