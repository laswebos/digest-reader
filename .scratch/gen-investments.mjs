import { mkdirSync, writeFileSync } from "node:fs";

const HEAD =
  '<!doctype html>\n<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>TITLE</title><style>body{font:16px/1.55 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;max-width:760px;margin:24px auto;padding:0 16px;color:#1b1f24;background:#fff}a{color:#0b62d6}h1{font-size:26px;line-height:1.2;margin:.2em 0 .6em}h2{font-size:20px;margin:1.4em 0 .4em}p{margin:.5em 0}@media(prefers-color-scheme:dark){body{background:#111417;color:#dde3e8}a{color:#7ab3ff}}</style></head><body>\n';
const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const days = [];
const day = (d, hf, cta, fo, notes = []) => days.push({ d, hf, cta, fo, notes });

day("2026-05-01", [], [], [], [{ h: "Notes", t: "No fund news on 1 May was worth an item. The first flow data came on 2 May." }]);

day("2026-05-02", [], [
  {
    cat: "Allocation",
    title: "Trend funds add about $40 billion of equity exposure in a week",
    text: "Bank of America's models show CTAs bought roughly $40 billion of equity exposure as global stocks rose for a fifth week. Fast and medium-speed models rebuilt longs, while slower ones still had room. Positioning stayed below the January and February highs.",
    srcName: "Investing.com", srcDate: "2 May",
    url: "https://www.investing.com/news/stock-market-news/equity-rally-extends-as-ctas-rebuild-positions-4654764",
  },
], []);

day("2026-05-03", [], [], [], [{ h: "Notes", t: "A quiet Sunday. US flow data resumed on 4 May." }]);

day("2026-05-04", [], [], [
  {
    cat: "Launch or closure",
    title: "Apollo closes its Accord dislocation fund at $1.9 billion",
    text: "Accord Fund VII drew commitments from pensions, banks, endowments, foundations and family offices. The Accord complex has now raised $11.6 billion since it began. The strategy buys assets that sellers need to offload quickly.",
    srcName: "Apollo", srcDate: "4 May",
    url: "https://www.apollo.com/institutional/insights-news/pressreleases/2026/05/apollo-closes-accord-fund-vii-at-1-9-billion-3286630",
  },
]);

day("2026-05-05", [], [], [
  {
    cat: "Launch or closure",
    title: "Two Natixis veterans start a French multi-family office",
    text: "Benjamin Poylo and Aurelie Nourrin founded Inest Family Office with Jacques-Antoine Allain as senior adviser. Both founders came from Natixis Wealth Management. The firm targets wealthy families in France.",
    srcName: "L'Agefi", srcDate: "5 May",
    url: "https://www.agefi.fr/gestion-privee/actualites/inest-family-office-emerge",
  },
]);

day("2026-05-06", [], [], [], [{ h: "Notes", t: "No fund item on 6 May was worth a place. SPX Capital's changes came the next day." }]);

day("2026-05-07", [
  {
    cat: "People",
    title: "SPX Capital shuts its London office and reworks macro",
    text: "Partners Marcelo Castro and Marcella Libardoni are leaving the Brazilian manager. Castro heads multi-asset and took his team with him. The firm will close its London office as part of the overhaul.",
    srcName: "Bloomberg", srcDate: "7 May",
    url: "https://www.bloomberg.com/news/articles/2026-05-07/hedge-fund-spx-capital-faces-shake-up-moves-to-exit-london",
  },
], [], []);

day("2026-05-08", [], [], [
  {
    cat: "Allocation",
    title: "Supercell founder's family office backs an AI workflow startup",
    text: "Illusian, the office of Ilkka Paananen, joined a $9 million seed round for London-based CodeWords. The startup builds AI tools for workflow and content automation. It is a small cheque that shows family money moving into applied AI.",
    srcName: "The AI World", srcDate: "8 May",
    url: "https://theaiworld.org/news/codewords-raises-9m-to-power-ai-agent-automation",
  },
]);

