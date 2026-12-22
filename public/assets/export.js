// Shared Markdown export and date helpers for the Selected page and the Archive search.
import { TOPICS, topicLabel } from "./topics.js";

export function dateLabel(iso) {
  if (!iso) return "";
  const [y, m, d] = iso.split("-").map(Number);
  const MO = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return `${d} ${MO[m - 1]} ${y}`;
}

export function downloadText(filename, text, type = "text/markdown;charset=utf-8") {
  const blob = new Blob([text], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/**
 * Builds one Markdown file with the given rows.
 * row: { title, topic, tags?, sourceTopic?, date, idx? or key, addedAt?, text? }
 * bodyFor(row) returns the item text as Markdown (string or Promise).
 * With groupByTopic, items go under one section per topic digest.
 */
export async function buildMarkdown({
  origin,
  pagePath,
  title,
  filters,
  rows,
  bodyFor,
  groupByTopic = false,
  tagsLine = "",
}) {
  const today = new Date().toISOString().slice(0, 10);
  const head = groupByTopic ? "###" : "##";
  const lines = [
    `# ${title} — ${dateLabel(today)}`,
    "",
    `Exported from ${origin}${pagePath}`,
    "",
    `Items: ${rows.length}`,
    `Filters: ${filters.length ? filters.join("; ") : "none"}`,
  ];
  if (tagsLine) lines.push(`Tags in this export: ${tagsLine}`);
  lines.push(
    "",
    "Each item below comes from a digest. Use the item text and its links to check the current implementation and fix it.",
    ""
  );

  let n = 0;
  const emit = async (it) => {
    const idx = it.idx !== undefined ? it.idx : String(it.key || "").split("/").pop();
    const src = it.sourceTopic || it.topic;
    const name = String(it.title || "").trim().replace(/^\d+[.)]\s+/, "");
    // One type label, or a type label and "Game changer": "Dev tools, Game changer".
    const cats = Array.isArray(it.cats) && it.cats.length ? it.cats.filter(Boolean) : String(it.cat || "").trim() ? [String(it.cat).trim()] : [];
    const cat = cats.join(", ");
    const body = await bodyFor(it);
    lines.push(`${head} ${++n}. ${name}${cat ? " `" + cat + "`" : ""}`, "");
    lines.push(`- Topic: ${it.topic} (${topicLabel(it.topic)})`);
    if (cat) lines.push(`- Category: ${cat}`);
    if (Array.isArray(it.tags)) {
      lines.push(`- Tags: ${it.tags.length ? it.tags.map((x) => "#" + x).join(", ") : "(none)"}`);
    }
    lines.push(`- Source digest: ${topicLabel(src)} — ${dateLabel(it.date)} (${src})`);
    lines.push(`- Digest page: ${origin}/digest.html?date=${it.date}&topic=${src}&i=${idx}`);
    lines.push(`- Digest file: ${origin}/data/${src}/${it.date}.html`);
    if (it.addedAt) lines.push(`- Added: ${String(it.addedAt).slice(0, 10) || "unknown"}`);
    lines.push("", body || "Item text not found in the digest file. Open the digest page above.", "");
  };

  if (groupByTopic) {
    const ids = [...new Set(rows.map((r) => r.topic))];
    const known = TOPICS.map((t) => t.id).filter((id) => ids.includes(id));
    const rest = ids.filter((id) => !TOPICS.some((t) => t.id === id)).sort();
    for (const id of [...known, ...rest]) {
      const group = rows.filter((r) => r.topic === id);
      lines.push("---", "", `## ${topicLabel(id)} (${id}) — ${group.length} item${group.length === 1 ? "" : "s"}`, "");
      for (const it of group) await emit(it);
    }
  } else {
    for (const it of rows) {
      lines.push("---", "");
      await emit(it);
    }
  }
  return lines.join("\n");
}
