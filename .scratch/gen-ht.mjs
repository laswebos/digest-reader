import { writeFileSync } from "node:fs";

const HEAD =
  '<!doctype html>\n<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>TITLE</title><style>body{font:16px/1.55 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;max-width:760px;margin:24px auto;padding:0 16px;color:#1b1f24;background:#fff}a{color:#0b62d6}h1{font-size:26px;line-height:1.2;margin:.2em 0 .6em}h2{font-size:20px;margin:1.4em 0 .4em}p{margin:.5em 0}@media(prefers-color-scheme:dark){body{background:#111417;color:#dde3e8}a{color:#7ab3ff}}</style></head><body>\n';
const M = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const days = [];
const add = (d, w, notes = []) => days.push({ d, w, notes });
const it = (cat, title, text, srcName, srcDate, url) => ({ cat, title, text, srcName, srcDate, url });

add("2026-05-01", [], [{ h: "Notes", t: "No dated item that touches HT on 1 May." }]);
add("2026-05-02", [], [{ h: "Notes", t: "A quiet Saturday for the stack." }]);
add("2026-05-03", [], [{ h: "Notes", t: "A quiet Sunday." }]);
add("2026-05-04", [], [{ h: "Notes", t: "No dated item that touches HT on 4 May." }]);
add("2026-05-05", [], [{ h: "Notes", t: "No dated item that touches HT on 5 May. Binance posted its next tier notice on 6 May." }]);

add("2026-05-06", [
  it("Breaking change", "Binance rewrites margin tiers for eight TradFi perpetuals on 8 May",
    "From 04:00 UTC on 8 May, the leverage and margin tiers change for TSLAUSDT, SNDKUSDT, MUUSDT, CRCLUSDT, INTCUSDT, MSTRUSDT, NVDAUSDT and PLTRUSDT. For example, the lowest tier moves to 16x to 20x up to a $5,000 notional. Existing positions are affected and running grids can expire. What it means for HT: any futures grid on these symbols needs its size and liquidation maths rechecked before the change.",
    "Binance", "6 May", "https://www.binance.com/en/support/announcement/detail/e2563decc21c49c79f9a45e577c37b46"),
], []);

add("2026-05-07", [
  it("Security", "PHP ships security releases for all supported branches",
    "PHP 8.2.31, 8.3.31, 8.4.21 and 8.5.6 came out on 7 May as security releases. The advisories cover SQL injection, cross-site scripting and remote denial of service. What it means for HT: check the PHP version on the WordPress dashboards and the hedgenow.ai and triority.tech hosts, then move to the matching build.",
    "PHP", "7 May", "https://github.com/php/php-src/releases/tag/php-8.4.21"),
], []);

add("2026-05-08", [
  it("Breaking change", "WordPress drops real-time collaboration from 7.0",
    "The core team removed real-time collaboration from the 7.0 release on 8 May. It cited surface area, race conditions, server load and memory use, plus bugs from fuzz testing. What it means for HT: no new editor sync to plan for, and plugin testing against 7.0 can skip it.",
    "Make WordPress", "8 May", "https://developer.wordpress.org/news/2026/05/whats-new-for-developers-may-2026"),
], []);

add("2026-05-09", [], [{ h: "Notes", t: "A quiet Saturday." }]);
add("2026-05-10", [], [{ h: "Notes", t: "A quiet Sunday." }]);

add("2026-05-11", [
  it("Security", "France's CERT lists PHP flaws in all four branches",
    "CERT-FR published advisory CERTFR-2026-AVI-0553 on 11 May for versions below 8.2.31, 8.3.31, 8.4.21 and 8.5.6. It names SQL injection, cross-site scripting and remote denial of service as the risks. What it means for HT: the same patch list as the PHP release, now with an outside confirmation that the bugs are real.",
    "CERT-FR", "11 May", "https://cert.cyber.gouv.fr/avis/CERTFR-2026-AVI-0553"),
], []);