day("2026-05-09", [], [
  {
    cat: "Allocation",
    title: "BofA says the CTA buying spree is fading",
    text: "About $200 billion of systematic equity longs were rebuilt from the early-April low. BofA's models now show little extra buying even if stocks rise. In a down market, CTAs could sell up to $77 billion in a week.",
    srcName: "Investing.com", srcDate: "9 May",
    url: "https://www.investing.com/news/stock-market-news/sp-500-is-at-new-highs-but-bofa-warns-cta-buying-is-losing-momentum-4674661",
  },
], []);

day("2026-05-10", [], [], [], [{ h: "Notes", t: "A quiet Sunday. No fund filing or flow report on 10 May was worth an item." }]);

day("2026-05-11", [], [], [
  {
    cat: "Allocation",
    title: "Byron Allen's family office offers $120 million for BuzzFeed",
    text: "Allen Family Digital proposed to buy about 52% of BuzzFeed's common stock. The company says the money would support digital media, content and AI platform work. The deal needs shareholder approval.",
    srcName: "The FOPO", srcDate: "11 May",
    url: "https://thefopro.com/deal-round-up-family-offices-target-media-ai-and-industrial-growth",
  },
]);

day("2026-05-12", [
  {
    cat: "Regulation",
    title: "SEC charges a $26 million high-yield investment scheme",
    text: "The regulator sued Reign Financial, an investment adviser and several principals over three programmes that raised $26 million from at least 31 investors. The complaint says they promised large short-term profits with little risk. Some defendants agreed to a judgment.",
    srcName: "SEC", srcDate: "12 May",
    url: "https://www.sec.gov/enforcement-litigation/litigation-releases/lr-26552-0",
  },
], [], []);

day("2026-05-13", [
  {
    cat: "Launch or closure",
    title: "QVR Advisors closes its fund after a 30% loss",
    text: "The volatility fund lost 30% from January to April on wrong-way bets and redemptions. Founder Benn Eifert is also looking to sell the management company. Assets peaked at $1.6 billion this year.",
    srcName: "Bloomberg", srcDate: "13 May",
    url: "https://www.bloomberg.com/news/articles/2026-05-13/volatility-hedge-fund-qvr-to-close-after-losing-30-this-year",
  },
], [], []);

day("2026-05-14", [
  {
    cat: "Launch or closure",
    title: "Perbak winds down two short-focused funds",
    text: "The UK manager, backed by Schonfeld Strategic Advisors, decided its assets had not grown enough to keep a financial buffer. It ran about $1.1 billion, including Schonfeld money. The funds closed after a short life.",
    srcName: "Bloomberg", srcDate: "14 May",
    url: "https://www.bloomberg.com/news/articles/2026-05-14/schonfeld-backed-perbak-closing-hedge-fund-after-too-short-run",
  },
  {
    cat: "People",
    title: "Citadel moves some Hong Kong quant staff",
    text: "The Financial Times said members of the global quantitative strategies team were told to relocate or leave. Citadel said the moves are part of a plan to put teams in one place and that it still hires in Hong Kong and Singapore. The firm denied that data security drove the change.",
    srcName: "Reuters", srcDate: "14 May",
    url: "https://www.reuters.com/world/china/citadel-tells-key-researchers-relocate-hong-kong-or-quit-ft-reports-2026-05-14",
  },
], [], []);

day("2026-05-15", [], [], [], [{ h: "Notes", t: "No fund item on 15 May was worth a place. Flow data returned on 18 May." }]);
day("2026-05-16", [], [], [], [{ h: "Notes", t: "A quiet Saturday. No filings or flow reports on 16 May." }]);
day("2026-05-17", [], [], [], [{ h: "Notes", t: "A quiet Sunday. The next flow notes came on 18 May." }]);

