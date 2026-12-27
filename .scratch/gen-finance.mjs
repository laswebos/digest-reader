import { mkdirSync, writeFileSync } from "node:fs";

const HEAD =
  '<!doctype html>\n<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>TITLE</title><style>body{font:16px/1.55 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;max-width:760px;margin:24px auto;padding:0 16px;color:#1b1f24;background:#fff}a{color:#0b62d6}h1{font-size:26px;line-height:1.2;margin:.2em 0 .6em}h2{font-size:20px;margin:1.4em 0 .4em}p{margin:.5em 0}@media(prefers-color-scheme:dark){body{background:#111417;color:#dde3e8}a{color:#7ab3ff}}</style></head><body>\n';
const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const P = (u) => "https://smry.ai/proxy?url=" + encodeURIComponent(u);
const days = [];
const day = (d, world, mena, notes = []) => days.push({ d, world, mena, notes });

day("2026-05-01", [], [], [{ h: "Notes", t: "No finance item on 1 May was worth an item. The month's data run began on 4 May." }]);
day("2026-05-02", [], [], [{ h: "Notes", t: "A quiet Saturday. No market-moving data on 2 May." }]);
day("2026-05-03", [], [], [{ h: "Notes", t: "A quiet Sunday. Gulf markets reopened on 4 May." }]);

day("2026-05-04", [
  {
    cat: "Macro data",
    title: "ECB survey lifts its 2026 inflation forecast to 2.7%",
    text: "The ECB's Survey of Professional Forecasters raised 2026 headline inflation to 2.7% from 1.8% in the previous round. Core inflation for 2026 and 2027 was revised up by 0.2 points to 2.2%. Longer-run expectations stayed at 2.0%.",
    srcName: "ECB", srcDate: "4 May",
    url: "https://www.ecb.europa.eu/stats/ecb_surveys/survey_of_professional_forecasters/html/ecb.spf2026q2.en.html",
  },
], [
  {
    cat: "Markets",
    title: "Gulf bourses open the month higher on peace hopes",
    text: "Dubai rose 1.2% in early trade as signs of progress toward a Middle East settlement lifted sentiment. Emaar gained 3.2% and Salik 1.6%. Abu Dhabi added 0.6%, led by ADNOC Drilling at 4.6%.",
    srcName: "Reuters", srcDate: "4 May",
    url: "https://www.reuters.com/world/middle-east/most-gulf-markets-gain-early-hopes-middle-east-resolution-2026-05-04",
  },
]);

day("2026-05-05", [
  {
    cat: "Earnings",
    title: "AMD beats and guides above estimates",
    text: "AMD reported revenue of $10.25 billion against $9.89 billion expected, with adjusted earnings of $1.37 a share. Data centre sales rose 57% to $5.8 billion. The company guided the second quarter to about $11.2 billion, and the stock rose 16% the next day.",
    srcName: "CNBC", srcDate: "5 May",
    url: "https://www.cnbc.com/2026/05/05/amd-q1-2026-earnings-report.html",
  },
  {
    cat: "Earnings",
    title: "PayPal plans to cut about 20% of its staff",
    text: "New chief executive Enrique Lores set out a two-to-three-year plan to remove about 4,760 roles and save at least $1.5 billion a year. The cuts came with weaker first-quarter profit. PayPal had 23,800 employees at the end of 2025.",
    srcName: "Quartz", srcDate: "6 May",
    url: "http://qz.com/paypal-layoffs-ceo-turnaround-cost-cutting-050626",
  },
], [
  {
    cat: "Macro data",
    title: "Turkey's inflation jumps to 32.4%",
    text: "April inflation rose from 30.9% in March and beat forecasts. The central bank is now expected to slow its easing, with the policy rate seen near 33% by December instead of much lower. Energy and fertiliser costs add to the risk.",
    srcName: "MUFG Research", srcDate: "5 May",
    url: "https://mufgresearch.com/macro/middle-east-daily-05-may-2026",
  },
]);

