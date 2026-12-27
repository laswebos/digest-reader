import { writeFileSync } from "node:fs";
const HEAD =
  `<!doctype html>\n<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>TITLE</title><style>body{font:16px/1.55 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;max-width:760px;margin:24px auto;padding:0 16px;color:#1b1f24;background:#fff}a{color:#0b62d6}h1{font-size:26px;line-height:1.2;margin:.2em 0 .6em}h2{font-size:20px;margin:1.4em 0 .4em}p{margin:.5em 0}@media(prefers-color-scheme:dark){body{background:#111417;color:#dde3e8}a{color:#7ab3ff}}</style></head><body>\n`;
const M = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const S = ["AI coding","Models","Tech","Finance","Investments","Crypto","Algo","Hardware","HT"];
const L = (n, u) => `<a href="${u}">${n}</a>`;

const w1 = `The AI coding digest for this week is on the site and was not gathered again here.`;
const reviews = {
  "2026-05-03": {
    range: "27 April to 3 May",
    s: [
      `The daily AI coding and models digests for this week are on the site. This backfill only adds the topics below, so nothing new is claimed for this section.`,
      `Same as above: see the daily models digest for the week.`,
      `The daily tech digest for the week is on the site.`,
      `The daily finance digest for the week is on the site.`,
      `The investments digest begins on 1 May in this backfill. Its first days carry fund flow notes from Bank of America and the monthly CTA indexes. Source: ${L("Investing.com, 2 May", "https://www.investing.com/news/stock-market-news/equity-rally-extends-as-ctas-rebuild-positions-4654764")}.`,
      `Senators Thom Tillis and Angela Alsobrooks released compromise wording for the Clarity Act on 1 May. It bans interest for simply holding a stablecoin but lets crypto firms keep reward programmes that are not the same as a bank deposit. Source: ${L("CoinDesk, 1 May", "https://www.coindesk.com/policy/2026/05/01/clarity-act-text-lets-crypto-firms-offer-stablecoin-rewards-while-shielding-bank-yield")}.`,
      `The algo week brought a paper on order-book states as a toxicity signal for passive buyers in BTC perpetuals. A flow-adjusted bid-absorption measure beat raw flow. Sources: ${L("SSRN, 2 May", "https://papers.ssrn.com/sol3/papers.cfm?abstract_id=6693260")}.`,
      `No hardware item was found for these days. The Keenetic release came on 5 May.`,
      `The HT digest for this week is on the site. It has nothing dated before 6 May.`,
    ],
  },
  "2026-05-10": {
    range: "4 to 10 May",
    s: [
      `The daily AI coding digest for this week is on the site.`,
      `The daily models digest for this week is on the site.`,
      `The daily tech digest for this week is on the site.`,
      `The daily finance digest for this week is on the site.`,
      `Apollo closed Accord Fund VII at $1.9 billion on 4 May, with family offices among the investors. Inest, a new French multi-family office, opened on 5 May. Sources: ${L("Apollo, 4 May", "https://www.apollo.com/institutional/insights-news/pressreleases/2026/05/apollo-closes-accord-fund-vii-at-1-9-billion-3286630")}, ${L("L'Agefi, 5 May", "https://www.agefi.fr/gestion-privee/actualites/inest-family-office-emerge")}.`,
      `US spot bitcoin funds took in about $1 billion over 4 and 5 May and bitcoin rose past $81,000. On 8 May a failure at AWS stopped Coinbase trading for hours. Sources: ${L("Cointelegraph, 6 May", "https://cointelegraph.com/news/bitcoin-etfs-1-billion-inflows-btc-surge-past-80k")}, ${L("CoinDesk, 8 May", "https://www.coindesk.com/business/2026/05/08/coinbase-disruption-tied-to-aws-outage-draws-criticism-amid-staff-layoffs-and-q1-losses")}.`,
      `Binance added a shutdown warning to its WebSocket feeds, Kraken added a broker tag to orders, and Crypto.com changed how attached orders pick their type. A paper on latency-aware routing gave a closed-form rule for cancelling an order. Sources: ${L("Binance", "https://developers.binance.com/docs/binance-spot-api-docs")}, ${L("Kraken", "https://docs.kraken.com/exchange/changelog")}, ${L("SSRN, 7 May", "https://papers.ssrn.com/sol3/papers.cfm?abstract_id=6730443")}.`,
      `KeeneticOS 5.0.11 came to the Giga KN-1011 on 5 May with a fix for missing wireless-only segments in the extender list. A test report on 6 May showed a KN-3710 extender on 5.1 beta reporting the wrong segments and SSID. Sources: ${L("Keenetic support, 5 May", "https://support.keenetic.com/hero/kn-1011/en/100116-os-5-0.html")}, ${L("Keenetic forum, 6 May", "https://forum.keenetic.ru/topic/28545-510-%D0%BD%D0%B5%D0%BA%D0%BE%D1%80%D1%80%D0%B5%D0%BA%D1%82%D0%BD%D0%B0%D1%8F-%D1%80%D0%B0%D0%B1%D0%BE%D1%82%D0%B0-%D1%8D%D0%BA%D1%81%D1%82%D0%B5%D0%BD%D0%B4%D0%B5%D1%80%D0%BE%D0%B2-%D0%B5%D1%81%D0%BB%D0%B8-%D0%B1%D0%BE%D0%BB%D1%8C%D1%88%D0%B5-2-%D1%81%D0%B5%D0%B3%D0%BC%D0%B5%D0%BD%D1%82%D0%BE%D0%B2")}.`,
      `Binance rewrote margin tiers for eight TradFi perpetuals from 8 May, and PHP shipped security releases for all supported branches on 7 May. Sources: ${L("Binance, 6 May", "https://www.binance.com/en/support/announcement/detail/e2563decc21c49c79f9a45e577c37b46")}, ${L("PHP, 7 May", "https://github.com/php/php-src/releases/tag/php-8.4.21")}.`,
    ],
  },
  "2026-05-17": {
    range: "11 to 17 May",
    s: [
      `The daily AI coding digest for this week is on the site.`,
      `The daily models digest for this week is on the site.`,
      `The daily tech digest for this week is on the site.`,
      `The daily finance digest for this week is on the site.`,
      `QVR Advisors said it would close its fund after a 30% loss, and Perbak wound down two short-focused funds. SPX Capital closed its London office and lost two partners. Sources: ${L("Bloomberg, 13 May", "https://www.bloomberg.com/news/articles/2026-05-13/volatility-hedge-fund-qvr-to-close-after-losing-30-this-year")}, ${L("Bloomberg, 14 May", "https://www.bloomberg.com/news/articles/2026-05-14/schonfeld-backed-perbak-closing-hedge-fund-after-too-short-run")}.`,
      `The Senate Banking Committee advanced the Clarity Act on 14 May, with two Democrats joining every Republican. Bitcoin ETFs lost $635 million in a day on 13 May, and bitcoin slipped under $79,000 on 15 May. Sources: ${L("Reuters, 14 May", "https://www.reuters.com/legal/transactional/us-senate-committee-weigh-crypto-bill-milestone-digital-assets-2026-05-14")}, ${L("CoinDesk, 14 May", "https://www.coindesk.com/markets/2026/05/14/bitcoin-investors-yanked-usd635-million-from-spot-etfs-in-a-day-here-s-what-it-means-for-price")}.`,
      `Kraken added fill-or-kill orders, Gate put take-profit and stop-loss into the order call, and Bitget removed the checksum from its depth channels. Solana's Alpenglow consensus went live for community testing. Sources: ${L("Kraken", "https://docs.kraken.com/exchange/changelog")}, ${L("Unchained, 12 May", "https://unchainedcrypto.com/solanas-alpenglow-goes-live-for-community-testing-as-mainnet-target-moves-to-next-quarter")}.`,
      `techo5 recorded cronos support for its Linux port work on 13 May. Clawdmeter, a Rust firmware for the SmallTV Pro, appeared on 15 May. KeeneticOS 5.1 Beta 2 reached extenders on 14 May. Sources: ${L("GitHub, 13 May", "https://github.com/HuskerMinion/techo5/blob/main/docs/hardware.md")}, ${L("GitHub, 15 May", "https://github.com/MyrikLD/GeekMagic-Clawdmeter")}, ${L("Keenetic support, 14 May", "https://support.keenetic.com/titan/kn-1811/en/100598-os-5-1.html")}.`,
      `Bybit added a level system for TradFi copy traders and cut risk limits from 13 May. Binance began to reject a position-mode change when the coin-margined side is open, with error -4531. The PHP flaws got an outside advisory from CERT-FR on 11 May. Sources: ${L("Bybit, 12 May", "https://announcements.bybit.com/en/article/-tradfi-blt6af292dd81d696fd")}, ${L("Binance, 13 May", "https://developers.binance.com/en/docs/products/derivatives-trading-usds-futures/change-log")}, ${L("CERT-FR, 11 May", "https://cert.cyber.gouv.fr/avis/CERTFR-2026-AVI-0553")}.`,
    ],
  },
  "2026-05-24": {
    range: "18 to 24 May",
    s: [
      `The daily AI coding digest for this week is on the site.`,
      `The daily models digest for this week is on the site.`,
      `The daily tech digest for this week is on the site.`,
      `The daily finance digest for this week is on the site.`,
      `Kuark Capital launched a $400 million Asia technology fund on 19 May. UBS published its family office report on 28 May, outside this week. Source: ${L("Reuters, 19 May", "https://www.reuters.com/markets/wealth/kyle-sus-kuark-capital-launches-400-million-asia-tech-focused-hedge-fund-2026-05-19")}.`,
      `Echo Protocol lost about $77 million to an eBTC minting attack on Monad on 19 May. StablR's euro and dollar tokens lost their pegs on 24 May after a minting exploit. Bitcoin fell to $74,305 on 23 May. Sources: ${L("CoinDesk, 19 May", "https://www.coindesk.com/business/2026/05/19/echo-protocol-suffers-usd76-million-exploit-in-ebtc-minting-attack-on-monad")}, ${L("The Block, 24 May", "https://www.theblock.co/news/regulation/2026-05-24-stablrs-eurr-and-usdr-depeg-after-attacker-mints-13-5-million-in-unbacked-tokens-through-multisig-exploit-402429")}.`,
      `NautilusTrader 1.227.0 added continuous futures and a market-maker example on 18 May. Crypto.com put DCA, TWAP, grid and funding-arbitrage bots behind its API on 21 May. Deribit made three breaking changes on 19 May. Sources: ${L("NautilusTrader, 18 May", "https://github.com/nautechsystems/nautilus_trader/releases/tag/v1.227.0")}, ${L("Crypto.com, 21 May", "https://exchange-developer.crypto.com/exchange-non-us/v1/docs/api/rest-change-log")}.`,
      `KeeneticOS 5.1 Beta 3 fixed VLAN 0 handling in the switch on 20 May. The YandexStation integration reached 3.21.1 on 21 May with wav streaming to the speakers. Sources: ${L("Keenetic support, 20 May", "https://support.keenetic.com/titan/kn-1811/en/100598-os-5-1.html")}, ${L("GitHub, 21 May", "https://github.com/AlexxIT/YandexStation/releases/tag/v3.21.1")}.`,
      `WordPress 7.0 shipped on 20 May, and the core team confirmed PHP 8.5 support on 22 May. Binance changed HUSDT tiers and portfolio-margin collateral on 22 May, and opened copy trading on TradFi futures on 24 May. Sources: ${L("WordPress, 20 May", "https://wordpress.org/news/2026/05/armstrong/")}, ${L("Binance, 22 May", "https://www.binance.com/en/support/announcement/detail/7a9deab7bcad40a69dd61734a577387e")}.`,
    ],
  },
  "2026-05-31": {
    range: "25 to 31 May",
    s: [
      `The daily AI coding digest for this week is on the site.`,
      `The daily models digest for this week is on the site.`,
      `The daily tech digest for this week is on the site.`,
      `The daily finance digest for this week is on the site.`,
      `Mulvaney Global Markets was up 105.5% through April, reported on 28 May. UBS found that 60% of family offices plan to change their asset allocation, the highest share it has recorded. Sources: ${L("Institutional Investor, 28 May", "https://www.institutionalinvestor.com/article/premium/cta-outpacing-peers-triple-digit-gains")}, ${L("UBS, 28 May", "https://www.ubs.com/global/en/media/display-page-ndp/en-20260528-global-family-office-report-2026.html")}.`,
      `Britain sanctioned HTX and a ruble stablecoin issuer on 26 May. BlackRock's bitcoin fund lost $528 million in a day on 27 May, and May ended with $2.4 billion out of US spot bitcoin funds. Sources: ${L("CoinDesk, 26 May", "https://www.coindesk.com/business/2026/05/26/uk-sanctions-huobi-and-ruble-stablecoin-issuer-in-crackdown-on-russia-crypto-networks")}, ${L("CoinDesk, 28 May", "https://www.coindesk.com/markets/2026/05/28/blackrock-s-bitcoin-etf-sheds-usd528-million-the-second-largest-daily-outflow-on-record")}.`,
      `The Johannesburg Stock Exchange proposed tighter algo and market-access rules on 25 May. IOSCO published an AI supervision toolkit and opened a consultation on intraday liquidity. Bybit let API takers reach retail price improvement liquidity. Sources: ${L("Bloomberg, 25 May", "https://www.bloomberg.com/news/articles/2026-05-25-top-africa-bourse-to-tighten-algo-trading-market-access-rules")}, ${L("IOSCO, 25 May", "https://www.iosco.org/library/pubdocs/pdf/IOSCOPD823.pdf")}.`,
      `KeeneticOS 5.1 Beta 4 fixed the extender acquisition error and a WireGuard import error on 28 May. Source: ${L("Keenetic support, 28 May", "https://support.keenetic.com/hero-5g/kn-4110/en/107778-os-5-1.html")}.`,
      `Bybit opened retail price improvement liquidity to API takers on 25 May. Source: ${L("Bybit, 25 May", "https://announcements.bybit.com/en/article/rpi-liquidity-now-available-to-api-taker-orders-bltb943887bfa4c4d17")}.`,
    ],
  },
};

let files = 0;
for (const [ymd, r] of Object.entries(reviews)) {
  const y = ymd.slice(0, 4), m = Number(ymd.slice(5, 7)), dd = Number(ymd.slice(8, 10));
  const label = `${dd} ${M[m - 1]} ${y}`;
  const title = `Week in review — ${label}`;
  let body = `<h1>${title}</h1>\n<p>Backfill issue. The week to ${label}, one section per digest. Every item names its source.</p>\n`;
  S.forEach((name, i) => { body += `<h2>${name}</h2>\n<p>${r.s[i]}</p>\n`; });
  body += `<h2 class="plain">Notes</h2>\n<p class="note">This review covers ${r.range}. Sections without a fresh summary point to the daily digests, which already hold the week's items.</p>\n`;
  writeFileSync(`raw/review/${ymd}.html`, HEAD.replace("TITLE", title) + body + "</body></html>\n");
  files++;
}
console.log(`wrote ${files} review files`);
