import { mkdirSync, writeFileSync } from "node:fs";

const HEAD =
  '<!doctype html>\n<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>TITLE</title><style>body{font:16px/1.55 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;max-width:760px;margin:24px auto;padding:0 16px;color:#1b1f24;background:#fff}a{color:#0b62d6}h1{font-size:26px;line-height:1.2;margin:.2em 0 .6em}h2{font-size:20px;margin:1.4em 0 .4em}p{margin:.5em 0}@media(prefers-color-scheme:dark){body{background:#111417;color:#dde3e8}a{color:#7ab3ff}}</style></head><body>\n';
const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const P = (u) => "https://smry.ai/proxy?url=" + encodeURIComponent(u);
const days = [];
const day = (d, items, notes = []) => days.push({ d, items, notes });

day("2026-05-01", [], [{ h: "Notes", t: "No tech story on 1 May was worth an item. The month's first big items came the following week." }]);
day("2026-05-02", [], [{ h: "Notes", t: "A quiet Saturday. No company reported results, shipped a product or disclosed an incident on 2 May." }]);
day("2026-05-03", [], [{ h: "Notes", t: "A quiet Sunday. AMD opened the month's earnings run on 5 May." }]);

day("2026-05-04", [{
  cat: "Breach",
  title: "Hungarian media group loses 8.5TB to ransomware",
  text: "Mediaworks, a publisher friendly to Prime Minister Viktor Orban, confirmed that attackers stole and leaked almost 8.5TB of internal files. The cache holds payroll records, contracts, financial files and internal messages. A group called World Leaks claimed the attack.",
  srcName: "The Record", srcDate: "4 May",
  url: "https://therecord.media/ransomware-group-claims-breach-of-pro-orban-media-firm",
}]);

day("2026-05-05", [
  {
    cat: "Business",
    title: "AMD starts 2026 with a 38% revenue jump",
    text: "AMD reported $10.3 billion of revenue for the first quarter, up 38% from a year earlier, with net income of $1.4 billion. Data centre sales reached $5.8 billion, 57% higher, on EPYC processors and Instinct GPUs. Gross margin came in at 53%.",
    srcName: "AMD", srcDate: "5 May",
    url: "https://ir.amd.com/news-events/press-releases/detail/1284/amd-reports-first-quarter-2026-financial-results",
  },
  {
    cat: "Policy",
    title: "US test lab signs pre-release deals with three AI labs",
    text: "The Center for AI Standards and Innovation at NIST agreed with Google DeepMind, Microsoft and xAI to test frontier models before release. The deals let the government run national-security evaluations, and labs may remove safeguards for those tests. CAISI says it has completed more than 40 such reviews.",
    srcName: "Bloomberg", srcDate: "5 May",
    url: "https://www.bloomberg.com/news/articles/2026-05-05/ai-firms-agree-to-give-us-early-access-to-evaluate-their-models",
  },
  {
    cat: "Business",
    title: "PayPal cuts about a fifth of its staff",
    text: "PayPal is removing 4,760 jobs, about 20% of its workforce, after a fall in profit. The company put the move as a cost programme rather than a product change. It was the largest tech layoff of the first week of May.",
    srcName: "Quartz", srcDate: "6 May",
    url: "http://qz.com/paypal-layoffs-ceo-turnaround-cost-cutting-050626",
  },
]);

day("2026-05-06", [], [{ h: "Notes", t: "No item on 6 May was strong enough to stand alone. The EU's AI Act deal and Cloudflare's job cuts came the next day." }]);