day("2026-05-06", [
  {
    cat: "Deals",
    title: "Nvidia buys $500 million of Corning share rights",
    text: "The deal is part of a wider partnership to expand fibre-optic capacity for AI data centres. Nvidia took rights to buy Corning shares rather than a direct stake at once. Corning makes the optical cable that links racks and buildings.",
    srcName: "Bloomberg", srcDate: "6 May",
    url: "https://www.bloomberg.com/news/articles/2026-05-06/nvidia-buys-500-million-of-rights-for-stock-in-corning",
  },
], [
  {
    cat: "Markets",
    title: "Dubai leads Gulf gains as a ceasefire holds",
    text: "Dubai's index rose 1.5% and Abu Dhabi 0.5% as investors turned back to earnings. Emaar added 1.7% and Emirates NBD 1.5%. The gains came even after the UAE said its air defences answered missile and drone attacks.",
    srcName: "Reuters", srcDate: "6 May",
    url: "https://www.reuters.com/world/middle-east/dubai-leads-gulf-markets-higher-ceasefire-holds-earnings-focus-2026-05-06",
  },
]);

day("2026-05-07", [
  {
    cat: "Deals",
    title: "Nvidia to invest up to $2.1 billion in IREN",
    text: "The investment is part of a deal to deploy up to 5 gigawatts of AI data-centre capacity. It ties a chip supplier to a builder of power-hungry sites. Demand for computing capacity keeps pulling capital into infrastructure.",
    srcName: "Reuters", srcDate: "7 May",
    url: "https://www.reuters.com/business/nvidia-invest-up-21-billion-iren-part-ai-data-center-deal-2026-05-07",
  },
  {
    cat: "Earnings",
    title: "Cloudflare cuts 1,100 jobs and misses on guidance",
    text: "The company will remove about 20% of its staff and take $140 million to $150 million of charges. Second-quarter revenue guidance of $664 million to $665 million came in just below consensus. Shares fell about 19% after hours despite upbeat results.",
    srcName: "Reuters", srcDate: "7 May",
    url: "https://www.reuters.com/business/world-at-work/cloudflare-cut-over-1100-jobs-2026-05-07",
  },
], [
  {
    cat: "Macro data",
    title: "Egypt's urban inflation slows to 14.9%",
    text: "April inflation eased from 15.2% in March as food prices calmed, while core inflation fell to 13.8%. Real rates near 5% give the central bank room to wait. Fuel and power tariff rises keep the risk to the upside.",
    srcName: "NBK", srcDate: "7 May",
    url: "https://nbk.com/ar/dam/jcr:69c3f24d-8743-4a06-a393-e65b9d224d43/NBKDailyEconomicUpdate20260507.pdf",
  },
]);

day("2026-05-08", [], [
  {
    cat: "Markets",
    title: "Arab markets edge up in the first quarter",
    text: "The Arab Monetary Fund's composite index rose 0.79% in the first quarter and 2.8% from a year earlier. Muscat led with a 39.23% gain, ahead of Tunis at 14.24% and Cairo at 8.35%. Saudi Arabia, the largest market, added 7.23%.",
    srcName: "Arab Monetary Fund", srcDate: "8 May",
    url: "https://www.amf.org.ae/en/news/08-05-2026/arab-monetary-fund-issues-124th-quarterly-bulletin-performance-arab-stock-markets",
  },
]);

day("2026-05-09", [], [], [{ h: "Notes", t: "A quiet Saturday. No finance item on 9 May was worth an item." }]);
day("2026-05-10", [], [], [{ h: "Notes", t: "A quiet Sunday. The US inflation report came on 12 May." }]);

