import { writeFileSync } from "node:fs";

const HEAD =
  '<!doctype html>\n<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>TITLE</title><style>body{font:16px/1.55 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;max-width:760px;margin:24px auto;padding:0 16px;color:#1b1f24;background:#fff}a{color:#0b62d6}h1{font-size:26px;line-height:1.2;margin:.2em 0 .6em}h2{font-size:20px;margin:1.4em 0 .4em}p{margin:.5em 0}@media(prefers-color-scheme:dark){body{background:#111417;color:#dde3e8}a{color:#7ab3ff}}</style></head><body>\n';
const M = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const S = ["Industry and regulation","Research and strategy ideas","Quant","Code and libraries for algo trading","Open-source crypto algo projects","Crypto market structure and quant research"];
const days = [];
const add = (d, w, notes = []) => days.push({ d, w, notes });
const it = (sec, cat, title, text, srcName, srcDate, url) => ({ sec, cat, title, text, srcName, srcDate, url });
const IND = 0, RES = 1, CODE = 3, OSS = 4, CMS = 5;

add("2026-05-01", [], [{ h: "Notes", t: "No dated algo item for 1 May. The first changelog and paper entries land on 2 May." }]);

add("2026-05-02", [
  it(RES, "Paper", "Order-book state beats raw flow as a toxicity signal on BTC perps",
    "Lawrence Chang tests whether local book conditions predict short-horizon returns and adverse selection for passive buyers. Using Binance level-2 snapshots joined to trades, he builds a flow-adjusted bid-absorption proxy. It carries more information than directional flow alone, and heavier selling against thin best-bid depth predicts worse passive-buy outcomes.",
    "SSRN", "2 May", "https://papers.ssrn.com/sol3/papers.cfm?abstract_id=6693260"),
], []);

add("2026-05-03", [], [{ h: "Notes", t: "A quiet Sunday. No changelog or paper entry on 3 May." }]);
add("2026-05-04", [], [{ h: "Notes", t: "No dated algo item for 4 May. Binance posted changes on 6 May." }]);
add("2026-05-05", [], [{ h: "Notes", t: "No dated algo item for 5 May." }]);

add("2026-05-06", [
  it(CODE, "Releases", "Binance adds a shutdown warning to its WebSocket feeds",
    "The spot API now sends a serverShutdown event ten minutes before a disconnect, on both the WebSocket API and the stream feeds. Binance also changed the PERCENT_PRICE, PERCENT_PRICE_BY_SIDE, MIN_NOTIONAL and NOTIONAL filters. The deploy started at 06:00 UTC on 8 May and could take hours.",
    "Binance", "6 May", "https://developers.binance.com/docs/binance-spot-api-docs"),
  it(CMS, "Releases", "Deribit publishes the first Starbase API release",
    "Starbase v1.0 sets out the timetable for the exchange's new low-latency gateway. Member and API key creation opens on 13 July with four SBE order entry endpoints for testing. Full order entry for all derivatives goes live on 20 July.",
    "Deribit", "6 May", "https://docs.deribit.com/changelogs/starbase"),
], []);

add("2026-05-07", [
  it(CODE, "Releases", "Kraken lets partner brokers tag their orders",
    "Spot REST added a broker parameter to AddOrder and AddOrderBatch for firms in the API Partner Program. It is a small change, but it lets a broker attribute flow it sends for clients. The parameter is optional and old calls keep working.",
    "Kraken", "7 May", "https://docs.kraken.com/exchange/changelog"),
  it(CODE, "Breaking change", "Crypto.com resolves attached-order type from the instrument",
    "The Advanced Order Management API now picks SPOT_ATTACH or DERIV_ATTACH from the instrument instead of the call. DerivAttach gained isolation_id, leverage and isolated_margin_amount on the primary leg. Standalone take-profit and stop-loss orders no longer need an isolation_id.",
    "Crypto.com", "7 May", "https://exchange-docs.crypto.com/exchange/v1/rest-ws/index.html"),
  it(CODE, "Releases", "OKX adds a demo balance endpoint",
    "The new endpoint changes the balance of a demo trading account, so a test run can start from a set amount. OKX limits it to the demo environment. It is useful for replaying a strategy with the same starting capital each time.",
    "OKX", "7 May", "https://www.okx.com/docs-v5/log_en"),
  it(RES, "Paper", "A closed-form rule for when to cancel and reroute an order",
    "Ben Duncanson models routing in a fragmented market as a threshold on queue position. The value of a resting order falls as its place in the queue slips, and the paper derives a cancellation threshold that rises with rerouting cost. In simulation the rule lifts the fill rate to 100% against 63.3% for best-price routing when the queue position is already poor.",
    "SSRN", "7 May", "https://papers.ssrn.com/sol3/papers.cfm?abstract_id=6730443"),
], []);