day("2026-05-07", [
  {
    cat: "Policy",
    title: "EU governments and Parliament agree to water down AI Act",
    text: "After nine hours of talks, member states and lawmakers agreed to delay the high-risk rules to 2 December 2027 from August this year. Machinery leaves the act because other rules already cover it, and a ban on sexualised deepfakes goes in. The deal still needs formal approval.",
    srcName: "Reuters", srcDate: "7 May",
    url: "https://www.reuters.com/world/eu-countries-lawmakers-strike-provisional-deal-watered-down-ai-rules-2026-05-07",
  },
  {
    cat: "Business",
    title: "Cloudflare cuts 1,100 jobs as it rebuilds around AI",
    text: "Cloudflare will remove about 20% of its staff, more than 1,100 people, and take charges of $140 million to $150 million. Revenue guidance for the second quarter came in just under expectations at $664 million to $665 million. The shares fell about 19% after hours.",
    srcName: "Reuters", srcDate: "7 May",
    url: "https://www.reuters.com/business/world-at-work/cloudflare-cut-over-1100-jobs-2026-05-07",
  },
]);

day("2026-05-08", [{
  cat: "Business",
  title: "TSMC posts its best April on AI demand",
  text: "TSMC reported NT$410.73 billion, about $13.08 billion, of April sales, up 17.5% from a year earlier. It was the second-highest month in the company's history, just 1.1% below March. Sales for the first four months rose 29.9% to NT$1.54 trillion.",
  srcName: "Focus Taiwan", srcDate: "8 May",
  url: "https://focustaiwan.tw/business/202605080012",
}]);

day("2026-05-09", [], [{ h: "Notes", t: "A quiet Saturday. No major product or policy news on 9 May was worth an item." }]);

day("2026-05-10", [
  {
    cat: "Business",
    title: "Analysts see TSMC keeping Apple's main chip orders",
    text: "Apple and Intel reportedly reached a preliminary agreement for Intel to make some Apple chips. Taiwanese analysts still expect TSMC to hold the flagship work because of its packaging and yields. They said rivals lag on 2nm and power efficiency.",
    srcName: "Focus Taiwan", srcDate: "10 May",
    url: "https://focustaiwan.tw/business/202605100012",
  },
]);

day("2026-05-11", [{
  cat: "Policy",
  title: "EU extends cyber sanctions for another year",
  text: "The Council kept its cyber-attack sanctions in place until 18 May 2027 and updated the reasons for five listings. The regime covers 19 people and 7 entities with asset freezes and travel bans. The legal framework itself runs to 2028.",
  srcName: "Council of the EU", srcDate: "11 May",
  url: "https://www.consilium.europa.eu/en/press/press-releases/2026/05/11/cyber-attacks-council-extends-listings-until-may-2027",
}]);

day("2026-05-12", [
  {
    cat: "Releases",
    title: "Google previews Android 17 AI features before Apple's Siri update",
    text: "Google showed a set of Android 17 features built around Gemini weeks before Apple is due to announce its own iOS changes. The timing puts the two phone platforms on a collision course over assistant features. Details will come with the full release later in the year.",
    srcName: "Bloomberg", srcDate: "12 May",
    url: "https://www.bloomberg.com/news/articles/2026-05-12/google-unveils-android-ai-updates-ahead-of-apple-s-siri-revamp",
  },
  {
    cat: "Breach",
    title: "Foxconn confirms an attack after a gang claims Apple and Nvidia files",
    text: "Foxconn confirmed a cyber attack after the Nitrogen group said it stole data linked to Apple and Nvidia projects. The case points at the supply chain, where one contractor holds designs from several customers. Foxconn did not confirm the contents of the stolen files.",
    srcName: "The Register", srcDate: "12 May",
    url: "https://www.theregister.com/cyber-crime/2026/05/12/foxconn-confirms-cyberattack-after-nitrogen-claims-apple-nvidia-data-theft/5239144",
  },
]);

day("2026-05-13", [{
  cat: "Business",
  title: "Cisco cuts 4,000 jobs in a restructuring",
  text: "Cisco removed about 4,000 roles, roughly 5% of its staff, and set out a new operating model. The company framed the change as a shift of spending toward AI and security. It kept its dividend and buyback plans.",
  srcName: "Cisco", srcDate: "13 May",
  url: "https://blogs.cisco.com/news/our-path-forward",
}]);

