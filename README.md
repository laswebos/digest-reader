# Digest reader

Site for LasWebos daily and weekly digests: digest view, Today page, all-days feed, archive search with filters, Selected items, Markdown and JSON exports, Atom feed, related stories, Sources health and a Status page.

Главная копия справки: https://docs.google.com/document/d/1R7KIx2HQdAdTYLG3-MSIv1EcLvR9XN4NeIqySqAT238/edit . Файл docs/digest-format.md — зеркало. Перед работой сверься с главной копией; если она расходится с зеркалом, главная копия важнее, а о расхождении скажи Buffy.

Перед любой правкой разбора дайджестов, данных, поиска, Selected, экспорта или отображения прочитай docs/digest-format.md.

- [docs/digest-sections.md](docs/digest-sections.md) — главная копия справки «Разделы и категории дайджестов»: порядок дайджестов и их разделы. Правим её на месте. Google Doc — только копия для чтения, источником правды не считается. После правки: `node tools/topics-sync.mjs`.
- [docs/digest-format.md](docs/digest-format.md) — digest format and site contract.
- [docs/daily.md](docs/daily.md) — daily import routine.