add("2026-05-08", [], [{ h: "Notes", t: "No dated algo item for 8 May. Exchange and paper news resumes on 9 May." }]);

add("2026-05-09", [
  it(CMS, "Releases", "OKX opens event contracts to its liquidity provider programme",
    "ELP status now covers event contracts, and ELP takers face a new restriction. The programme gives makers better terms in return for firm quotes. The change widens the venue's market-making rules into prediction-style products.",
    "OKX", "9 May", "https://www.okx.com/en-us/help/section/announcements-api"),
], []);

add("2026-05-10", [], [{ h: "Notes", t: "A quiet Sunday." }]);

add("2026-05-11", [
  it(CODE, "Breaking change", "Binance blocks a position-mode change when the coin-margined side is open",
    "A change to dual-side position mode on USDⓈ-M futures now syncs the coin-margined account too. If that account holds an open position or order, the request fails with error -4531. The rule takes effect on 13 May, so bots that flip modes must check both books first.",
    "Binance", "11 May", "https://developers.binance.com/en/docs/products/derivatives-trading-usds-futures/change-log"),
  it(CODE, "Releases", "Binance adds a block-trade stream to its spot WebSocket",
    "The new channel <symbol>@blockTrade pushes large privately negotiated trades. It went out at about 07:00 UTC on 12 May. Market makers often miss these prints in the tape, so the stream gives them a direct feed.",
    "Binance", "11 May", "https://developers.binance.com/docs/binance-spot-api-docs"),
], []);

add("2026-05-12", [
  it(CODE, "Releases", "Kraken adds fill-or-kill orders to spot REST",
    "AddOrder and AddOrderBatch accept FOK in the time-in-force field. The order must fill completely and at once or it is cancelled. Until now clients had to emulate this with immediate-or-cancel and their own size check.",
    "Kraken", "12 May", "https://docs.kraken.com/exchange/changelog"),
  it(CODE, "Releases", "Gate puts take-profit and stop-loss into the order call",
    "Spot and futures order endpoints now take TP/SL parameters in the same request as the main order. Clients no longer need a second call to attach an exit. Gate says this cuts the window in which a position sits unprotected.",
    "Gate", "12 May", "https://www.gate.com/announcements/article/51168"),
  it(CODE, "Breaking change", "Bitget changes depth channels and adds broker code support",
    "Bitget removed the checksum field from WebSocket depth channels and added pseq to the futures book channel. Five classic trade endpoints now accept the X-CHANNEL-API-CODE header for rebate tracking. Any client that checked the depth checksum must change its code.",
    "Bitget", "12 May", "https://www.bitget.com/docs/classic/changelog/2026-05"),
  it(OSS, "Releases", "ccxt 4.5.53 adds position history for two venues",
    "The release adds fetchPositionsHistory for Blofin and fetchPositionHistory for Phemex. It also fixes ticker parsing on Bitfinex, tickers on Upbit and the created timestamp for unlisted Gate options. The Go build moved from interface{} to any.",
    "ccxt", "12 May", "https://github.com/ccxt/ccxt/releases/tag/v4.5.53"),
], []);

add("2026-05-13", [], [{ h: "Notes", t: "No dated algo item for 13 May." }]);