day("2026-05-14", [{
  cat: "Chips",
  title: "TSMC raises its 2030 chip market forecast to $1.5 trillion",
  text: "TSMC now expects the global semiconductor market to pass $1.5 trillion by 2030, up from its earlier $1 trillion call. AI and high-performance computing should take 55% of that, with phones at 20% and cars at 10%. The company plans nine phases of fabs and packaging work in 2026.",
  srcName: "Reuters", srcDate: "14 May",
  url: "https://www.reuters.com/world/asia-pacific/tsmc-says-global-chip-market-hit-15-trillion-by-2030-ai-drives-growth-2026-05-14",
}]);

day("2026-05-15", [{
  cat: "Policy",
  title: "Arm faces an FTC antitrust probe over licensing",
  text: "The US Federal Trade Commission is investigating whether Arm breaks competition law in how it licenses chip designs. Investigators are looking at whether Arm degrades licences for CPU blueprints while building its own chips. Arm has not commented on the confidential probe.",
  srcName: "Bloomberg", srcDate: "15 May",
  url: "https://www.bloomberg.com/news/articles/2026-05-15/arm-holdings-said-to-face-us-antitrust-probe-over-chip-tech",
}]);

day("2026-05-16", [], [{ h: "Notes", t: "A quiet Saturday. No major tech item on 16 May was worth a place in the digest." }]);
day("2026-05-17", [], [{ h: "Notes", t: "A quiet Sunday. Google I/O opened the next week on 19 May." }]);

day("2026-05-18", [
  {
    cat: "Business",
    title: "Anthropic buys Stainless, the SDK generator used by rivals",
    text: "Anthropic acquired Stainless, a startup that turns API specifications into SDKs and integration code. OpenAI and Google were among its customers, so the deal takes a shared supplier into one camp. Anthropic says the tools will support agents and enterprise integrations.",
    srcName: "Anthropic", srcDate: "18 May",
    url: "https://www.anthropic.com/news/anthropic-acquires-stainless",
  },
  {
    cat: "Chips",
    title: "Intel says 18A yields are improving fast",
    text: "Chief executive Lip-Bu Tan said the 18A process was in poor shape when he took over and now improves by 7% to 8% a month. He expects commitments from several foundry customers in the second half of the year. Yields decide whether Intel can win outside business.",
    srcName: "CNBC", srcDate: "18 May",
    url: "https://www.cnbc.com/2026/05/18/intel-ceo-says-foundry-is-gaining-momentum-as-customer-interest-grows.html",
  },
  {
    cat: "Releases",
    title: "Apple readies grammar checks and a new Shortcuts app for iOS 27",
    text: "Apple is preparing AI writing tools, a grammar checker and a rebuilt Shortcuts app for the next iPhone and iPad systems. Custom wallpapers and new shortcut actions are also in test. The work aims to close the gap with rival assistants.",
    srcName: "Bloomberg", srcDate: "18 May",
    url: "https://www.bloomberg.com/news/articles/2026-05-18/apple-ios-27-ai-writing-grammar-help-new-shortcuts-app-custom-wallpapers",
  },
]);