day("2026-05-11", [
  {
    cat: "Rates",
    title: "Economists now expect two ECB hikes this year",
    text: "A Bloomberg survey taken on 4 to 7 May showed quarter-point rises in June and September. The previous round saw one move. The deposit rate stands at 2% and markets price at least two increases.",
    srcName: "Bloomberg", srcDate: "11 May",
    url: "https://www.bloomberg.com/news/articles/2026-05-11/ecb-to-hike-rates-twice-in-2026-as-inflation-jumps-survey-shows",
  },
  {
    cat: "Macro data",
    title: "China's factory-gate prices hit a 45-month high",
    text: "Producer prices rose 2.8% from a year earlier in April against a 1.6% forecast, the fastest since July 2022. Consumer prices rose 1.2%. Energy and metals drove the move, while domestic demand stayed weak.",
    srcName: "Reuters", srcDate: "11 May",
    url: "https://www.reuters.com/world/asia-pacific/china-april-producer-inflation-surges-to-45-month-high-2026-05-11",
  },
  {
    cat: "Regulation",
    title: "China's central bank keeps a looser policy stance",
    text: "The People's Bank of China's first-quarter report said GDP grew 5% and kept a moderately loose policy line. It pledged support for consumption and price recovery. The bank also promised to curb disorderly competition.",
    srcName: "People's Bank of China", srcDate: "11 May",
    url: "https://camlmac.pbc.gov.cn/en/3688229/3688353/3688356/202670/2026070714073474657/index.html",
  },
], []);

day("2026-05-12", [
  {
    cat: "Macro data",
    title: "US inflation hits 3.8%, the highest in three years",
    text: "The consumer price index rose 0.6% in April after 0.9% in March, and 3.8% over the year. Energy added 3.8% and made up more than 40% of the monthly rise, with petrol up 5.4%. Core inflation was 0.4% for the month.",
    srcName: "BLS", srcDate: "12 May",
    url: "https://www.bls.gov/news.release/archives/cpi_05122026.htm",
  },
], []);

day("2026-05-13", [
  {
    cat: "Deals",
    title: "Cerebras prices its IPO at $185 a share",
    text: "The chipmaker sold 30 million shares to raise about $5.55 billion, with an option for 4.5 million more. Trading under CBRS began on Nasdaq on 14 May. It is the largest AI hardware listing of the year.",
    srcName: "Cerebras", srcDate: "13 May",
    url: "https://investors.cerebras.ai/news-releases/news-release-details/cerebras-systems-announces-pricing-initial-public-offering",
  },
  {
    cat: "Earnings",
    title: "Cisco removes about 4,000 roles",
    text: "The cut is roughly 5% of the workforce and comes with a new operating model. Cisco is moving spending toward AI and security products. It kept its dividend and buyback plans.",
    srcName: "Cisco", srcDate: "13 May",
    url: "https://blogs.cisco.com/news/our-path-forward",
  },
  {
    cat: "Macro data",
    title: "OPEC reports a $108.79 April basket",
    text: "The OPEC reference basket averaged $108.79 a barrel in April, down $7.57 from March. Brent averaged $102.46 and WTI $98.67, both higher over the month. Oman crude fell $20.65 to $103.91.",
    srcName: "OPEC", srcDate: "13 May",
    url: "https://www.opec.org/assets/assetdb/momr-may-2026.pdf",
  },
], []);

day("2026-05-14", [
  {
    cat: "Macro data",
    title: "China's credit growth holds at 7.8%",
    text: "Total financing to the real economy reached RMB456.89 trillion at the end of April, up 7.8% from a year earlier. Yuan loans rose 5.6% to RMB276.9 trillion. Foreign-currency loans fell 3.8%.",
    srcName: "People's Bank of China", srcDate: "14 May",
    url: "https://www.pbc.gov.cn/en/3688247/3688978/3709137/2026051516292728050/index.html",
  },
], []);

day("2026-05-15", [], [], [{ h: "Notes", t: "No finance item on 15 May was worth a place. The next big data point was Japan's GDP on 19 May." }]);