add("2026-05-14", [
  it(CMS, "Releases", "OKX moves its matching servers from Hong Kong to Tokyo",
    "The exchange is migrating its trading servers, which changes round-trip times for everyone colocated near the old site. OKX published the schedule for the move on 14 May. Latency-sensitive firms should re-measure before they trust old timing assumptions.",
    "OKX", "14 May", "https://www.okx.com/en-us/help/section/announcements-api"),
  it(IND, "Data", "A third of large credit tickets in Europe now run on autopilot",
    "MarketAxess reports that among its biggest clients, about a third of tickets and 17% of euro investment-grade volume went through Auto-X in the first quarter. For tickets under €5 million, 75% of trades and 52% of volume were automated. Dealers are widening algorithmic pricing at the same time.",
    "MarketAxess", "14 May", "https://www.marketaxess.com/article/the-rise-of-european-credit-automation"),
  it(CODE, "Releases", "OKX adds an order-sharing endpoint",
    "The Signal Clone endpoint builds a share link from an order ID, with instrument, side, leverage, price and exits encoded on the server. It covers USDT-margined perpetuals and needs the feature switched on for the account. Copy-trading tools can now create these links without the app.",
    "OKX", "14 May", "https://www.okx.com/docs-v5/log_en"),
  it(OSS, "Releases", "Polygon ships new Bor and Erigon builds for its proof-of-stake chain",
    "Bor v2.8.0 and Erigon v3.6.0 are the node software for Polygon PoS mainnet. Operators must upgrade to stay in step with the network. Indexers and on-chain trading bots that run their own nodes are the main users.",
    "Polygon", "14 May", "https://forum.polygon.technology/t/bor-v2-8-0-and-erigon-v3-6-0/21875"),
], []);

add("2026-05-15", [], [{ h: "Notes", t: "No dated algo item for 15 May." }]);

add("2026-05-16", [
  it(OSS, "Releases", "NexusTrader fixes Binance futures stream routing",
    "Version 0.3.38 of the open-source trading stack follows 0.3.37, which pointed Binance futures kline streams at the routed market endpoints. The project ships small, frequent builds. The change matters to anyone who took stale candles from the old endpoint.",
    "GitHub", "16 May", "https://github.com/Quantweb3-com/NexusTrader/releases"),
], []);

add("2026-05-17", [], [{ h: "Notes", t: "A quiet Sunday." }]);

add("2026-05-18", [
  it(OSS, "Releases", "NautilusTrader adds continuous futures and a market-maker example",
    "Version 1.227.0 adds continuous futures for aggregated bars and a purge_instrument cache call. The Rust runtime gains file logging controls, and the repo gains a CompositeMarketMaker example that quotes around mid and skews on a synthetic signal. Execution testers can now flag marketable orders and rejected modifies.",
    "GitHub", "18 May", "https://github.com/nautechsystems/nautilus_trader/releases/tag/v1.227.0"),
  it(CODE, "Releases", "Kraken stops failing on enum values it cannot decode",
    "Derivatives REST v1 adds an unknown value to order direction, order type, trigger signal, trigger side, trailing-stop units and several position fields. The change stops a client from crashing when the exchange adds a new value. Old code keeps working.",
    "Kraken", "18 May", "https://docs.kraken.com/exchange/changelog"),
  it(RES, "Paper", "Execution risk, not price, decides which order type traders send",
    "Yunshen Long and Zifu Wei study order-level data from Chinese A-shares. Market orders lose money after the fact, and the losses depend on the state of the book. When they build counterfactual limit orders, the cheaper option carries large, predictable execution risk, and a choice model shows that risk drives order submission more than price.",
    "SSRN", "18 May", "https://papers.ssrn.com/sol3/papers.cfm?abstract_id=6790110"),
], []);

add("2026-05-19", [
  it(RES, "Paper", "Watching the book changes what a market maker can learn",
    "Maran and Restelli model a maker who posts quotes against traders with private values. A trade hides the trader's value, but no trade reveals information about supply and demand. They show this feedback makes the problem learnable and give an elimination algorithm with square-root regret, without smoothness assumptions on the value distribution.",
    "arXiv", "19 May", "https://arxiv.org/abs/2605.19584"),
  it(CMS, "Paper", "Most machine-learning bitcoin signals die at ten basis points",
    "The authors test XGBoost, LSTM and iTransformer on about 70,000 hourly BTC-USDT returns from 2018 to 2026 with a 27-fold walk-forward. All three make money before costs in some setups, and sign-based strategies lose it once costs reach ten basis points. A filter that trades only when the forecast beats a cost threshold cuts turnover and brings profit back.",
    "arXiv", "19 May", "https://arxiv.org/abs/2606.00060"),
  it(CODE, "Breaking change", "Deribit rejects edits to the mmp flag and to quote orders",
    "From release 19.05.2026, sending a different mmp value on edit returns Invalid params. Editing a quote-originated order now returns order_not_found and leaves the quote open instead of cancelling it. In reject-taker self-match prevention, the taker may now be cancelled rather than rejected, with a cancel_reason set.",
    "Deribit", "19 May", "https://docs.deribit.com/changelogs/jsonrpc"),
], []);