day("2026-05-19", [
  {
    cat: "Releases",
    title: "Google packs I/O with agents, a new Search box and glasses",
    text: "Google's I/O keynote centred on Gemini 3.5, an agentic Search box, Gemini Omni for video and a first look at intelligent eyewear with Samsung. The Search box is the biggest change to the product in more than 25 years. Most features roll out in the following weeks.",
    srcName: "Google", srcDate: "19 May",
    url: "https://blog.google/innovation-and-ai/technology/ai/google-io-2026-all-our-announcements",
  },
  {
    cat: "Releases",
    title: "Search gains agents and a generative interface",
    text: "AI Mode now runs on Gemini 3.5 Flash for every user, and the search box expands to take long questions. Generative UI builds a layout for each answer from videos, images and articles. Search also gets background agents that keep working after the query.",
    srcName: "Google", srcDate: "19 May",
    url: "https://blog.google/products-and-platforms/products/search/search-io-2026",
  },
  {
    cat: "Releases",
    title: "Apple adds AI descriptions and live subtitles to accessibility tools",
    text: "VoiceOver, Magnifier, Voice Control and the Accessibility Reader get Apple Intelligence support for scene descriptions and natural-language navigation. The company also showed on-device subtitles for uncaptioned video and eye control of wheelchairs in Vision Pro. The features arrive later this year.",
    srcName: "Apple", srcDate: "19 May",
    url: "https://www.apple.com/newsroom/2026/05/apple-unveils-new-accessibility-features-and-updates-with-apple-intelligence",
  },
  {
    cat: "Business",
    title: "Google and Blackstone plan an AI cloud company with Google chips",
    text: "Blackstone will put in $5 billion of equity and become majority owner of a new AI cloud business built on Google's chips. With leverage the investment is worth about $25 billion. The venture targets customers now served by firms such as CoreWeave.",
    srcName: "Bloomberg", srcDate: "19 May",
    url: "https://www.bloomberg.com/news/articles/2026-05-19/google-to-create-ai-cloud-business-with-blackstone-wsj-says",
  },
  {
    cat: "Releases",
    title: "Intelligent eyewear with Gemini arrives in the autumn",
    text: "Google showed two types: audio glasses that speak in your ear and display glasses that show information in view. Both work hands-free and answer through Gemini. The audio model ships first, later this autumn.",
    srcName: "Google", srcDate: "19 May",
    url: "https://blog.google/products-and-platforms/platforms/android/android-xr-io-2026",
  },
]);

day("2026-05-20", [
  {
    cat: "Business",
    title: "Nvidia profit triples and adds an $80 billion buyback",
    text: "Nvidia beat forecasts for the quarter and guided second-quarter revenue above estimates. The company announced an $80 billion share buyback and a higher dividend. Chief executive Jensen Huang said Nvidia should grow faster than hyperscale spending.",
    srcName: "Reuters", srcDate: "20 May",
    url: "https://www.reuters.com/world/us/nvidia-earnings-report-live-ai-chipmaker-expected-post-jump-revenue-2026-05-20",
  },
  {
    cat: "Breach",
    title: "GitHub confirms a breach of about 3,800 internal repositories",
    text: "An employee installed a poisoned VS Code extension, and the attacker used the machine to copy GitHub-internal code. GitHub removed the extension and isolated the device, and says only internal repositories were taken. The company later linked the case to the TanStack npm supply-chain attack.",
    srcName: "BleepingComputer", srcDate: "20 May",
    url: "https://www.bleepingcomputer.com/news/security/github-confirms-breach-of-3-800-repos-via-malicious-vscode-extension",
  },
  {
    cat: "Breach",
    title: "Storm-2949 turns a stolen identity into a cloud-wide breach",
    text: "Microsoft reported a campaign that used social engineering to take over accounts and then read Microsoft 365 and Azure data. The actor copied large volumes of files and production data from one victim. The case shows how one identity can open a whole cloud tenant.",
    srcName: "Microsoft", srcDate: "18 May",
    url: "https://www.microsoft.com/en-us/security/blog/2026/05/18/storm-2949-turned-compromised-identity-into-cloud-wide-breach/",
  },
  {
    cat: "Business",
    title: "Meta starts 8,000 job cuts in its AI efficiency push",
    text: "Meta told thousands of employees across Asia and the US that their roles were gone, about 10% of staff. The company says the cuts fund heavier spending on AI. It is the largest single tech layoff of May.",
    srcName: "Bloomberg", srcDate: "19 May",
    url: "https://www.bloomberg.com/news/articles/2026-05-19/meta-begins-job-cuts-in-efficiency-push-spurred-on-by-ai",
  },
  {
    cat: "Business",
    title: "Intuit removes 17% of its jobs",
    text: "Intuit is cutting about 3,000 roles to simplify operations and put more weight behind AI products. US staff leave on 31 July with 16 weeks of pay plus two weeks per year of service. The company had about 18,200 employees.",
    srcName: "Reuters", srcDate: "20 May",
    url: "https://www.reuters.com/business/world-at-work/intuit-cut-17-global-jobs-streamline-operations-memo-shows-2026-05-20",
  },
]);