day("2026-05-18", [], [
  {
    cat: "Allocation",
    title: "CTA equity buying slows to about $2 billion",
    text: "Bank of America said trend funds added only around $2 billion of new equity longs last week. Short and medium signals stay at maximum long, but longer trends are still recovering from March. The bank sees a growing risk of unwinds.",
    srcName: "Investing.com", srcDate: "18 May",
    url: "https://ng.investing.com/news/stock-market-news/cta-equity-buying-slows-as-unwind-risk-builds-on-downside-bofa-2515332",
  },
  {
    cat: "Performance",
    title: "Managed futures funds take in $135 million in a week",
    text: "The managed futures group returned 1.54% for the week and 14.86% for the year. That beat multi-strategy and event-driven funds in the same table. Alternative ETFs drew $135 million of net inflows.",
    srcName: "ETF Action", srcDate: "18 May",
    url: "https://www.etfaction.com/managed-futures-drive-135m-weekly-influx-into-alternative-etfs",
  },
], [
  {
    cat: "Allocation",
    title: "Druckenmiller and Soros offices add energy",
    text: "Family offices raised their energy weight in the first quarter as the Iran conflict pushed oil higher. Duquesne Family Office built a stake of more than $127 million in Argentina's YPF and opened a position in Vista Energy. The filings show family money moving with the war, not against it.",
    srcName: "Bloomberg", srcDate: "18 May",
    url: "https://www.bloomberg.com/news/articles/2026-05-18/family-offices-boosted-energy-bets-as-tensions-with-iran-rose",
  },
]);

day("2026-05-19", [
  {
    cat: "Launch or closure",
    title: "Kuark Capital starts a $400 million Asia AI fund",
    text: "Kyle Su's Hong Kong firm raised at least $400 million before launch and will run a low-net equity long-short book. It focuses on technology stocks in Taiwan and Japan. Hiro Ikeda joined as director of research from Optimas Capital.",
    srcName: "Reuters", srcDate: "19 May",
    url: "https://www.reuters.com/markets/wealth/kyle-sus-kuark-capital-launches-400-million-asia-tech-focused-hedge-fund-2026-05-19",
  },
], [], []);

day("2026-05-20", [
  {
    cat: "Regulation",
    title: "FINRA fines two firms over low-priced securities",
    text: "Pictet Overseas and Blue Ocean ATS will pay more than $1.1 million in total. FINRA cited anti-money-laundering and supervisory failures in trades of low-priced shares. The cases are part of a wider review of high-risk products.",
    srcName: "FINRA", srcDate: "20 May",
    url: "https://www.finra.org/compliance-tools/weekly-archive/05202026",
  },
], [], []);

day("2026-05-21", [], [], [
  {
    cat: "People",
    title: "Summit Global builds out its family office arm",
    text: "The firm added J. Golden Moore as director of global client advisory and launched a dedicated site for the unit. It will keep investment management in house rather than outsource it. The focus is cross-border families and multi-jurisdiction planning.",
    srcName: "Summit Global", srcDate: "21 May",
    url: "https://www.prnewswire.com/news-releases/summit-global-investments-launches-the-next-evolution-of-family-office-advisory-with-expanded-global-capabilities-and-institutional-investment-depth-302779230.html",
  },
]);

day("2026-05-22", [], [], [], [{ h: "Notes", t: "No fund item on 22 May was worth a place. The CTA flow notes resumed on 23 May." }]);

day("2026-05-23", [], [
  {
    cat: "Performance",
    title: "DBMF reaches $3 billion and beats a 60/40 mix",
    text: "The iMGP fund is up about 11% for the year against roughly 5% for a 60/40 portfolio. It copies the pre-fee trades of large managed futures funds across 10 to 15 futures markets. KMLM, its closest peer, is up 13%.",
    srcName: "Yahoo Finance", srcDate: "23 May",
    url: "https://finance.yahoo.com/markets/options/articles/dbmf-quietly-beating-60-40-195131526.html",
  },
], []);

day("2026-05-24", [], [], [], [{ h: "Notes", t: "A quiet Sunday. The monthly CTA index report came on 25 May." }]);

day("2026-05-25", [], [
  {
    cat: "Performance",
    title: "Barclay CTA Index gains 1.47% in April",
    text: "The index is up 6% for the year with 85% of managers reported. Diversified traders led at 1.91% for the month and 9.28% for the year. Currency traders lost 1.29% in April and are down 1.07% for the year.",
    srcName: "The Full FX", srcDate: "25 May",
    url: "https://thefullfx.com/currency-traders-struggle-as-ctas-continue-solid-start",
  },
], []);