add("2026-05-20", [
  it(IND, "Study", "EU energy regulator flags algo controls in power and gas trading",
    "ACER's quarterly REMIT report restates the duty on firms that use algorithmic trading in energy markets. They must keep effective systems and risk controls, apply thresholds that stop bad orders, and have a plan for system failure. The report also covers testing and monitoring duties.",
    "ACER", "20 May", "https://www.acer.europa.eu/sites/default/files/REMIT/REMIT%20Reports%20and%20Recommendations/REMIT%20Quarterly/ACER-REMIT-Quarterly-Q1-2026.pdf"),
  it(CODE, "Releases", "OKX moves its REST base URL to a new domain",
    "openapi.okx.com now serves global REST traffic and is the recommended address. The old okx.com address still works and is not being retired. WebSocket hosts stay the same.",
    "OKX", "20 May", "https://www.okx.com/docs-v5/log_en"),
], []);

add("2026-05-21", [
  it(IND, "Study", "IOSCO asks whether closing auctions carry too much of the day's volume",
    "The consultation looks at how liquidity moves through the trading day and why so much activity gathers at the close. It also covers extended trading hours for equity venues. Regulators want evidence before they change rules for closing auctions.",
    "IOSCO", "21 May", "https://www.iosco.org/news/pdf/IOSCONEWS795.pdf"),
  it(RES, "Paper", "An LLM loop evolves bitcoin strategies better than a fixed search",
    "MadEvolve, a general optimiser built for cosmology, is applied to trading. The authors use large language models to propose and refine feature sets, signals and rules on bitcoin data. They report gains on every task in their simulation and backtest setup.",
    "arXiv", "21 May", "https://arxiv.org/abs/2605.23007"),
  it(CODE, "Releases", "Crypto.com puts DCA, TWAP, grid and funding-arbitrage bots behind the API",
    "The exchange added a Trading Bot API with calls to create, pause, resume, update and stop a bot, plus a call for its executions. Bot types are DCA, TWAP, GRID and FUNDING_ARBITRAGE. The same release added product_type to the instruments response.",
    "Crypto.com", "21 May", "https://exchange-developer.crypto.com/exchange-non-us/v1/docs/api/rest-change-log"),
  it(CODE, "Releases", "BitMEX exposes which book a trade came from",
    "Execution history and the execution WebSocket topic now carry a tradePool field set to Primary or Secondary. Order edits accept millisecond expiryTime, while the api-expires fallback stays at one-second resolution. DMMReprice is no longer allowed on secondary-pool orders.",
    "BitMEX", "21 May", "https://www.bitmex.com/app/static/md/en-US/apiChangelog"),
  it(CMS, "Breaking change", "OKX removes the order-book checksum in June",
    "The checksum field goes from WebSocket order book channels on 2 June in the demo environment and 23 June in production. OKX says the field costs feed efficiency. Clients that compare checksums to spot a lost message must find another check.",
    "OKX", "21 May", "https://www.okx.com/en-gb/help/okx-order-book-channels-checksum-field-deprecation"),
], []);

add("2026-05-22", [
  it(CODE, "Releases", "Bybit sells a dedicated route to brokers and heavy API users",
    "Broker Dedicated Connection uses private routing to cut latency swings seen on the public API. It covers SBE order entry, private WebSocket pushes, BBO and level-50 books. Spot, linear and inverse futures and options are all supported.",
    "Bybit", "22 May", "https://announcements.bybit.com/en/article/broker-dedicated-connection-is-now-live-bltc962852a596a5d80"),
  it(CODE, "Releases", "The Coinbase Python client accepts Ed25519 keys",
    "coinbase-advanced-py 1.8.3 adds EdDSA keys beside the older ECDSA ones. The client detects the key type from the secret and takes SEC1 PEM, PKCS8 PEM or raw base64. Users can move to keys issued by the Coinbase developer portal.",
    "GitHub", "22 May", "https://github.com/coinbase/coinbase-advanced-py/blob/master/CHANGELOG.md"),
  it(RES, "Paper", "Optimal quoting of every limit order, not just the trading speed",
    "Fenghui Yu solves for how each limit order in a metaorder should be quoted over time. The model carries signal drift, price impact, inventory risk and fill risk, with fills arriving as point processes that depend on the quotes. It gives explicit solutions for four objectives, including CARA utility with an inventory penalty.",
    "arXiv", "22 May", "https://arxiv.org/abs/2605.24242"),
  it(CODE, "Releases", "OKX adds a custody filter to asset bills",
    "Asset bills details now take an optional thirdPartyType parameter for master accounts bound to several custody providers. If the caller leaves it out, the API answers for Copper, as before. The change keeps old queries working.",
    "OKX", "22 May", "https://www.okx.com/docs-v5/log_en"),
], []);

