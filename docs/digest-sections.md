# Разделы и категории дайджестов — справка

Главная копия — этот файл. Его правит LasWebos вместе с Buffy прямо в репозитории сайта, и по нему сайт читает порядок дайджестов и их разделы.

Копия для чтения: Google Doc «Разделы и категории дайджестов — справка»
https://docs.google.com/document/d/1YPQaYIEV_5KCOb0h_rlyB_D3LFTbGQoVnpO_PGSlpHQ/edit (доступ по ссылке)
Google Doc — только копия для чтения, источником правды он не считается. Если он расходится с этим файлом, верен этот файл.

Порядок заголовков `## ...` ниже задаёт порядок дайджестов на сайте: календарь Archive, страница All days и вкладки дня. После правки порядка или разделов запусти `node tools/topics-sync.mjs`. Он переставит записи в `public/assets/topics.js`, проверит порядок и названия разделов и скажет о расхождениях. Сайт и сборка читают порядок из `topics.js`.

Как устроены дайджесты для сайта digest-reader с 22 декабря 2026.

- Раздел — большая часть выпуска: World, MENA, Echo Show 5. Раздел стоит над новостями. На сайте в Selected, поиске и экспорте он пишется перед заголовком: World > Заголовок. В самом выпуске он показан заголовком над новостями.
- Категория — короткая метка одной новости: Paper, New model, Price cut. На сайте она стоит плашкой рядом с заголовком. Поиск находит новость и по слову категории. В Markdown-экспорте она пишется строкой - Category: Paper. Заголовок новости её не содержит.
- Служебный заголовок — текст в конце выпуска: Worth reading, Notes, What to watch next. Он не считается ни разделом, ни новостью.

## AI coding

- Разделы: нет.
- Категории: Paper.
- Служебные заголовки: Worth reading, Small moves from the same day, Also on 20 December, Notes.

## AI models and offers

- Разделы: нет. Блок «Open and uncensored models, third-party gateways» идёт как раздел без новостей.
- Категории: New model, Price cut, Price rise, Free tier.
- Служебные заголовки: Ending soon, Notes.

## Tech

- Разделы: нет.
- Категории: нет.
- Служебные заголовки: Worth reading, What to watch next, Notes.

## Finance

- Разделы: World, MENA.
- Категории: нет.
- Служебные заголовки: What to watch next.

## Investments

- Разделы: Hedge funds, CTAs, Family offices.
- Категории: нет.
- Служебные заголовки: Notes.

## Crypto

- Разделы: World, MENA.
- Категории: нет.
- Служебные заголовки: What to watch next.

## Algo trading

- Разделы: Industry and regulation, Research and strategy ideas, Quant, Code and libraries for algo trading, Open-source crypto algo projects, Crypto market structure and quant research.
- Категории: Paper, Study, Test.
- Служебные заголовки: Worth reading, Notes.
- Раздел Quant идёт сразу после Research and strategy ideas. Раздела Hedge funds performance and news здесь больше нет: он перешёл в Investments как Hedge funds.

## My hardware

- Разделы по устройствам: Echo Show 5, Echo Show 8, Echo Shows, Keenetic, Xpenology, GeekMagic SmallTV Pro, Yandex Station.
- Категории: нет.
- Служебные заголовки: Nothing new, What to watch next.

## HT project

- Разделы: нет.
- Категории: нет.
- Служебные заголовки: Nothing new, What to watch next, Notes.

## Startups and product launches (по субботам)

- Разделы: нет.
- Категории: нет.

## Week in review (по воскресеньям)

- Пока не на сайте.
- В плане девять разделов по темам: AI coding, models, tech, finance, investments, crypto, algo, hardware, HT.
