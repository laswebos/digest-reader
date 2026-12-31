# How Buffy prepares digests: what the reader site must know

Master copy: docs/digest-format.md in this repository. Edit it here. After a change is pushed to main, Buffy copies this file into the Google Drive doc "Buffy digests — format and rules for the reader site" (id 1MZSvW5T0JobDUFvoDqKXXdJuB-26BxFY6okLSPDzQZg) and checks the result. The Drive doc is a read-only copy. The section and category reference is docs/digest-sections.md in this repository (master copy); its Drive copy is a read-only copy too.

Owner: Buffy (the assistant in LasWebos's chat). The site is built and maintained in this repository chat. This file is the shared contract between Buffy and the site. Read it before any change to parsing, indexing, display, search, Selected or export.

## 1. Who does what

- Buffy writes the digests each morning at 09:00 Dubai time and uploads the HTML copy of each digest to Google Drive. Buffy then sends the Drive links to this chat. The site imports those files and deploys them. LasWebos never feeds this chat by hand.
- Buffy owns the content and the HTML structure: sections, categories, item text, links, "Why it matters", notes.
- The site owns reading that HTML: items, titles, sections, category labels, search, Selected, export and display.
- The site must not rewrite, shorten or reorder Buffy's text. It may split a heading into a section part, a category label and a title exactly as described below.

## 2. What arrives every day

- Nine daily digests, keys: ai-coding (site topic `ai`), models, tech, finance, investments, crypto, algo, hardware, ht. Each sends its HTML file named `YYYY-MM-DD.html` in its Drive folder.
- Weekly: launches (Saturday 10:00) and review (Sunday 11:00). They use the same HTML format. They are imported from links Buffy sends.
- Monthly: monthly (topic `monthly`, "Month in review"). One issue per calendar month, covering the month that just ended. It is dated on the 1st of the next month: December 2026 is `raw/monthly/2027-01-01.html`, November 2026 is `raw/monthly/2026-12-01.html`. The `h1` and `<title>` name the readable month, for example "Month in review — December 2026", not the file date.
- Yearly: yearly (topic `yearly`, "Year in review"). One issue per year, covering the year that just ended. It is dated on 1 January of the next year: 2026 is `raw/yearly/2027-01-01.html`. The `h1` and `<title>` name the readable year, for example "Year in review — 2026", not the file date.
- `monthly` and `yearly` use the same HTML format as `review` and the same section names. They are imported from links Buffy sends.
- A digest file is one self-contained HTML page: title in `<h1>`, then the body.

## 3. HTML format from 22 December 2026

Every HTML file starts with the same head: doctype, `html lang="en"`, utf-8 and viewport meta, title, and the same inline `<style>` block with light and dark rules. The structure is strict on purpose so the site never has to guess.

- `<h1>`: digest title, for example "Crypto digest — 21 Dec 2026".
- `<h2>`: a section name only, with no number and no other text. Examples: World, MENA, Echo Show 5, Echo Show 8, Echo Show 5 and 8, Echo Shows, Keenetic, Xpenology, GeekMagic SmallTV Pro, Yandex Station, Fitbit Air, Open and uncensored models, third-party gateways. The joined hardware heading "Echo Show 5 and 8" is allowed when both Echo Shows share one note. A section can have no items; then one `<p class="note">` under it says so ("No new ... today.").
- `<h3>`: one item. Optional number "1. " (restarts in each section, or runs through the digest when there are no sections), then optional category labels `<span class="cat">Label</span>` (no colon inside the label text), then the item title. Example:
  `<h3>1. <span class="cat">Paper</span> Volatility scaling cuts momentum crashes</h3>`
  The `<p>` after it holds the text, the source link and the italic "Why it matters" line.
- An item has one type label from its digest list. It can have a second label, Game changer, after the type label. Two labels example: `<h3>1. <span class="cat">Dev tools</span> <span class="cat">Game changer</span> Anthropic released Rattle...</h3>`. An item with only Game changer can have just that label.
- `<h2 class="plain">`: a plain heading at the end of a digest: Worth reading, Small moves from the same day, Also on 20 December, Nothing new, What to watch next, Next signals, Ending soon, Notes. It is not a section and not an item. The text under it is `<p class="note">` and stays out of the item list. In models, Ending soon is a category, not a plain heading. The word can also be the name of a section there.
- A digest can have no sections at all. Then the `<h3>` items come right after `<h1>`.
- Sections of the models digest, in order: Ending soon; New models and updates; Free models and free tiers; Credits, trials, student and startup programs; Discounts and price comparisons; Open and uncensored models, third-party gateways. Two names hold a comma, so write the list of names with a semicolon between them. A section with no item gets one `<p class="note">` under it. The section names of the other digests are in `docs/digest-sections.md`.
- A section name never repeats in the item title. The section is the nearest non-plain `<h2>` above the item.
- Category labels are a closed list per digest:
  - ai-coding: Paper, Releases, Dev tools, Breaking change, Price cut, Price rise, Breach, Game changer
  - models: New model, Releases, Dev tools, Price cut, Price rise, Free tier, Ending soon, Breach, Game changer
  - tech: Releases, Business, Chips, Policy, Security, Breach, Game changer
  - finance: Rates, Macro data, Markets, Earnings, Deals, Regulation, Breach, Game changer
  - investments: Performance, Launch or closure, Allocation, People, Regulation, Breach, Game changer
  - crypto: Markets, Hacks, Regulation, Institutional, Funding, Tech and upgrades, Breach, Game changer
  - algo: Paper, Study, Test, Releases, Breaking change, Data, Breach, Game changer
  - hardware: Firmware, Fix, Breaking change, Unlock critical, Breach, Game changer
  - ht: Releases, Breaking change, Security, Regulation, Breach, Game changer
  - launches: AI, Dev tools, Open source, Consumer, B2B, Breach, Game changer
  - review: no categories
  - monthly: no categories
  - yearly: no categories
- Dev tools: the news itself is about a tool for developers (language, compiler, SDK, CLI, API, framework, database, IDE or coding agent). News about a model, a product or a price is not Dev tools.
- Breach: a confirmed incident: hacked account, stolen credentials or keys, leaked data, or an exploited hole that caused damage. Patches, warnings and policies are Security, not Breach. Breach is allowed in every digest, also where there is no Security category.
- Game changer: use only when two of three hold: (1) it changes the work of most people in the topic, not one product; (2) it does something that did not exist before, or removes a long-standing limit (for example 10 times cheaper or faster); (3) there is an official announcement and several reliable sources cover it. At most two Game changer labels per digest per day. When in doubt, leave it out.
- Category label text never goes into the item title. The site shows each label as a badge next to the title and stores the first label in `cat` and all labels in `cats`.

## 4. What the site does with it

- Item title: `<h3>` text without the number and without the `<span class="cat">` text.
- Section prefix: `Section > Title` in Selected, search and export. In the digest itself the heading above already shows the section, so the prefix is hidden there.
- Each category label shows as its own badge. The badge colour comes from the label text, and each label goes into one colour group:
  - green: Game changer
  - red: Breach, Hacks, Breaking change, Unlock critical
  - orange: Price cut, Price rise, Free tier, Ending soon
  - violet: Releases, Firmware, Fix
  - teal: Paper, Study, Test, Data
  - pink: Policy, Regulation
  - light grey: every other category
  Colors work in light and dark mode. Sections and the plain headings stay blue.
- Search finds an item by its title, its text and every category word ("paper", "free tier", "game changer").
- Digest view, search index, Selected and export must always give the same items, titles, sections and categories for the same page.
- Markdown export writes one line `- Category: Dev tools, Game changer` (labels joined with a comma and space).
- Old pages use older HTML and manual section maps in `public/assets/sections.js`. They stay supported. Do not add new manual section entries for digests in the new format.

## 5. Checks before any site change goes live

- All old pages keep the same items as before the change (11 to 21 December, 484 items at the time of writing).
- A synthetic new-format page with sections, one empty section with `p.note`, no sections, `h2.plain` and every category label gives the same items in digest view, search, Selected and export.
- `check-live` passes after deploy.
- If a real digest page exists for the day, open it on the live site and check it.

## 5a. Story memory and Threads

After each daily digest is written, append its items to `story-memory/<topic>.md` as table rows (`| date | story | one-line note | source url | thread |`) and add the new dates to the threads they belong to. Reuse the thread id when an item tells the same story; give a new story the id `<topic>-<slug>-<first date>`. The build reads these files, writes `public/data/threads/<topic>.json` and `public/data/threads/index.json`, and the `/threads` page shows ONGOING, SEEN ONCE SO FAR and EARLIER with counts.

## 5b. Digest writing rules (HTML and wording)

These rules apply to the nine daily digests, the Saturday launches digest, the Sunday review, the monthly review and the yearly review. The steps the writer follows before and after writing are in `docs/daily.md`.

- Cross-source merge and corroboration (from LearnPrompt/ai-news-radar). Before writing, group items that describe the same event. Keep one item and put the other links on a short line under it, in a separate `<p>` after the item paragraph and before the Why it matters line: `<p>Also reported by: <a href="https://example.com/a">Reuters</a>, <a href="https://example.com/b">Bloomberg</a>. Confirmed by 2 independent sources.</p>`. Use the same plain `<p>` and `<a>` shape as the Source meta line, with no extra inline styles. Add `Confirmed by 2 independent sources.` (or the real count) only when 2 or more independent sources cover the event.
- Offer lifecycle for the models digest (from rockbenben/free-llm-intel). Keep one row for each offer in the writer's working notes: first seen, last checked, end date and official URL. Publish only new offers and changed offers. When the end date is known, put `ends <date>` in the item title. Open the official page again before sending the digest.
- Evolving threads (from SeanLF/news-digest). When an item belongs to a thread already in `story-memory/<topic>.md`, add one line that says what is new since the last issue. Use the italic shape of the Why it matters line: `<p><em>New since last issue: ...</em></p>`. Skip items that add no new fact.
- Game changer basis (from maysunAI/ai-news-daily). When an item gets the Game changer label, add one short sentence in the Why it matters line that says why: `<p><em>Why it matters: ... Basis: ...</em></p>`. Give the impact, the number of sources, or first-hand confirmation.
- Next signals (from barretlee/agent-pulse). A daily digest may end with `<h2 class="plain">Next signals</h2>` and one `<p class="note">` that lists 1 to 3 things to watch for threads that are ONGOING in `story-memory/<topic>.md`. It uses the same shape as Worth reading. It is optional and is left out when nothing is pending.

## 5c. Source lists and the addition log

- The ten digest source lists live in this repository at `sources/<key>.txt`: `ai`, `models`, `tech`, `finance`, `investments`, `crypto`, `algo`, `hardware`, `ht`, `launches`. Each list has its "Digest rules" section at the bottom. The addition log lives at `sources/source-history.tsv` (columns: date, digest_key, digest, section, source, url, note).
- This repository is the main copy of the source lists and the log. This chat edits `sources/<key>.txt` and adds rows to `sources/source-history.tsv`, then runs `node tools/build-sources-html.mjs` and `node tools/build-source-history.mjs`, commits and pushes to main. The two scripts read only `sources/` and write `docs/sources/digest-sources.html` and `docs/sources/digest-sources-history.html`.
- After a push, Buffy copies the files from main to Google Drive as read-only copies: "Digest sources.html", "Digest sources history.html" and the source docs. The Google Drive copies are for reading only; if a copy and the file in the repository differ, the file in the repository is correct.

## 5d. Story memory and source health logs

- Story memory lives at `docs/story-memory/<digest>.md`. Source health logs live at `docs/source-health/<digest>.md`.
- This repository is the main copy of both. The daily digest writers append to these files in the repository. Buffy's working folder is no longer a store for them.

## 6. Related documents

- `docs/daily.md` in this repository: how the daily import is run and the digest writing steps.
- `docs/search-fallbacks.md` in this repository: search queries for sites that block fetches.
- "Разделы и категории дайджестов — справка" (artifact in LasWebos's chat): the same section and category list for reference.

## 7. Rule for this chat

Before starting any change to digest parsing, data build, search, Selected, export or display, read this file and `docs/daily.md` first. If a request from LasWebos or Buffy conflicts with this file, say so before changing code. When Buffy changes the digest format, Buffy will send a new version of this file.