add("2026-05-23", [
  it(OSS, "Releases", "Jesse gives AI coding tools a way into backtests",
    "Version 2.1.3 added a Model Context Protocol server so Claude, Cursor and Codex can run backtests, import candles and edit strategies. Version 2.1.4 adds setup instructions and saves searchable notes for sessions started that way. Both builds also add a log download for live and paper runs.",
    "Jesse", "23 May", "https://jesse.trade/releases"),
  it(OSS, "Releases", "go-trader adds a two-leg pairs backtester",
    "Version 0.65.0 adds a pairs backtester that runs both legs together and an invert_signal switch. It also cuts the burst of /info calls that tripped rate limits. The project is a small Go trading stack for crypto venues.",
    "GitHub", "23 May", "https://github.com/richkuo/go-trader/releases/tag/v0.65.0"),
], []);

add("2026-05-24", [
  it(RES, "Paper", "Risk-sensitive market making with an entropy term that still converges",
    "Tenghan Zhong studies a dealer with finite inventory under exponential utility and inventory penalties. The paper builds a discrete entropy-regularised Bellman operator that applies the log-sum-exp to certainty-equivalent scores, not to a risk-neutral reward. It proves uniform convergence to the continuous-time value at a stated rate.",
    "arXiv", "24 May", "https://arxiv.org/abs/2605.24878"),
], []);

add("2026-05-25", [
  it(IND, "Releases", "Johannesburg Stock Exchange proposes tighter algo and access rules",
    "The JSE published draft rule changes that make brokers and other trading-service providers directly control and monitor market access. The aim is to lower the risk of a rogue algorithm or a trading error disrupting the market. The proposals are open for comment.",
    "Bloomberg", "25 May", "https://www.bloomberg.com/news/articles/2026-05-25/top-africa-bourse-to-tighten-algo-trading-market-access-rules"),
  it(IND, "Study", "IOSCO issues a supervisory toolkit for AI in capital markets",
    "The report maps how regulators should supervise AI use by firms and exchanges, from record keeping to testing. It notes that most members still have no AI-specific rulebook. Where they do act, they lean on existing algo-trading duties under MiFID and similar regimes.",
    "IOSCO", "25 May", "https://www.iosco.org/library/pubdocs/pdf/IOSCOPD823.pdf"),
  it(CODE, "Releases", "Bybit lets API takers reach retail price improvement liquidity",
    "Clients can set rpiTakerAccess=true to hit RPI maker orders that rest outside the visible book. At the same price the standard pool fills first, and the RPI pool is used when it prices better or the standard size runs out. The flag defaults to false, so existing code is unchanged.",
    "Bybit", "25 May", "https://announcements.bybit.com/en/article/rpi-liquidity-now-available-to-api-taker-orders-bltb943887bfa4c4d17"),
  it(CMS, "Paper", "Group-normalised policy gradients beat Q-learning on order flow",
    "The authors pair an order-flow state with policy-gradient methods for high-frequency trading. They compare PPO with GRPO and GSPO variants that normalise updates across a group and shape the downside. On AMZN, AAPL and GOOG backtests with spread-scaled rewards, the group-aware policies improve net PnL and drawdown over a Q-learning baseline.",
    "arXiv", "25 May", "https://arxiv.org/abs/2605.25527"),
], []);

add("2026-05-26", [
  it(CODE, "Releases", "WhiteBIT adds a retail flag to limit orders",
    "Create Limit Order and Bulk Limit Order now take a retail flag. The change lets the exchange route or report those orders separately. The API changelog also notes that the flag is optional.",
    "WhiteBIT", "26 May", "https://docs.whitebit.com/changelog"),
], []);