add("2026-05-12", [
  it("Releases", "Bybit adds a level system for TradFi copy traders",
    "From 12 May, a master trader on Bybit copy trading gets a level based on return, maximum drawdown and account balance. Higher levels raise the profit-share ratio to as much as 30% and lift the follower limit. What it means for HT: the spot copy-trading side now has a visible ranking that does not depend only on returns.",
    "Bybit", "12 May", "https://announcements.bybit.com/en/article/-tradfi-blt6af292dd81d696fd"),
  it("Breaking change", "Bybit cuts risk limits on selected perpetuals from 13 May",
    "The new risk limits and leverage apply from about 07:30 UTC on 13 May to contracts including 1000000MOGUSDT and AIGENSYNUSDT. They also apply to positions inside copy trading and trading bots, and a bot places no new orders during the buffer period. What it means for HT: check bot positions on these symbols and add margin or stop the bot before the window closes.",
    "Bybit", "12 May", "https://announcements.bybit.com/en/article/risk-limit-adjustment-for-selected-perpetual-contracts-1000000mogusdt-aigensynusdt-may-13-2026--blt1c012c8cb52ed5c5"),
], []);

add("2026-05-13", [
  it("Breaking change", "Binance rejects a position-mode change when the coin-margined side is open",
    "The USDⓈ-M endpoint POST /fapi/v1/positionSide/dual now syncs the coin-margined account too. If that account holds any open position or order, the call fails with error -4531. Binance says the code is temporary and goes away when coin-margined futures enter Guard. What it means for HT: the mode switch in the dashboard must handle -4531 and tell the user to close the other side first.",
    "Binance", "13 May", "https://developers.binance.com/en/docs/products/derivatives-trading-usds-futures/change-log"),
], []);

add("2026-05-14", [
  it("Releases", "Binance lists PHAROSUSDT and STARUSDT perpetuals",
    "PHAROSUSDT opened at 05:15 UTC on 14 May with up to 20x leverage, and STARUSDT at 05:30 UTC with up to 3x. Both settle in USDT with a 5 USDT minimum notional. What it means for HT: two new symbols for the scanner, with a low leverage cap on STAR that limits grid spacing.",
    "Binance", "14 May", "https://www.binance.com/en/support/announcement/detail/12bcf9092e9c46358de3e49f8ef17f88"),
], []);

add("2026-05-15", [
  it("Releases", "Flutter 3.44.0 ships with Swift Package Manager as the iOS default",
    "The 15 May stable release makes Swift Package Manager the default for iOS and macOS and adds Hybrid Composition++ on Android. It also previews multi-window desktop support and starts moving Material and Cupertino out of the core framework. What it means for HT: max-journal can stay on its current channel, but a later upgrade will change iOS build settings and may touch Material imports.",
    "GitHub", "15 May", "https://github.com/flutter/flutter/releases/tag/3.44.0"),
], []);

add("2026-05-16", [], [{ h: "Notes", t: "A quiet Saturday." }]);
add("2026-05-17", [], [{ h: "Notes", t: "A quiet Sunday." }]);
add("2026-05-18", [], [{ h: "Notes", t: "No dated item that touches HT on 18 May." }]);
add("2026-05-19", [], [{ h: "Notes", t: "No dated item that touches HT on 19 May. WordPress 7.0 came the next day." }]);

add("2026-05-20", [
  it("Releases", "WordPress 7.0 \"Armstrong\" is out",
    "The release brings an AI abilities hub, a new admin theme and new blocks and design tools. Real-time collaboration is not in it. What it means for HT: the two dashboard sites should be tested on a staging copy first, then updated, because the admin theme and block changes touch custom PHP and CSS.",
    "WordPress", "20 May", "https://wordpress.org/news/2026/05/armstrong/"),
  it("Releases", "Flutter 3.44 turns on Vulkan for Impeller and WASM for DevTools",
    "The 3.44 write-up says Impeller's Vulkan backend is now the default on Android, and DevTools uses WASM by default. It also adds Agentic Hot Reload and Dart and Flutter Agent Skills for AI tools. What it means for HT: max-journal gains from faster DevTools, but the Android renderer change is worth a test on older phones.",
    "Flutter", "20 May", "https://flutter.dev/blog/whats-new-in-flutter-3-44"),
], []);

add("2026-05-21", [], [{ h: "Notes", t: "No dated item that touches HT on 21 May." }]);