day("2026-05-26", [], [], [
  {
    cat: "Launch or closure",
    title: "AHL raises $30.5 million for an Africa credit fund",
    text: "The first close was backed by the Adolf H. Lundin Charitable Foundation and three family offices. The fund will lend working capital, bridge and mezzanine debt. Targets are financial inclusion, climate and food systems.",
    srcName: "ImpactAlpha", srcDate: "26 May",
    url: "https://impactalpha.com/family-offices-provide-30-5-million-for-ahl-venture-partners-private-credit-fund",
  },
]);

day("2026-05-27", [], [], [
  {
    cat: "Allocation",
    title: "Enceladus buys into a turbine pump supplier",
    text: "The family office took a stake in Major Turbine Pump & Supply alongside founder Wayne Grosch and the management team. Enceladus targets lower middle-market businesses. The deal is a direct holding, not a fund commitment.",
    srcName: "PR Newswire", srcDate: "27 May",
    url: "https://www.morningstar.com/news/pr-newswire/20260527ny66706/enceladus-partners-announces-strategic-investment-in-major-turbine-pump-supply",
  },
]);

day("2026-05-28", [], [
  {
    cat: "Performance",
    title: "Mulvaney's fund is up 105.5% after four months",
    text: "The commodity trading advisor gained 24.4% in April alone, according to a CTA database. Its run began well before the energy shock of 2026. Few peers are near that return this year.",
    srcName: "Institutional Investor", srcDate: "28 May",
    url: "https://www.institutionalinvestor.com/article/premium/cta-outpacing-peers-triple-digit-gains",
  },
], [
  {
    cat: "Allocation",
    title: "UBS finds 60% of family offices plan allocation changes",
    text: "That is the highest share UBS has recorded. AI is the top theme, with 65% already invested across data centres, software and chips. Power and resources, infrastructure and AI-enabled healthcare are the next targets.",
    srcName: "UBS", srcDate: "28 May",
    url: "https://www.ubs.com/global/en/media/display-page-ndp/en-20260528-global-family-office-report-2026.html",
  },
]);

day("2026-05-29", [], [], [], [{ h: "Notes", t: "No fund item on 29 May was worth a place. Month-end performance reports arrive in June." }]);
day("2026-05-30", [], [], [], [{ h: "Notes", t: "A quiet Saturday. May return figures are published in early June and are not used here." }]);
day("2026-05-31", [], [], [], [{ h: "Notes", t: "No fund item on 31 May was worth a place." }]);

let files = 0, items = 0;
for (const d of days) {
  const ymd = d.d;
  const y = ymd.slice(0, 4), m = Number(ymd.slice(5, 7)), dd = Number(ymd.slice(8, 10));
  const label = `${dd} ${MONTHS[m - 1]} ${y}`;
  const title = `Investments digest — ${label}`;
  let body = `<h1>${title}</h1>\n<p>Hedge funds, CTAs and family offices. Every item names its source.</p>\n`;
  const secs = [["Hedge funds", d.hf], ["CTAs", d.cta], ["Family offices", d.fo]];
  for (const [name, list] of secs) {
    body += `<h2>${name}</h2>\n`;
    if (list.length) {
      list.forEach((it, i) => {
        body += `<h3>${i + 1}. <span class="cat">${it.cat}</span> ${it.title}</h3>\n`;
        body += `<p>${it.text} Source: <a href="${it.url}">${it.srcName}, ${it.srcDate}</a>.</p>\n`;
        items++;
      });
    } else body += `<p class="note">No new ${name} item today.</p>\n`;
  }
  for (const n of d.notes) body += `<h2 class="plain">${n.h}</h2>\n<p class="note">${n.t}</p>\n`;
  writeFileSync(`raw/investments/${ymd}.html`, HEAD.replace("TITLE", title) + body + "</body></html>\n");
  files++;
}
console.log(`wrote ${files} files, ${items} items`);