add("2026-05-27", [
  it(OSS, "Releases", "ccxt 4.5.56 fixes MEXC swap order parsing",
    "The release repairs how createswaporder responses are parsed on MEXC. It also restores a release file that had gone missing and skips the Go build for that tag. Small patch releases like this are how the library keeps up with venue changes.",
    "ccxt", "27 May", "https://github.com/ccxt/ccxt/releases/tag/v4.5.56"),
], []);

add("2026-05-28", [
  it(IND, "Study", "Almost two thirds of hedge fund value now trades by algorithm",
    "The TRADE's survey finds 63% of hedge fund respondents send more than half their value through algorithms, up from 59% a year earlier. Those trading more than 80% by algo rose to 32.67% from 28.67%. The share trading only 10% to 20% fell by four points.",
    "The TRADE", "28 May", "https://www.thetradenews.com/beyond-the-data-hedge-fund-algorithmic-usage-shifting-from-optimal-to-essential"),
  it(IND, "Study", "Irish regulator's stance: a black-box algorithm is no defence",
    "A&L Goodbody's May update on Irish fund practice says firms using analytics, AI or algorithmic decisions with retail investors must explain how the systems work. They must show the systems are fair and give redress when outcomes go wrong. Oversight, testing and review are expected.",
    "A&L Goodbody", "28 May", "https://www.algoodbody.com/insights-publications/asset-management-investment-funds-irish-practice-developments-may-2026"),
  it(CODE, "Releases", "Bitget creates a sub-account per AI agent",
    "The new endpoint /api/v2/user/create-agent-subaccount opens a sub-account for one agent instance. A matching enum value marks it as an agent type in the sub-account list. The unified version exposes the same call at /api/v3/user/sub-account/agent-create.",
    "Bitget", "28 May", "https://www.bitget.com/docs/classic/changelog/2026-05"),
  it(RES, "Paper", "Hit ratio is a poor target when client flow is toxic",
    "Bouna Niang extends a stochastic-control model of over-the-counter corporate bond market making. Raw hit-ratio targets mislead when clients differ in adverse selection, so the paper swaps in a residual-quality-adjusted hit ratio. The result is a quoting policy that targets service quality rather than fill count.",
    "arXiv", "28 May", "https://arxiv.org/abs/2605.30643"),
], []);

add("2026-05-29", [], [{ h: "Notes", t: "No dated algo item for 29 May. The freqtrade release came on 31 May." }]);
add("2026-05-30", [], [{ h: "Notes", t: "A quiet Saturday." }]);

add("2026-05-31", [
  it(OSS, "Releases", "freqtrade 2026.5 requires longer JWT secrets and ships a new UI",
    "The monthly release adds PairInformationFilter for screening pairs on market data and raises the minimum JWT token length to 32 characters, which may break existing configs. The Docker image is slightly smaller. FreqUI 3.0.0 moves to Nuxt UI with a reworked chart tooltip.",
    "GitHub", "31 May", "https://github.com/freqtrade/freqtrade/releases/tag/2026.5"),
], []);

let files = 0, items = 0;
for (const d of days) {
  const ymd = d.d, y = ymd.slice(0, 4), m = Number(ymd.slice(5, 7)), dd = Number(ymd.slice(8, 10));
  const label = `${dd} ${M[m - 1]} ${y}`;
  const title = `Algo trading digest — ${label}`;
  let body = `<h1>${title}</h1>\n<p>Algo trading news, research and tooling. Every item names its source.</p>\n`;
  S.forEach((name, idx) => {
    body += `<h2>${name}</h2>\n`;
    const list = d.w.filter((x) => x.sec === idx);
    if (list.length) list.forEach((x, i) => {
      body += `<h3>${i + 1}. <span class="cat">${x.cat}</span> ${x.title}</h3>\n`;
      body += `<p>${x.text} Source: <a href="${x.url}">${x.srcName}, ${x.srcDate}</a>.</p>\n`;
      items++;
    });
    else body += `<p class="note">No new item in this section today.</p>\n`;
  });
  for (const n of d.notes) body += `<h2 class="plain">${n.h}</h2>\n<p class="note">${n.t}</p>\n`;
  writeFileSync(`raw/algo/${ymd}.html`, HEAD.replace("TITLE", title) + body + "</body></html>\n");
  files++;
}
console.log(`wrote ${files} files, ${items} items`);