day("2026-05-16", [], [], [{ h: "Notes", t: "A quiet Saturday. No market-moving news on 16 May." }]);
day("2026-05-17", [], [], [{ h: "Notes", t: "A quiet Sunday. Gulf markets reopened lower on 18 May." }]);

day("2026-05-18", [
  {
    cat: "Macro data",
    title: "China's April activity undershoots forecasts",
    text: "Industrial output and retail sales grew more slowly than economists expected in April. Exports had rebounded earlier in the month, so the gap points to weak domestic demand. The data raised pressure for more stimulus.",
    srcName: "Reuters", srcDate: "18 May",
    url: "https://www.reuters.com/world/china/chinas-economy-slows-april-output-retail-sales-sharply-undershoot-forecasts-2026-05-18",
  },
], [
  {
    cat: "Markets",
    title: "Gulf shares slide as drones hit near Barakah",
    text: "Dubai fell 1.7% for a seventh straight session, its longest losing run in more than two years. Abu Dhabi lost 1.2%, with ADCB down 4.9% and Aldar 3%. Qatar fell 1.1% after the UAE said drones targeted an area near its nuclear plant.",
    srcName: "Reuters", srcDate: "18 May",
    url: "https://www.reuters.com/world/middle-east/gulf-equities-tumble-drone-strike-hits-uae-nuclear-plant-saudi-arabia-intercepts-2026-05-18",
  },
]);

day("2026-05-19", [
  {
    cat: "Macro data",
    title: "UK inflation falls to 2.8%",
    text: "The CPI dropped from 3.3% in March to 2.8% in April, and core CPI from 3.1% to 2.5%. Services inflation fell to 3.2% from 4.5%. Goods inflation ticked up to 2.4%.",
    srcName: "ONS", srcDate: "19 May",
    url: "https://www.ons.gov.uk/economy/inflationandpriceindices/bulletins/consumerpriceinflation/april2026",
  },
  {
    cat: "Macro data",
    title: "Japan grows 2.1% annualised in the first quarter",
    text: "Real GDP rose 0.5% on the quarter against a 0.4% forecast, and 2.1% annualised against 1.7%. Consumption and capital spending each added 0.3%. Net exports added 0.3 points.",
    srcName: "Reuters", srcDate: "19 May",
    url: "https://www.reuters.com/world/asia-pacific/japans-economy-expands-annualised-21-q1-above-forecast-2026-05-19",
  },
  {
    cat: "Deals",
    title: "Blackstone backs a Google-chip cloud company with $5 billion",
    text: "Blackstone will hold the majority of a new AI cloud business built on Google's tensor chips. Leverage takes the total investment to about $25 billion. The venture competes with neoclouds such as CoreWeave.",
    srcName: "Bloomberg", srcDate: "19 May",
    url: "https://www.bloomberg.com/news/articles/2026-05-19/google-to-create-ai-cloud-business-with-blackstone-wsj-says",
  },
  {
    cat: "Earnings",
    title: "Meta begins 8,000 job cuts",
    text: "Meta told staff across Asia and the US that about 10% of roles would go. The company says the savings fund AI investment. It is the largest tech layoff round of May.",
    srcName: "Bloomberg", srcDate: "19 May",
    url: "https://www.bloomberg.com/news/articles/2026-05-19/meta-begins-job-cuts-in-efficiency-push-spurred-on-by-ai",
  },
], []);