day("2026-05-21", [{
  cat: "Chips",
  title: "AMD starts making its Venice server chip on TSMC 2nm",
  text: "AMD began the production ramp of its sixth-generation EPYC processor, codenamed Venice, on TSMC's 2nm process in Taiwan. Later output will come from TSMC's Arizona plant. It is the first server CPU family on that node.",
  srcName: "AMD", srcDate: "21 May",
  url: "https://ir.amd.com/news-events/press-releases/detail/1287/amd-announces-production-ramp-of-next-generation-amd-epyc-processor-venice-on-tsmc-2nm-process-technology",
}]);

day("2026-05-22", [
  {
    cat: "Policy",
    title: "Google appeals the ruling that it is a search monopolist",
    text: "Google asked a federal appeals court to overturn the finding that it broke antitrust law in search. It also wants to remove the order to share some data with rivals. The appeal keeps the case alive for another year.",
    srcName: "New York Times", srcDate: "22 May",
    url: P("https://www.nytimes.com/2026/05/22/technology/google-appeals-search-case.html"),
  },
  {
    cat: "Chips",
    title: "AMD asks Taiwan partners for more CPU capacity",
    text: "Chief executive Lisa Su said demand for CPUs is outstripping supply as agentic AI raises processor use. AMD is working with Taiwanese partners to add capacity every quarter and much more in 2027. China is about 20% of AMD's revenue.",
    srcName: "Reuters", srcDate: "22 May",
    url: "https://www.reuters.com/world/asia-pacific/amd-asking-partners-ramp-up-production-ceo-says-2026-05-22",
  },
  {
    cat: "Business",
    title: "Musk loses his suit against OpenAI",
    text: "A jury rejected Elon Musk's claims over OpenAI's shift to a capped-profit structure. The verdict removes a legal cloud over the company's plans. Musk's xAI remains a competitor in the same market.",
    srcName: "TechTarget", srcDate: "22 May",
    url: "https://www.techtarget.com/news/Weekly-tech-news-Musk-lawsuit-verdict-Anthropic-acquisition-Meta-layoffs-and-billions-for-quantum/846537",
  },
]);

day("2026-05-23", [{
  cat: "Business",
  title: "Nvidia puts China inside its $200 billion CPU forecast",
  text: "Jensen Huang said his forecast of a $200 billion market for CPUs includes China. Nvidia has US licences to sell H200 chips there but no Chinese approval yet. He said serving the market would be terrific.",
  srcName: "Reuters", srcDate: "23 May",
  url: "https://www.reuters.com/world/china/nvidia-says-its-forecast-200-billion-cpu-market-includes-china-2026-05-23",
}]);

day("2026-05-24", [], [{ h: "Notes", t: "A quiet Sunday. The week's largest incident reports and Temu's fine came from 26 to 28 May." }]);

day("2026-05-25", [{
  cat: "Breach",
  title: "7-Eleven confirms a breach of franchisee documents",
  text: "ShinyHunters said it took more than 600,000 Salesforce records from systems that hold franchisee paperwork. 7-Eleven confirmed unauthorised access and offered identity protection. The data includes personal and corporate details.",
  srcName: "Check Point Research", srcDate: "25 May",
  url: "https://research.checkpoint.com/2026/25th-may-threat-intelligence-report/",
}]);

day("2026-05-26", [
  {
    cat: "Breach",
    title: "Lithuania reports a leak of 600,000 register entries",
    text: "Attackers used credentials from authorised institutions to pull more than 600,000 records on property and legal entities. The government called it the work of a foreign country. Registers stayed online while access was tightened.",
    srcName: "Euronews", srcDate: "25 May",
    url: "https://www.euronews.com/2026/05/25/lithuania-warns-mass-data-leak-was-work-of-foreign-country",
  },
  {
    cat: "Breach",
    title: "DentaQuest hack affects more than 15 million people",
    text: "The dental benefits company disclosed a breach that exposed personal and health data of over 15 million people. It is one of the largest health leaks of the year. Notification letters went out at the end of May.",
    srcName: "Now Hacked", srcDate: "26 May",
    url: "https://now-hacked.com/en/incidents/21349",
  },
  {
    cat: "Security",
    title: "CrowdStrike and Google take down the Glassworm botnet",
    text: "CrowdStrike, Google and the Shadowserver Foundation disabled the command servers of Glassworm at the same time. The network infected developer tools, VS Code extensions and npm and PyPI packages to steal credentials. The takedown removes the control channel, not the already infected machines.",
    srcName: "CrowdStrike", srcDate: "26 May",
    url: "https://www.crowdstrike.com/en-us/blog/inside-crowdstrike-takedown-of-a-developer-targeting-botnet/",
  },
]);

