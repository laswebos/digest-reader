# Digest reader

Site for LasWebos daily, weekly, monthly and yearly digests: digest view, Today page, all-days feed, archive search with filters, Selected items, Markdown and JSON exports, Atom feed, related stories and a Status page.

Главная копия справки — файл docs/digest-format.md в этом репозитории. Правим его здесь, в этом чате. После пуша в main Buffy переносит этот файл в Google Doc https://docs.google.com/document/d/1MZSvW5T0JobDUFvoDqKXXdJuB-26BxFY6okLSPDzQZg/edit и проверяет результат. Google Doc — только копия для чтения. Если копия в Drive и файл в репозитории расходятся, верен файл в репозитории; о расхождении скажи Buffy.

Перед любой правкой разбора дайджестов, данных, поиска, Selected, экспорта или отображения прочитай docs/digest-format.md.

- [docs/digest-sections.md](docs/digest-sections.md) — главная копия справки «Разделы и категории дайджестов»: порядок дайджестов и их разделы. Правим её на месте. Google Doc — только копия для чтения, источником правды не считается. После правки: `node tools/topics-sync.mjs`.
- [docs/digest-format.md](docs/digest-format.md) — digest format and site contract.
- [docs/daily.md](docs/daily.md) — daily import routine.