day("2026-05-20", [
  {
    cat: "Earnings",
    title: "Nvidia profit reaches $58.3 billion",
    text: "Revenue for the quarter to 26 April was $81.62 billion against $78.86 billion expected, and adjusted earnings were $1.87 a share. Net income of $58.3 billion was up 211% from a year earlier. The shares fell after the call.",
    srcName: "SEC filing", srcDate: "20 May",
    url: "https://www.sec.gov/Archives/edgar/data/1045810/000104581026000052/nvda-20260426.htm",
  },
  {
    cat: "Earnings",
    title: "Target posts its first same-store gain in five quarters",
    text: "Comparable sales rose 5.6% against a 2.5% forecast and digital sales 8.9%. Earnings per share were $1.71. Target doubled its full-year sales growth target to about 4%, but the shares fell nearly 4%.",
    srcName: "Reuters", srcDate: "20 May",
    url: "https://www.reuters.com/business/target-doubles-annual-sales-growth-forecast-turnaround-starts-pay-off-2026-05-20",
  },
  {
    cat: "Earnings",
    title: "Intuit cuts 17% of its workforce",
    text: "About 3,000 people leave, with US staff going on 31 July and 16 weeks of pay plus two weeks per year of service. Intuit says the change simplifies operations and funds AI work. It had 18,200 staff.",
    srcName: "Reuters", srcDate: "20 May",
    url: "https://www.reuters.com/business/world-at-work/intuit-cut-17-global-jobs-streamline-operations-memo-shows-2026-05-20",
  },
], []);

day("2026-05-21", [
  {
    cat: "Rates",
    title: "ECB's Rehn keeps a June hike on the table",
    text: "Olli Rehn said the bank may raise rates to protect its credibility after the war-driven oil rise. He saw little sign yet that high inflation is taking root. The ECB meets on 11 June.",
    srcName: "Reuters", srcDate: "21 May",
    url: "https://www.reuters.com/business/finance/ecbs-rehn-sees-few-signs-yet-high-inflation-taking-root-2026-05-21",
  },
  {
    cat: "Macro data",
    title: "EU Commission cuts euro zone growth to 0.9%",
    text: "The Commission raised its 2026 inflation forecast to 3.0% and cut growth to 0.9% from 1.3% last year. It sees 1.2% growth in 2027. A longer conflict could halve the growth figure.",
    srcName: "Reuters", srcDate: "21 May",
    url: "https://www.reuters.com/business/euro-zone-growth-set-slow-2026-middle-east-conflict-fuels-inflation-says-eu-2026-05-21",
  },
  {
    cat: "Rates",
    title: "BoJ's Koeda calls for a hike at a steady pace",
    text: "Board member Junko Koeda said war-led prices may push inflation above 2% and that negative real rates have side effects. The policy rate stays at 0.75%. The next meeting is on 15 and 16 June.",
    srcName: "Reuters", srcDate: "21 May",
    url: "https://www.reuters.com/world/asia-pacific/bojs-koeda-calls-rate-hike-appropriate-pace-2026-05-21",
  },
  {
    cat: "Earnings",
    title: "Walmart holds its cautious outlook and shares fall",
    text: "Net sales rose 7.1% to $175.7 billion and US comparable sales 4.1%, with e-commerce up 26%. Earnings per share of $0.66 matched estimates. The shares fell more than 4% because the annual target stayed at 3.5% to 4.5% sales growth.",
    srcName: "Reuters", srcDate: "21 May",
    url: "https://www.reuters.com/business/walmart-sticks-annual-targets-despite-solid-results-americans-turn-frugal-2026-05-21",
  },
], [
  {
    cat: "Rates",
    title: "Egypt keeps its policy rate at 19%",
    text: "The Central Bank of Egypt held the overnight deposit rate at 19.00% and the lending rate at 20.00%. It said inflation is still high and the external picture is unfavourable. The decision was expected after April inflation eased.",
    srcName: "Central Bank of Egypt", srcDate: "21 May",
    url: "https://www.cbe.org.eg/en/news-publications/news/2026/05/21/17/38/mpc-press-release-21-may-2026",
  },
]);

