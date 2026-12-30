# Разделы и категории дайджестов — справка

Главная копия — этот файл. Его правит LasWebos вместе с Buffy прямо в репозитории сайта, и по нему сайт читает порядок дайджестов и их разделы.

Копия для чтения: Google Doc «Разделы и категории дайджестов — справка»
https://docs.google.com/document/d/1YPQaYIEV_5KCOb0h_rlyB_D3LFTbGQoVnpO_PGSlpHQ/edit (доступ по ссылке)
Google Doc — только копия для чтения, источником правды он не считается. Если он расходится с этим файлом, верен этот файл.

Порядок заголовков `## ...` ниже задаёт порядок дайджестов на сайте: календарь Archive, страница All days и вкладки дня. После правки порядка или разделов запусти `node tools/topics-sync.mjs`. Он переставит записи в `public/assets/topics.js`, проверит порядок и названия разделов и скажет о расхождениях. Сайт и сборка читают порядок из `topics.js`.

Как устроены дайджесты для сайта digest-reader с 22 декабря 2026.

- Раздел — большая часть выпуска: World, MENA, Echo Show 5. Раздел стоит над новостями. На сайте в Selected, поиске и экспорте он пишется перед заголовком: World > Заголовок. В самом выпуске он показан заголовком над новостями.
- Категория — короткая метка одной новости: Paper, New model, Price cut, Game changer. На сайте она стоит плашкой рядом с заголовком. Поиск находит новость и по слову категории. В Markdown-экспорте она пишется строкой - Category: Paper. Заголовок новости её не содержит.
- У новости одна метка по типу и может быть вторая метка Game changer. В HTML это две плашки подряд: span class cat с типом, затем span class cat с Game changer. Обе показываются и ищутся одинаково. В Markdown-экспорте: - Category: Dev tools, Game changer.
- Dev tools — новость сама про инструмент для разработчика: язык, компилятор, SDK, CLI, API, фреймворк, база данных, окружение или агент для кода. Новость про модель, продукт или цену сюда не идёт.
- Breach — подтверждённый инцидент: взломанный аккаунт, украденные ключи или доступы, утёкшие данные или использованная дыра с ущербом. Патчи, предупреждения и правила — это Security (где она есть), а не Breach. Breach разрешена во всех дайджестах.
- Цвета на сайте: метка попадает в группу по своему тексту.
  - Зелёный: Game changer.
  - Красный: Breach, Hacks, Breaking change, Unlock critical.
  - Оранжевый: Price cut, Price rise, Free tier, Ending soon.
  - Фиолетовый: Releases, Firmware, Fix.
  - Бирюзовый: Paper, Study, Test, Data.
  - Розовый: Policy, Regulation.
  - Светло-серый: все остальные категории.
  - Цвета работают в светлой и тёмной теме. Разделы и служебные метки остаются синими.
- Game changer — ставится только при двух из трёх условий: меняет работу большинства людей в теме; делает то, чего раньше не было, или убирает давний предел; есть официальное объявление и о нём пишут несколько надёжных источников. Не больше двух Game changer за день в одном дайджесте. При сомнении метку не ставят.
- Служебный заголовок — текст в конце выпуска: Worth reading, Notes, What to watch next. Он не считается ни разделом, ни новостью.

## AI coding

- Разделы: нет.
- Категории: Paper, Releases, Dev tools, Breaking change, Price cut, Price rise, Breach, Game changer.
- Служебные заголовки: Worth reading, Small moves from the same day, Also on 20 December, Notes.

## AI models and offers

- Разделы: Ending soon; New models and updates; Free models and free tiers; Credits, trials, student and startup programs; Discounts and price comparisons; Open and uncensored models, third-party gateways.
- Разделы перечислены через точку с запятой, потому что в названиях есть запятые.
- Категории: New model, Releases, Dev tools, Price cut, Price rise, Free tier, Ending soon, Breach, Game changer.
- Служебные заголовки: Notes. Ending soon больше не служебный заголовок. Это категория, и слово Ending soon может стоять и в заголовке раздела.
- Раздел без новостей пишется строкой заметки, как Keenetic в My hardware.

## Tech

- Разделы: нет.
- Категории: Releases, Business, Chips, Policy, Security, Breach, Game changer.
- Служебные заголовки: Worth reading, What to watch next, Notes.

## Finance

- Разделы: World, MENA.
- Категории: Rates, Macro data, Markets, Earnings, Deals, Regulation, Breach, Game changer.
- Служебные заголовки: What to watch next.

## Investments

- Разделы: Hedge funds, CTAs, Family offices.
- Категории: Performance, Launch or closure, Allocation, People, Regulation, Breach, Game changer.
- Служебные заголовки: Notes.

## Crypto

- Разделы: World, MENA.
- Категории: Markets, Hacks, Regulation, Institutional, Funding, Tech and upgrades, Breach, Game changer.
- Служебные заголовки: What to watch next.

## Algo trading

- Разделы: Industry and regulation, Research and strategy ideas, Quant, Code and libraries for algo trading, Open-source crypto algo projects, Crypto market structure and quant research.
- Категории: Paper, Study, Test, Releases, Breaking change, Data, Breach, Game changer.
- Служебные заголовки: Worth reading, Notes.
- Раздел Quant идёт сразу после Research and strategy ideas. Раздела Hedge funds performance and news здесь больше нет: он перешёл в Investments как Hedge funds.

## My hardware

- Разделы по устройствам: Echo Show 5, Echo Show 8, Echo Show 5 and 8, Echo Shows, Keenetic, Xpenology, GeekMagic SmallTV Pro, Yandex Station, Fitbit Air.
- Заголовок Echo Show 5 and 8 разрешён: его пишут, когда у обеих моделей Echo Show одна общая заметка.
- Категории: Firmware, Fix, Breaking change, Unlock critical, Breach, Game changer.
- Служебные заголовки: Nothing new, What to watch next.

## HT project

- Разделы: нет.
- Категории: Releases, Breaking change, Security, Regulation, Breach, Game changer.
- Служебные заголовки: Nothing new, What to watch next, Notes.

## Startups and product launches (по субботам)

- Разделы: нет.
- Категории: AI, Dev tools, Open source, Consumer, B2B, Breach, Game changer.
- Служебные заголовки: нет.

## Week in review (по воскресеньям)

- Пока не на сайте.
- В плане девять разделов по темам: AI coding, models, tech, finance, investments, crypto, algo, hardware, HT.
- Категории: нет.

## Month in review (по первым числам месяца)

- Пока не на сайте.
- Разделы: AI coding; models; tech; finance; investments; crypto; algo; hardware; HT.
- Те же разделы, что у Week in review.
- Категории: нет.
- Служебные заголовки: нет.

## Year in review (1 января)

- Пока не на сайте.
- Разделы: AI coding; models; tech; finance; investments; crypto; algo; hardware; HT.
- Те же разделы, что у Week in review.
- Категории: нет.
- Служебные заголовки: нет.
