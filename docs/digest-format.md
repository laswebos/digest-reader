MASTER COPY. This Google Doc is the master of the shared brief between Buffy and the digest reader site. The repository copy docs/digest-format.md is a mirror of this document. Buffy updates this document; the site chat reads it before work.

# How Buffy prepares digests: what the reader site must know

Главная копия справки: https://docs.google.com/document/d/1R7KIx2HQdAdTYLG3-MSIv1EcLvR9XN4NeIqySqAT238/edit . Файл docs/digest-format.md — зеркало. Перед работой сверься с главной копией; если она расходится с зеркалом, главная копия важнее, а о расхождении скажи Buffy.

Owner: Buffy (the assistant in LasWebos's chat). The site is built and maintained in the digests-site chat. This document is the shared contract between Buffy and the site. Read it before any change to parsing, indexing, display, search, Selected or export.

## 1. Who does what

- Buffy writes the digests each morning at 09:00 Dubai time and uploads the HTML copy of each digest to Google Drive. Buffy then sends the Drive links to the site chat. The site imports those files and deploys them. LasWebos never feeds the site chat by hand.
- Buffy owns the content and the HTML structure: sections, categories, item text, links, "Why it matters", notes.
- The site owns reading that HTML: items, titles, sections, category labels, search, Selected, export and display.
- The site must not rewrite, shorten or reorder Buffy's text. It may split a heading into a section part, a category label and a title exactly as described below.

## 2. What arrives every day

- Eight daily digests, keys: ai-coding (site topic `ai`), models, tech, finance, crypto, algo, hardware, ht. Each sends its HTML file named `YYYY-MM-DD.html` in its Drive folder.
- Weekly: launches (Saturday 10:00) and review (Sunday 11:00). They use the same HTML format. They are imported from links Buffy sends.
- A digest file is one self-contained HTML page: title in `<h1>`, then the body.

## 3. HTML format from 22 December 2026

The structure is strict on purpose so the site never has to guess.

- `<h1>`: digest title, for example "Crypto digest — 21 Dec 2026".
- `<h2>`: a section name only, with no number and no other text. Examples: World, MENA, Echo Show 5, Echo Show 8, Echo Shows, Keenetic, Xpenology, GeekMagic SmallTV Pro, Yandex Station, Open and uncensored models, third-party gateways. A section can have no items; then one `<p class="note">` under it says so ("No new ... today.").
- `<h3>`: one item. Optional number "1. " (restarts in each section, or runs through the digest when there are no sections), then an optional category label `<span class="cat">Paper</span>` (no colon inside the label text), then the item title. Example:
  `<h3>1. <span class="cat">Paper</span> Volatility scaling cuts momentum crashes</h3>`
  The `<p>` after it holds the text, the source link and the italic "Why it matters" line.
- `<h2 class="plain">`: a plain heading at the end of a digest: Worth reading, Small moves from the same day, Also on 20 December, Nothing new, What to watch next, Ending soon, Notes. It is not a section and not an item. The text under it is `<p class="note">` and stays out of the item list.
- A digest can have no sections at all. Then the `<h3>` items come right after `<h1>`.
- A section name never repeats in the item title. The section is the nearest non-plain `<h2>` above the item.
- Category labels are a closed list:
  - algo: Paper, Study, Test
  - models: New model, Price cut, Price rise, Free tier
  - ai-coding: Paper
  - no other digest uses categories
- Category label text never goes into the item title. The site shows it as a badge next to the title and stores it in its own `cat` field.

## 4. What the site does with it

- Item title: `<h3>` text without the number and without the `<span class="cat">` text.
- Section prefix: `Section > Title` in Selected, search and export. In the digest itself the heading above already shows the section, so the prefix is hidden there.
- Search finds an item by its title, its text and its category word ("paper", "free tier").
- Digest view, search index, Selected and export must always give the same items, titles, sections and categories for the same page.
- Old pages (11 to 21 December 2026) use older HTML and manual section maps in `public/assets/sections.js`. They stay as they are. Do not add new manual section entries for digests in the new format.

## 5. Checks before any site change goes live

- All old pages keep the same items as before the change (11 to 21 December, 484 items at the time of writing).
- A synthetic new-format page with sections, one empty section with `p.note`, no sections, `h2.plain` and every category label gives the same items in digest view, search, Selected and export.
- `check-live` passes after deploy.
- If a real digest page exists for the day, open it on the live site and check it.

## 6. Related documents

- `docs/daily.md` in the site repository: how the daily import is run.
- "Разделы и категории дайджестов — справка" (artifact in LasWebos's chat) and the Google Doc "Разделы и категории дайджестов — справка": the section and category list for reference.

## 7. Rule for the site chat

Before starting any change to digest parsing, data build, search, Selected, export or display, read this document (or its mirror `docs/digest-format.md`) first. If a request from LasWebos or Buffy conflicts with this document, say so before changing code. When Buffy changes the digest format, Buffy will update this document and send the new version to the site chat.