day("2026-05-22", [
  {
    cat: "Regulation",
    title: "Jury rejects Musk's claims against OpenAI",
    text: "The verdict ends a case that questioned OpenAI's move to a capped-profit structure. It removes a legal risk before the company's next funding round. Musk's xAI remains a rival in the same market.",
    srcName: "TechTarget", srcDate: "22 May",
    url: "https://www.techtarget.com/news/Weekly-tech-news-Musk-lawsuit-verdict-Anthropic-acquisition-Meta-layoffs-and-billions-for-quantum/846537",
  },
  {
    cat: "Regulation",
    title: "Google appeals the search monopoly ruling",
    text: "Google asked a federal appeals court to reverse the finding that it broke antitrust law in search. It also challenged the order to share data with rivals. The appeal keeps the remedy on hold.",
    srcName: "New York Times", srcDate: "22 May",
    url: P("https://www.nytimes.com/2026/05/22/technology/google-appeals-search-case.html"),
  },
], []);

day("2026-05-23", [], [
  {
    cat: "Deals",
    title: "UAE sells AED 1.1 billion of T-bonds",
    text: "Bids reached AED 4.74 billion, 4.3 times the amount sold. The September 2027 tranche priced at 4.03% and the January 2031 tranche at 4.30%. Both sit inside 14 basis points of US Treasuries.",
    srcName: "UAE Ministry of Finance", srcDate: "23 May",
    url: "https://mof.gov.ae/en/news/uae-successfully-concludes-may-2026-treasury-bond-auction",
  },
]);

day("2026-05-24", [], [], [{ h: "Notes", t: "A quiet Sunday. The US PCE report and the Bank of Korea decision came later in the week." }]);

day("2026-05-25", [], [
  {
    cat: "Markets",
    title: "GCC yields stay tight to US Treasuries",
    text: "Abu Dhabi 2029 paper yielded 4.55% and Saudi 2029 4.76% on 25 May. Qatar 2029 traded at 4.45% and Dubai 2029 at 4.32%. The S&P MENA bond index yielded 5.25% with a duration of 6.2 years.",
    srcName: "Markaz", srcDate: "25 May",
    url: "https://www.markaz.com/getmedia/4f7095c7-3f09-46c9-86ff-499e49215edc/Markaz-MENA-Fixed-Income-Daily-25-05-2026.pdf",
  },
]);

day("2026-05-26", [
  {
    cat: "Rates",
    title: "ECB's Schnabel says the shock is more persistent than feared",
    text: "Inflation is at 3% and markets see about 4% by the end of the year, she said. Oil futures now sit above the ECB's adverse scenario for persistence. She said the size and length of the shock is what matters for policy.",
    srcName: "ECB", srcDate: "26 May",
    url: "https://www.ecb.europa.eu/press/inter/date/2026/html/ecb.in260526~6736a05aaa.en.html",
  },
], []);

day("2026-05-27", [
  {
    cat: "Deals",
    title: "Snowflake signs a $6 billion AWS agreement",
    text: "The five-year deal centres on AWS's Arm-based Graviton processors. CPU demand is rising as agents take on routine work. Snowflake also gains access to AWS AI chip capacity.",
    srcName: "Reuters", srcDate: "27 May",
    url: "https://www.reuters.com/business/retail-consumer/snowflake-signs-6-billion-deal-with-aws-tied-ai-infrastructure-2026-05-27",
  },
  {
    cat: "Regulation",
    title: "ECB warns banks on AI-era cyber risk",
    text: "Vice-president Luis de Guindos said banks must understand what new models can do to software flaws. He called for more spending and faster patching. The warning followed attacks that used AI to find holes.",
    srcName: "Reuters", srcDate: "27 May",
    url: "https://www.reuters.com/legal/litigation/euro-zone-banks-need-tighter-cyber-security-amid-ai-risk-ecb-says-2026-05-27",
  },
], []);