day("2026-05-27", [
  {
    cat: "Chips",
    title: "Nvidia plans to spend $150 billion a year in Taiwan",
    text: "Jensen Huang said Nvidia's Taiwan spending will rise from about $100 billion to $150 billion a year, against $10 billion to $15 billion four or five years ago. The company will build a campus for 4,000 staff in Taipei, opening in 2030. Taiwan chip shares hit a record on the news.",
    srcName: "CNBC", srcDate: "27 May",
    url: "https://www.cnbc.com/2026/05/27/nvidia-taiwan-investment-150-billion-spending.html",
  },
  {
    cat: "Business",
    title: "Snowflake signs a $6 billion AWS deal for Graviton",
    text: "The five-year agreement gives Snowflake more access to AWS's Arm-based Graviton processors. CPU demand is rising as agents do more everyday work, while GPUs stay on training and reasoning. AWS sells its own chips as a cheaper option than Intel and AMD parts.",
    srcName: "Reuters", srcDate: "27 May",
    url: "https://www.reuters.com/business/retail-consumer/snowflake-signs-6-billion-deal-with-aws-tied-ai-infrastructure-2026-05-27",
  },
  {
    cat: "Security",
    title: "ECB tells banks to spend more on cyber defence",
    text: "Outgoing vice-president Luis de Guindos said banks must understand what new AI models can do to software security. He called for more investment and faster patching. The warning came as attackers use AI to find flaws at speed.",
    srcName: "Reuters", srcDate: "27 May",
    url: "https://www.reuters.com/legal/litigation/euro-zone-banks-need-tighter-cyber-security-amid-ai-risk-ecb-says-2026-05-27",
  },
]);

day("2026-05-28", [
  {
    cat: "Policy",
    title: "EU fines Temu €200 million under the Digital Services Act",
    text: "The Commission said Temu failed to assess the systemic risk of illegal products on its marketplace. The €200 million fine is one of the largest under the DSA. Temu must now change how it reviews risk.",
    srcName: "European Commission", srcDate: "28 May",
    url: "https://ec.europa.eu/commission/presscorner/detail/en/mex_26_1182",
  },
  {
    cat: "Security",
    title: "One actor publishes 14 malicious npm packages in four hours",
    text: "Microsoft traced the packages to a new maintainer alias, vpmdhaj, and said they steal cloud and CI/CD credentials. The names copy popular libraries to catch typos. The campaign shows how fast a supply-chain attack can be staged.",
    srcName: "Microsoft", srcDate: "28 May",
    url: "https://www.microsoft.com/en-us/security/blog/2026/05/28/typosquatted-npm-packages-used-steal-cloud-ci-cd-secrets",
  },
  {
    cat: "Breach",
    title: "Meter maker Kamstrup reports an attack through a supplier system",
    text: "Kamstrup confirmed that a third-party solution it uses was hit by a cyber attack. The Danish meter maker says a small number of customers and partners are affected. Norwegian utilities were told to check whether their data was exposed.",
    srcName: "Digi.no", srcDate: "28 May",
    url: "https://digi.no/sikkerhet/strommaler-produsent-er-hacket-norske-kunder-kan-vaere-berort/3405125",
  },
  {
    cat: "Releases",
    title: "Google opens Universal Cart and agent payment protocols",
    text: "Universal Cart lets an AI agent build one basket across shops, and AP2 and UCP set rules for agent payments. Google wants a common standard before agents buy on a user's behalf. Merchants must adopt the protocols to take part.",
    srcName: "Google on X", srcDate: "28 May",
    url: "https://x.com/Google/status/2059673635967701068",
  },
]);