add("2026-05-22", [
  it("Breaking change", "Binance changes HUSDT tiers and portfolio-margin collateral",
    "At 06:00 UTC on 22 May Binance updated the collateral ratio under Portfolio Margin and the tiered ratio for PM Pro. At 06:30 UTC it changed the leverage and margin tiers of the HUSDT perpetual, removing the 11x to 20x band for the smallest positions. What it means for HT: a portfolio-margin account that holds H needs its collateral value and liquidation price recalculated.",
    "Binance", "22 May", "https://www.binance.com/en/support/announcement/detail/7a9deab7bcad40a69dd61734a577387e"),
  it("Releases", "WordPress confirms PHP 8.5 support in 7.0",
    "The core team retired the \"beta\" label for PHP 8 support and documented 6.9 and 7.0 as fully supporting PHP 8.5, 6.8 and later as supporting 8.4, and 6.4 and later as supporting 8.3. What it means for HT: the dashboards can move to PHP 8.5 once plugins are checked, without waiting for a future WordPress release.",
    "Make WordPress", "22 May", "https://make.wordpress.org/core/2026/05/22/php-support-clarification-2026"),
], []);

add("2026-05-23", [], [{ h: "Notes", t: "A quiet Saturday." }]);

add("2026-05-24", [
  it("Releases", "Binance opens copy trading on TradFi futures pairs",
    "The feature works in the app from version 3.14 and on the web, with a filter for TradFi pairs. A campaign that began on 11 May pays lead traders up to 2,000 USDT and gives copiers a 2 USDT voucher at 200 USDT of volume. What it means for HT: the Bybit spot copy model now has a Binance futures cousin, and the same trader-level data may be worth tracking.",
    "Traders Union", "24 May", "https://tradersunion.com/news/brokers-news/show/2119945-binance-launches-tradfi-futures-copy"),
], []);

add("2026-05-25", [
  it("Releases", "Bybit lets API takers reach retail price improvement liquidity",
    "Clients can set rpiTakerAccess=true to fill against RPI maker orders, which usually rest at narrower spreads and larger size than the visible book. The standard pool still fills first at the same price, and the default is off. What it means for HT: the copy-trading execution path can opt in for better fills on immediate-or-cancel orders without changing anything else.",
    "Bybit", "25 May", "https://announcements.bybit.com/en/article/rpi-liquidity-now-available-to-api-taker-orders-bltb943887bfa4c4d17"),
], []);

add("2026-05-26", [], [{ h: "Notes", t: "No dated item that touches HT on 26 May." }]);
add("2026-05-27", [], [{ h: "Notes", t: "No dated item that touches HT on 27 May." }]);
add("2026-05-28", [], [{ h: "Notes", t: "No dated item that touches HT on 28 May." }]);
add("2026-05-29", [], [{ h: "Notes", t: "No dated item that touches HT on 29 May." }]);
add("2026-05-30", [], [{ h: "Notes", t: "A quiet Saturday." }]);
add("2026-05-31", [], [{ h: "Notes", t: "A quiet Sunday. Nothing new for hedgenow.ai, triority.tech or the Ajman Free Zone company in May." }]);

let files = 0, items = 0;
for (const d of days) {
  const ymd = d.d, y = ymd.slice(0, 4), m = Number(ymd.slice(5, 7)), dd = Number(ymd.slice(8, 10));
  const label = `${dd} ${M[m - 1]} ${y}`;
  const title = `HT project digest — ${label}`;
  let body = `<h1>${title}</h1>\n<p>News that touches HT: Binance futures, Bybit spot copy trading, the WordPress and PHP dashboards, and the Flutter max-journal app.</p>\n`;
  d.w.forEach((x, i) => {
    body += `<h3>${i + 1}. <span class="cat">${x.cat}</span> ${x.title}</h3>\n`;
    body += `<p>${x.text} Source: <a href="${x.url}">${x.srcName}, ${x.srcDate}</a>.</p>\n`;
    items++;
  });
  for (const n of d.notes) body += `<h2 class="plain">${n.h}</h2>\n<p class="note">${n.t}</p>\n`;
  writeFileSync(`raw/ht/${ymd}.html`, HEAD.replace("TITLE", title) + body + "</body></html>\n");
  files++;
}
console.log(`wrote ${files} files, ${items} items`);
