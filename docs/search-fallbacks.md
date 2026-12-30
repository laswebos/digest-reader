# Search fallbacks for blocked sites

Some sites block fetches from the digest writer. Do not retry them. Use the query in this table on Google News, or on the site's own search, instead. Add `after:YYYY-MM-DD` to the query to limit results to recent items. (From cclank/news-aggregator-skill.)

| Digest topic | Site | Search query |
|---|---|---|
| ai, models | Reuters | `site:reuters.com (OpenAI OR Anthropic OR Claude OR "AI model")` |
| tech, finance, investments, crypto | Reuters | `site:reuters.com (technology OR markets OR rates OR crypto)` |
| ai, models | Bloomberg | `site:bloomberg.com (OpenAI OR Anthropic OR "AI model" OR "data center")` |
| tech, finance, investments, crypto | Bloomberg | `site:bloomberg.com (tech OR markets OR rates OR crypto)` |
| ai, models, launches | Reddit | `site:reddit.com (LocalLLaMA OR ClaudeAI OR OpenAI OR cursor)` |
| tech, crypto, algo | Reddit | `site:reddit.com (technology OR CryptoCurrency OR algotrading)` |
| hardware, ht | Reddit | `site:reddit.com (homeserver OR Xpenology OR Keenetic OR "smart home")` |
| hardware, ht | XDA forum | `site:forum.xda-developers.com (Keenetic OR Xpenology OR GeekMagic OR "Echo Show")` |
| hardware, ht | Keenetic news | `site:keenetic.com (firmware OR news OR release)` |
| hardware | SynoCommunity | `site:synocommunity.com (package OR release OR update)` |
| hardware, ht | GeekMagic | `site:geekmagic.com (firmware OR update OR SmallTV)` |
| ai, models | Groq | `site:groq.com (model OR pricing OR release)` |
| ai, models | Cerebras | `site:cerebras.net (model OR inference OR release)` |
| ai, models | Fireworks | `site:fireworks.ai (model OR pricing OR release)` |
| ai, models | DeepInfra | `site:deepinfra.com (model OR pricing)` |
| crypto | Kaiko | `site:kaiko.com (research OR market OR data)` |
| crypto | CryptoQuant | `site:cryptoquant.com (analysis OR exchange OR flow)` |
| crypto | Elliptic | `site:elliptic.co (hack OR laundering OR sanctions)` |
| crypto | SlowMist | `site:slowmist.com (hack OR exploit OR security)` |
| crypto | Rekt | `site:rekt.news (hack OR exploit)` |
| crypto, investments | Galaxy Research | `site:galaxy.com/research (crypto OR market OR report)` |
| hardware, ht | APKMirror | `site:apkmirror.com (app OR update OR release)` |
| hardware, ht | 4PDA | `site:4pda.to (Keenetic OR Xpenology OR firmware OR app)` |
| tech, hardware | Yandex newsroom | `site:yandex.ru/company/news (release OR station OR Alice)` |
| ai | Composer blog | `site:composer.sh (changelog OR release OR update)` |
| investments | Family Capital | `site:familycapital.com (fund OR VC OR "family office")` |
| investments, algo | Eurekahedge | `site:eurekahedge.com ("hedge fund" OR index OR performance)` |
| investments | With Intelligence | `site:withintelligence.com ("asset manager" OR fund OR allocation)` |
| investments, finance | MSCI blog | `site:msci.com/blog (index OR ESG OR market)` |
| investments | Private Equity Wire | `site:privateequitywire.co.uk (deal OR fund OR exit)` |
| launches | F6S | `site:f6s.com (launch OR startup OR funding)` |
| ai, launches | There's An AI For That | `site:theresanaiforthat.com ("new AI tool" OR launch)` |