day("2026-05-29", [
  {
    cat: "Breach",
    title: "BCD Travel investigates a claim of 396,000 stolen accounts",
    text: "ShinyHunters published 396,000 email addresses and said they came from the travel agency. BCD Travel opened an investigation but has not confirmed the source. The case follows other Salesforce data thefts this month.",
    srcName: "Security.nl", srcDate: "29 May",
    url: "https://security.nl/posting/939498/Vermeend+datalek+zakenreisbureau+BCD+Travel+betreft+396_000+accounts",
  },
  {
    cat: "Breach",
    title: "Health software vendor RXNT reports 353,844 affected people",
    text: "The breach notice filed in Washington state covers more than 350,000 people. RXNT sells practice software to clinics, so patient records from many offices may sit in one system. The company did not say how the attacker got in.",
    srcName: "CyberOutages", srcDate: "29 May",
    url: "https://cyberoutages.com/incident/wa-ag-24222",
  },
  {
    cat: "Breach",
    title: "Texas Capital Bank tells 86,000 Texans of a breach",
    text: "The bank reported the incident to the state and began notifying customers in Texas. It did not say which systems the attacker reached. The notice adds to a heavy week of financial-sector disclosures.",
    srcName: "Now Hacked", srcDate: "29 May",
    url: "https://now-hacked.com/en/incidents/21405",
  },
]);

day("2026-05-30", [], [{ h: "Notes", t: "A quiet Saturday. The month's last policy item came from the US Commerce Department on 31 May." }]);

day("2026-05-31", [
  {
    cat: "Policy",
    title: "US closes a loophole on Nvidia chips sold to Chinese units abroad",
    text: "The Bureau of Industry and Security said licence rules apply to entities headquartered in China even when they sit outside the country. Industry sources say hundreds of thousands of advanced chips may have reached such units. Current owners do not have to stop using the hardware.",
    srcName: "Reuters", srcDate: "31 May",
    url: "https://www.reuters.com/world/china/us-takes-step-halt-nvidia-ai-chip-shipments-chinese-firms-outside-china-2026-05-31",
  },
  {
    cat: "Chips",
    title: "TSMC puts Nvidia AI to work inside its fabs",
    text: "TSMC is using Nvidia CUDA-X libraries for lithography, process simulation and fab control. Its defect inspection runs on Nvidia Metropolis and TAO, which cut repeated labelling and retraining. Nvidia says GPU lithography improves cost or cycle time by 20% to 50%.",
    srcName: "NVIDIA", srcDate: "31 May",
    url: "https://nvidianews.nvidia.com/news/nvidia-and-tsmc-bring-ai-into-fabs-to-advance-semiconductor-design-and-manufacturing",
  },
]);

let files = 0, items = 0;
for (const d of days) {
  const ymd = d.d;
  const y = ymd.slice(0, 4), m = Number(ymd.slice(5, 7)), dd = Number(ymd.slice(8, 10));
  const label = `${dd} ${MONTHS[m - 1]} ${y}`;
  const title = `Tech news digest — ${label}`;
  let body = `<h1>${title}</h1>\n<p>Daily tech news. Every item names its source.</p>\n`;
  d.items.forEach((it, i) => {
    body += `<h3>${i + 1}. <span class="cat">${it.cat}</span> ${it.title}</h3>\n`;
    body += `<p>${it.text} Source: <a href="${it.url}">${it.srcName}, ${it.srcDate}</a>.</p>\n`;
    items++;
  });
  for (const n of d.notes) body += `<h2 class="plain">${n.h}</h2>\n<p class="note">${n.t}</p>\n`;
  writeFileSync(`raw/tech/${ymd}.html`, HEAD.replace("TITLE", title) + body + "</body></html>\n");
  files++;
}
console.log(`wrote ${files} files, ${items} items`);