day("2026-05-28", [
  {
    cat: "Rates",
    title: "Bank of Korea holds at 2.5%",
    text: "The seven-day repo rate stays at 2.5%, a pause that began in July last year. The bank weighs higher oil-driven inflation against a uncertain outlook. Twenty-two of 23 economists expected no change.",
    srcName: "Bloomberg", srcDate: "28 May",
    url: "https://www.bloomberg.com/news/articles/2026-05-28/bok-holds-rates-steady-amid-uncertain-outlook-for-policy",
  },
  {
    cat: "Macro data",
    title: "US PCE inflation reaches 3.8%, the fastest since 2023",
    text: "The Fed's preferred price index rose 3.8% over the year to April, with core at 3.3%. Spending grew 0.5% while inflation-adjusted disposable income fell 0.5%. The data support a long hold.",
    srcName: "Reuters", srcDate: "28 May",
    url: "https://www.reuters.com/business/us-pce-inflation-firmer-april-2026-05-28",
  },
], []);

day("2026-05-29", [
  {
    cat: "Rates",
    title: "Fed officials discuss higher rates as inflation risks grow",
    text: "Several policymakers said the Fed may need to raise rates if the Middle East war keeps inflation high. The benchmark range stays at 3.50% to 3.75%. Markets now see the next move as a hike, not a cut.",
    srcName: "Reuters", srcDate: "29 May",
    url: "https://www.reuters.com/business/fed-officials-mull-raising-rates-curb-growing-inflation-risk-2026-05-29",
  },
], []);

day("2026-05-30", [], [], [{ h: "Notes", t: "A quiet Saturday. China's May PMI came out on 31 May." }]);

day("2026-05-31", [
  {
    cat: "Macro data",
    title: "China's factory PMI slips to the 50 line",
    text: "The official manufacturing index fell from 50.3 in April to 50.0 in May, the lowest in three months. New export orders contracted while input costs stayed high. The non-manufacturing index rose to 50.1.",
    srcName: "Reuters", srcDate: "31 May",
    url: "https://www.reuters.com/world/china/china-factory-activity-stalls-may-demand-weakens-2026-05-31",
  },
  {
    cat: "Regulation",
    title: "US tightens chip licence rules for Chinese units abroad",
    text: "The Bureau of Industry and Security said licences are needed for advanced chips sent to entities headquartered in China, even outside the country. Hundreds of thousands of chips may have reached such units. Owners do not have to stop using them.",
    srcName: "Reuters", srcDate: "31 May",
    url: "https://www.reuters.com/world/china/us-takes-step-halt-nvidia-ai-chip-shipments-chinese-firms-outside-china-2026-05-31",
  },
], []);

let files = 0, items = 0;
for (const d of days) {
  const ymd = d.d;
  const y = ymd.slice(0, 4), m = Number(ymd.slice(5, 7)), dd = Number(ymd.slice(8, 10));
  const label = `${dd} ${MONTHS[m - 1]} ${y}`;
  const title = `Finance digest — ${label}`;
  let body = `<h1>${title}</h1>\n<p>Daily finance news. World first, then MENA. Every item names its source.</p>\n`;
  body += `<h2>World</h2>\n`;
  if (d.world.length) {
    d.world.forEach((it, i) => {
      body += `<h3>${i + 1}. <span class="cat">${it.cat}</span> ${it.title}</h3>\n`;
      body += `<p>${it.text} Source: <a href="${it.url}">${it.srcName}, ${it.srcDate}</a>.</p>\n`;
      items++;
    });
  } else body += `<p class="note">No new World item today.</p>\n`;
  body += `<h2>MENA</h2>\n`;
  if (d.mena.length) {
    d.mena.forEach((it, i) => {
      body += `<h3>${i + 1}. <span class="cat">${it.cat}</span> ${it.title}</h3>\n`;
      body += `<p>${it.text} Source: <a href="${it.url}">${it.srcName}, ${it.srcDate}</a>.</p>\n`;
      items++;
    });
  } else body += `<p class="note">No new MENA item today.</p>\n`;
  for (const n of d.notes) body += `<h2 class="plain">${n.h}</h2>\n<p class="note">${n.t}</p>\n`;
  writeFileSync(`raw/finance/${ymd}.html`, HEAD.replace("TITLE", title) + body + "</body></html>\n");
  files++;
}
console.log(`wrote ${files} files, ${items} items`);
