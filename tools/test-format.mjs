// Synthetic test pages for the new digest format: two category labels on one item,
// the Ending soon category in models, a section with no items, no sections at all,
// h2.plain service headings, and an old-format page with one label.
// Checks the parser that the build uses (tools/extract.mjs) and the Markdown export
// (public/assets/export.js). Run: node tools/test-format.mjs
import { readFileSync, writeFileSync, mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { extractItems } from "./extract.mjs";

// public/assets/export.js is a browser module (.js in a folder with no module type), so copy
// it and its one import to a temp folder with .mjs names and load it from there.
const tmp = mkdtempSync(join(tmpdir(), "digest-format-"));
writeFileSync(join(tmp, "topics.mjs"), readFileSync("public/assets/topics.js", "utf8"));
writeFileSync(join(tmp, "sections.mjs"), readFileSync("public/assets/sections.js", "utf8"));
writeFileSync(
  join(tmp, "export.mjs"),
  readFileSync("public/assets/export.js", "utf8").replace('from "./topics.js"', 'from "./topics.mjs"')
);
writeFileSync(
  join(tmp, "items.mjs"),
  readFileSync("public/assets/items.js", "utf8").replace('from "./sections.js"', 'from "./sections.mjs"')
);
const { buildMarkdown } = await import(pathToFileURL(join(tmp, "export.mjs")).href);
const { catClass, catBadgeClass } = await import(pathToFileURL(join(tmp, "items.mjs")).href);

let failed = 0;
const check = (name, got, want) => {
  const a = JSON.stringify(got);
  const b = JSON.stringify(want);
  if (a === b) {
    console.log(`ok   ${name}`);
  } else {
    failed++;
    console.log(`FAIL ${name}\n     got:  ${a}\n     want: ${b}`);
  }
};

const page = (title, body) =>
  `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${title}</title></head><body>\n<h1>${title}</h1>\n${body}\n</body></html>`;

// 1. models with a section, an empty section, a two-label item, Ending soon as a category
//    and a plain service heading. "Ending soon" must be an item label, not a heading.
const modelsHtml = page(
  "AI models and offers digest — 22 Dec 2026",
  `<h2>World</h2>
<h3>1. <span class="cat">New model</span> Qwen ships a small model</h3>
<p>Body text.</p>
<h3>2. <span class="cat">Dev tools</span> <span class="cat">Game changer</span> Anthropic released Rattle</h3>
<p>Body text.</p>
<h2>Open and uncensored models, third-party gateways</h2>
<p class="note">No new model today.</p>
<h3>3. <span class="cat">Ending soon</span> Free tier of Foo ends on 31 December</h3>
<p>Body text.</p>
<h2 class="plain">Notes</h2>
<p class="note">A note that is not an item.</p>`
);

const models = extractItems(modelsHtml, { topic: "models", date: "2026-12-22" });
check("models: item count", models.length, 3);
check(
  "models: titles",
  models.map((it) => it.title),
  [
    "World > Qwen ships a small model",
    "World > Anthropic released Rattle",
    "Open and uncensored models, third-party gateways > Free tier of Foo ends on 31 December",
  ]
);
check(
  "models: one label",
  [models[0].cat, models[0].cats],
  ["New model", ["New model"]]
);
check(
  "models: two labels in order",
  [models[1].cat, models[1].cats],
  ["Dev tools", ["Dev tools", "Game changer"]]
);
check(
  "models: Ending soon is a category",
  [models[2].cat, models[2].cats, models[2].text],
  ["Ending soon", ["Ending soon"], "Body text."]
);

// 2. No sections at all: items come right after h1.
const noSectionsHtml = page(
  "HT project digest — 22 Dec 2026",
  `<h3>1. <span class="cat">Security</span> Patch the dashboard</h3>
<p>Body text.</p>
<h3>2. <span class="cat">Releases</span> <span class="cat">Game changer</span> A new platform</h3>
<p>Body text.</p>`
);
const noSections = extractItems(noSectionsHtml, { topic: "ht", date: "2026-12-22" });
check(
  "no sections: titles and sections",
  noSections.map((it) => [it.section, it.title]),
  [
    ["", "Patch the dashboard"],
    ["", "A new platform"],
  ]
);
check(
  "no sections: labels",
  noSections.map((it) => it.cats),
  [["Security"], ["Releases", "Game changer"]]
);

// 3. Old-format page: one label, as before.
const oldHtml = page(
  "Algo trading digest — 20 Dec 2026",
  `<h2>1. Paper: Volatility scaling cuts momentum crashes</h2>
<p>Body text.</p>
<h2>2. Test: A backtest of the idea</h2>
<p>Body text.</p>`
);
const old = extractItems(oldHtml, { topic: "algo", date: "2026-12-20" });
check(
  "old page: titles and labels",
  old.map((it) => [it.title, it.cat, it.cats]),
  [
    ["Volatility scaling cuts momentum crashes", "Paper", undefined],
    ["A backtest of the idea", "Test", undefined],
  ]
);

// 4. Breach in a digest that has no Security label, the red labels and an unknown label.
const eventsHtml = page(
  "Investments digest — 22 Dec 2026",
  `<h3>1. <span class="cat">Breach</span> Stolen API keys hit 400 client accounts</h3>
<p>Body text.</p>
<h3>2. <span class="cat">Breaking change</span> <span class="cat">Breach</span> The key store changed its format and broke old keys</h3>
<p>Body text.</p>
<h3>3. <span class="cat">Unlock critical</span> A hardware unlock leaked</h3>
<p>Body text.</p>
<h3>4. <span class="cat">A brand new label</span> Some news</h3>
<p>Body text.</p>`
);
const events = extractItems(eventsHtml, { topic: "investments", date: "2026-12-22" });
check("Breach: accepted where there is no Security label", events[0].cats, ["Breach"]);
check("Breach: with a second label", events[1].cats, ["Breaking change", "Breach"]);
check("any label is kept, none is rejected", events.map((it) => it.cats), [
  ["Breach"],
  ["Breaking change", "Breach"],
  ["Unlock critical"],
  ["A brand new label"],
]);
check("titles drop every label", events.map((it) => it.title), [
  "Stolen API keys hit 400 client accounts",
  "The key store changed its format and broke old keys",
  "A hardware unlock leaked",
  "Some news",
]);

// 5. Colour group of each label: green, red, orange, violet, grey. Matched by label text.
check(
  "colour class per label",
  [
    "Game changer",
    "Breach",
    "Hacks",
    "Breaking change",
    "Unlock critical",
    "Price cut",
    "Price rise",
    "Free tier",
    "Ending soon",
    "Releases",
    "Firmware",
    "Fix",
    "Paper",
    "Study",
    "Test",
    "Data",
    "Policy",
    "Regulation",
    "Dev tools",
    "A brand new label",
  ].map(catClass),
  [
    "cat-gc",
    "cat-red",
    "cat-red",
    "cat-red",
    "cat-red",
    "cat-orange",
    "cat-orange",
    "cat-orange",
    "cat-orange",
    "cat-violet",
    "cat-violet",
    "cat-violet",
    "cat-teal",
    "cat-teal",
    "cat-teal",
    "cat-teal",
    "cat-pink",
    "cat-pink",
    "cat-def",
    "cat-def",
  ]
);
check("colour class ignores case and extra spaces", catClass("  game   CHANGER "), "cat-gc");
check("badge classes", [catBadgeClass("Game changer"), catBadgeClass("Breach"), catBadgeClass("Paper"), catBadgeClass("Policy"), catBadgeClass("Dev tools")], [
  "tag cat cat-gc",
  "tag cat cat-red",
  "tag cat cat-teal",
  "tag cat cat-pink",
  "tag cat cat-def",
]);

// 6. Markdown export: two labels go on one line, comma and space.
const md = await buildMarkdown({
  origin: "https://digest-reader.freebuff.site",
  pagePath: "/",
  title: "Synthetic test",
  filters: [],
  rows: models.map((it, idx) => ({
    title: it.title,
    topic: "models",
    date: "2026-12-22",
    idx,
    cat: it.cat,
    cats: it.cats,
  })),
  bodyFor: (it) => it.text || "",
});
check("export: heading shows both labels", md.includes("`Dev tools, Game changer`"), true);
check("export: one Category line per item", md.includes("- Category: Dev tools, Game changer\n"), true);
check("export: single label line", md.includes("- Category: Ending soon\n"), true);
check("export: not one Category line per label", md.includes("- Category: Dev tools\n"), false);

// 7. Old stored item with only cat still exports one label.
const mdOld = await buildMarkdown({
  origin: "https://digest-reader.freebuff.site",
  pagePath: "/",
  title: "Synthetic test",
  filters: [],
  rows: [{ title: "Old item", topic: "algo", date: "2026-12-20", idx: 0, cat: "Paper" }],
  bodyFor: () => "text",
});
check("export: old row with cat only", mdOld.includes("- Category: Paper\n"), true);

console.log(failed ? `\n${failed} check(s) failed.` : "\nAll checks passed.");
process.exit(failed ? 1 : 0);
