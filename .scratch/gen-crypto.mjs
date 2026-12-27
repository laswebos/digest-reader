import { writeFileSync } from "node:fs";

const HEAD =
  '<!doctype html>\n<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>TITLE</title><style>body{font:16px/1.55 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;max-width:760px;margin:24px auto;padding:0 16px;color:#1b1f24;background:#fff}a{color:#0b62d6}h1{font-size:26px;line-height:1.2;margin:.2em 0 .6em}h2{font-size:20px;margin:1.4em 0 .4em}p{margin:.5em 0}@media(prefers-color-scheme:dark){body{background:#111417;color:#dde3e8}a{color:#7ab3ff}}</style></head><body>\n';
const M = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const days = [];
const add = (d, w, m, notes = []) => days.push({ d, w, m, notes });
const it = (cat, title, text, srcName, srcDate, url) => ({ cat, title, text, srcName, srcDate, url });

add("2026-05-01", [
  it("Regulation", "Clarity Act text splits stablecoin rewards from bank yield",
    "Senators Thom Tillis and Angela Alsobrooks released compromise wording for the Digital Asset Market Clarity Act. It bars stablecoin issuers from paying interest just for holding a balance, but lets crypto firms keep reward programmes that are not the economic equal of a bank deposit. The bill still needs a floor vote.",
    "CoinDesk", "1 May", "https://www.coindesk.com/policy/2026/05/01/clarity-act-text-lets-crypto-firms-offer-stablecoin-rewards-while-shielding-bank-yield"),
], [], [{ h: "What to watch next", t: "The Senate Banking Committee markup of the Clarity Act is set for 14 May." }]);

add("2026-05-02", [], [], [{ h: "What to watch next", t: "ETF flow data for 1 May lands on the next US trading day." }]);
add("2026-05-03", [], [], [{ h: "What to watch next", t: "A quiet Sunday. Asia opens on 4 May." }]);
add("2026-05-04", [], [], [{ h: "What to watch next", t: "US spot bitcoin ETF flows for 4 May are published the next morning." }]);

add("2026-05-05", [
  it("Breach", "Drift sets out a recovery plan after a $295 million exploit",
    "Drift lost $295.4 million on 1 April in an attack it links to a North Korea-backed group named by Mandiant. The plan issues recovery tokens tied to verified user losses and fills a pool that starts near $3.8 million and could reach about $151 million from revenue, Tether support and partners. The protocol also put a 10% bounty on recovered assets and wants to relaunch in the second quarter.",
    "CoinDesk", "5 May", "https://www.coindesk.com/business/2026/05/05/drift-outlines-a-recovery-plan-for-users-after-usd295-million-dprk-linked-exploit"),
  it("Institutional", "Bitcoin ETFs take in $532 million in one session",
    "US spot bitcoin funds added $532.2 million on 4 May, a third straight day of inflows. BlackRock's IBIT brought $335.5 million and Fidelity's FBTC $184.6 million. Bitcoin traded near $80,630 when the note was written.",
    "The Block", "5 May", "https://www.theblock.co/news/markets/2026-05-05-us-spot-bitcoin-etfs-draw-532-million-as-inflows-extend-to-a-third-day-led-by-blackrock-and-fidelity-399990"),
], [], []);

add("2026-05-06", [
  it("Institutional", "Two-day ETF inflows near $1 billion as bitcoin clears $81,000",
    "Funds took $467.4 million on 5 May after $532 million the day before, for about $999 million in two sessions. May inflows reached $1.63 billion and assets under management about $109 billion, the highest this year. Bitcoin rose past $81,000 during the run.",
    "Cointelegraph", "6 May", "https://cointelegraph.com/news/bitcoin-etfs-1-billion-inflows-btc-surge-past-80k"),
], [], []);

add("2026-05-07", [], [
  it("Tech and upgrades", "UAE stablecoin issuers build a dirham-to-dollar settlement rail",
    "AE Coin and USD Universal are linking their tokens through a conversion system run on Al Maryah Community Bank. Firms can move between the dirham-pegged AE Coin and the dollar-backed USDU inside the UAE payment token rules. Aquanow and Changer.ae will give the first access.",
    "Cointelegraph", "7 May", "https://cointelegraph.com/news/uae-regulated-stablecoins-to-develop-aed-usd-conversion-rails-for-institutional-settlement"),
], []);

add("2026-05-08", [
  it("Markets", "An AWS failure stops Coinbase trading for hours",
    "Users could not trade on web or mobile after failures hit several AWS availability zones in Virginia. Coinbase switched to cancel-only mode before service returned. The outage drew criticism while the exchange works through a weak first quarter and a 14% cut in staff.",
    "CoinDesk", "8 May", "https://www.coindesk.com/business/2026/05/08/coinbase-disruption-tied-to-aws-outage-draws-criticism-amid-staff-layoffs-and-q1-losses"),
], [], []);
add("2026-05-09", [], [], [{ h: "What to watch next", t: "A quiet Saturday. Flow and policy news resumes on 11 May." }]);
add("2026-05-10", [], [], [{ h: "What to watch next", t: "A quiet Sunday." }]);

add("2026-05-11", [
  it("Tech and upgrades", "Ethereum moves Glamsterdam to the third quarter",
    "The Ethereum Foundation's May update set a 200 million gas limit floor for after the upgrade, far above today's level near 60 million. Core developers also stabilised enshrined proposer-builder separation and finalised EIP-8037 on state pricing. The hard fork, first planned for June, now lands in the third quarter.",
    "Ethereum Foundation", "11 May", "https://blog.ethereum.org/2026/05/11/protocol-update-may-26"),
], [], []);

add("2026-05-12", [
  it("Institutional", "CleanSpark loses $378 million as mining margins turn negative",
    "The miner posted a net loss of $378.3 million for the quarter to 31 March, against $138.8 million a year before. Revenue fell 25% to $136.4 million even as the firm doubled the power it has under contract. Shares fell more than 9% before the open, and the company is shifting sites toward AI and high-performance computing.",
    "CoinDesk", "12 May", "https://www.coindesk.com/business/2026/05/12/cleanspark-s-stocks-slides-9-as-firm-reports-usd378-3-million-quarterly-loss"),
  it("Tech and upgrades", "Solana's Alpenglow consensus goes live for community testing",
    "Anza put the new consensus code on a public test cluster so outside validators can run it. Alpenglow replaces TowerBFT and Proof-of-History with Votor and Rotor and aims to cut finality from about 12.8 seconds to around 150 milliseconds. Mainnet is possible next quarter if the tests hold.",
    "Unchained", "12 May", "https://unchainedcrypto.com/solanas-alpenglow-goes-live-for-community-testing-as-mainnet-target-moves-to-next-quarter"),
], [], []);

add("2026-05-13", [
  it("Markets", "WazirX adds futures trading as it works through a hack",
    "The Indian exchange opened futures trading on 13 May, about seven months after it resumed operations. WazirX says revenue from the new product will help its restructuring. It is still recovering from a $230 million attack.",
    "Business Today", "13 May", "https://www.businesstoday.in/technology/story/wazirx-launches-crypto-futures-trading-as-exchange-pushes-recovery-after-230-million-hack-531229-2026-05-13"),
], [], []);

add("2026-05-14", [
  it("Institutional", "Bitcoin ETFs lose $635 million in a day, the most since January",
    "The eleven US spot funds shed $635 million on 13 May and $1.26 billion over five sessions. Total net inflows since launch fell to $58.5 billion from $59.76 billion a week earlier. Bitcoin stalled under its 200-day average near $82,000 and traded around $79,400.",
    "CoinDesk", "14 May", "https://www.coindesk.com/markets/2026/05/14/bitcoin-investors-yanked-usd635-million-from-spot-etfs-in-a-day-here-s-what-it-means-for-price"),
  it("Regulation", "Senate Banking Committee advances the Clarity Act",
    "The committee sent the market structure bill forward with every Republican and two Democrats, Ruben Gallego and Angela Alsobrooks, in favour. Both Democrats said their floor vote is not settled. The American Bankers Association is still pushing for tighter stablecoin rules.",
    "Reuters", "14 May", "https://www.reuters.com/legal/transactional/us-senate-committee-weigh-crypto-bill-milestone-digital-assets-2026-05-14"),
], [], []);

add("2026-05-15", [
  it("Markets", "Bitcoin slips under $79,000 for its first down week since March",
    "Bitcoin fell as much as 3.4% to about $78,600 on 15 May, its lowest in two weeks. Ether lost nearly 4% to $2,200. The drop came with falls in stock and bond markets as inflation and oil prices worried investors.",
    "Bloomberg", "15 May", "https://www.bloomberg.com/news/articles/2026-05-15/bitcoin-dips-below-79-000-as-inflation-fears-hit-risk-assets"),
  it("Regulation", "Georgia passes its own stablecoin licensing law",
    "Governor Brian Kemp signed HB 1272 on 11 May, giving the state Department of Banking and Finance power to license payment stablecoin issuers. Issuers must hold one-to-one reserves, publish monthly reserve reports and sign them off. The law starts on 18 January 2027 or 120 days after the federal GENIUS Act rules are final.",
    "Orrick", "15 May", "https://infobytes.orrick.com/2026-05-15/georgia-enacts-state-licensing-regime-for-payment-stablecoin-issuers"),
], [
  it("Institutional", "A Saudi firm says it holds $12.5 billion of tokenisation mandates",
    "Faisal Monai, who helped build Saudi payment rails, now chairs droppRWA and targets tokenised real estate first. He says stablecoin settlement for property will be live by late 2026. His longer plan is a national tokenised system by 2030.",
    "CoinDesk", "15 May", "https://www.coindesk.com/business/2026/05/15/saudi-arabia-is-tokenizing-its-multi-trillion-dollar-economy-to-protect-its-wealth-from-global-shocks"),
  it("Regulation", "Qatar Financial Centre and Commercial Bank link firms to banking",
    "The two signed a memorandum to give QFC-licensed firms faster access to bank accounts. The deal also covers joint work on fintech, tokenisation tests in the QFC Digital Assets Lab, events and hackathons. New licensees get banking services at once.",
    "LARA on the Block", "15 May", "https://laraontheblock.com/qfc-and-commercial-bank-of-qatar-to-support-fintech-and-digital-asset-firms"),
  it("Funding", "Fasset raises $51 million with Gulf money in the round",
    "The UAE-regulated exchange and banking platform closed a Series B led by SBI Group, with Investcorp, ArPortfoy and several family offices. The money goes to its Los Angeles stablecoin-based neobank and cross-border payment rails.",
    "LARA on the Block", "15 May", "https://laraontheblock.com/bahrain-investcorp-participates-in-51-million-investment-in-fasset"),
], []);

add("2026-05-16", [
  it("Breach", "Bisq loses 11.6 bitcoin to a flaw in its trade protocol",
    "The attack ran on 1 May against Bisq v1 and used a modified client to skip validation checks. Only altcoin trades were hit; fiat trades were protected and wallets were not drained. Ten users lost 11.59104 BTC in total, most of it from three traders, and the team stopped trading by forcing an update.",
    "Bisq", "16 May", "https://bisq.network/blog/security-incident-post-mortem"),
], [], []);

add("2026-05-17", [], [], [{ h: "What to watch next", t: "A quiet Sunday. The weekly exploit round-up follows on 19 May." }]);

add("2026-05-18", [], [
  it("Tech and upgrades", "ADI Chain adds a tokenisation stack for ADGM securities",
    "ADI Foundation and SettleMint built a system that creates, records and services tokenised securities on ADI Chain. SettleMint supplies an ERC-3643 implementation and ADI the settlement ledger. The partners say the setup fits the ADGM rulebook.",
    "EIN Presswire", "18 May", "https://www.einpresswire.com/article/913399868/adi-foundation-and-settlemint-bring-capital-markets-tokenization-to-the-uae"),
], []);

add("2026-05-19", [
  it("Breach", "Echo Protocol loses about $77 million in an eBTC minting attack",
    "An attacker used a compromised admin key to mint about 1,000 eBTC on Monad, then borrowed $3.45 million of wrapped bitcoin against part of it and sent funds through Tornado Cash. Echo regained the keys and burned the 955 eBTC the attacker still held. PeckShield flagged the attack.",
    "CoinDesk", "19 May", "https://www.coindesk.com/business/2026/05/19/echo-protocol-suffers-usd76-million-exploit-in-ebtc-minting-attack-on-monad"),
  it("Regulation", "Trump orders a review of fintech access to payment rails",
    "The executive order signed on 19 May tells federal regulators to name rules that block fintech firms from partnering with banks, within three months. They must then act within six months. Crypto firms have long said bank access is their main barrier in the US.",
    "Lowenstein Sandler", "21 May", "https://www.lowenstein.com/news-insights/newsletters/crypto-brief-may-21-2026"),
  it("Hacks", "Two bridge and cross-chain attacks cost about $4.7 million",
    "BlockSec counted three incidents in the week: Transit Finance lost about $1.88 million on TRON through a deprecated bridge that still had live approvals, and TAC lost about $2.8 million through a deposit flow that did not check the wallet. A Uniswap V4 hook protocol lost about $46,750 to price manipulation.",
    "BlockSec", "19 May", "https://blocksec.com/blog/weekly-web3-security-roundup-2026-05-17"),
], [
  it("Institutional", "Standard Chartered will bank Rain in Bahrain and the UAE",
    "The multi-jurisdiction agreement covers segregated client money accounts, fiat settlement and correspondent banking. Rain can settle in dirhams, Bahraini dinars and dollars for retail and institutional clients. Rain holds licences in both countries.",
    "LARA on the Block", "19 May", "https://laraontheblock.com/standard-chartered-to-serve-rain-crypto-brokerage-customers"),
], []);

add("2026-05-20", [
  it("Regulation", "Brussels opens its review of the MiCA crypto rules",
    "The European Commission started a public consultation and a targeted one for the industry, both open until 31 August. They feed the reports the law requires on gaps and on how MiCA has worked. Scope, the stablecoin regime and the rules for crypto service providers are all in play.",
    "European Commission", "20 May", "https://finance.ec.europa.eu/news/commission-seeks-feedback-functioning-eu-crypto-assets-rules-2026-05-20_en"),
  it("Breach", "Bankr freezes trading after 14 customer wallets are drained",
    "The AI trading assistant said an attacker reached 14 wallets and it switched off swaps, transfers and deployments while it investigated. Some users reported losses up to $150,000. Bankr said it will repay all lost funds and told users to move assets to a new wallet.",
    "Cointelegraph", "20 May", "https://cointelegraph.com/news/bankr-disables-transactions-after-14-wallets-hacked"),
  it("Regulation", "House tax writers bring back the Digital Asset PARITY Act",
    "Representatives Max Miller and Steven Horsford reintroduced the bill on 20 May. It would keep everyday stablecoin payments from triggering gains or third-party reporting, set source-of-income rules for trading, extend securities lending rules to crypto and widen the wash-sale rule to digital assets.",
    "Lowenstein Sandler", "21 May", "https://www.lowenstein.com/news-insights/newsletters/crypto-brief-may-21-2026"),
], [], []);

add("2026-05-21", [
  it("Markets", "Bitcoin fails at $78,000 as ETF outflows stretch to four days",
    "Funds shed $70.5 million on 20 May, and ether funds posted an eighth straight day of selling. A $584 million long liquidation on 19 May was the largest single-session flush since early February. Analysts say a move over $80,000 needs ETF or treasury buying, or a short squeeze.",
    "The Block", "21 May", "https://www.theblock.co/news/markets/2026-05-21-rally-slows-into-resistance-bitcoin-stalls-below-78000-as-etf-outflows-and-long-liquidations-deepen-recovery-doubts-402165"),
], [
  it("Institutional", "Kraken gets preliminary VARA approval to serve Dubai",
    "The Dubai regulator gave Payward, Kraken's parent, a preliminary broker-dealer and investment management authorisation. The exchange plans spot and margin trading, over-the-counter deals, staking, transfers and its Prime service for institutions. Clients will fund and withdraw in dirhams through Payward FZCO.",
    "Decrypt", "21 May", "https://decrypt.co/368643/crypto-exchange-kraken-secures-vara-license-launch-dubai"),
], []);

add("2026-05-22", [
  it("Regulation", "ECB warns ministers that easy euro stablecoin rules carry risk",
    "The central bank told EU finance ministers that plans to grow euro stablecoins could cut bank lending and make interest rates harder to control. A Bruegel paper had proposed softer liquidity rules and even access to ECB funding. The aim was to challenge dollar dominance in stablecoins.",
    "Reuters", "22 May", "https://www.reuters.com/business/finance/ecb-rebuffs-proposals-boost-euro-stablecoins-too-risky-2026-05-22"),
], [], []);

add("2026-05-23", [
  it("Markets", "Bitcoin falls to $74,305 as two weeks of ETF selling bites",
    "The price hit its lowest level since 20 April, about 10% under the $82,500 high of 6 May. US spot funds lost $1.26 billion in the week after about $1 billion the week before, for $2.26 billion over two weeks. Rising government bond yields pulled money out of assets that pay no income.",
    "CoinDesk", "23 May", "https://www.coindesk.com/markets/2026/05/23/bitcoin-tanks-to-usd74-300-as-spot-etfs-bleed-usd2-26-billion-in-two-weeks"),
  it("Institutional", "Ether ETFs post a tenth straight session of outflows",
    "The nine US spot ether funds lost $216 million in the week and have now bled for ten sessions, the longest run since March 2025. Cumulative inflows are down to $11.62 billion against $11.84 billion in net assets. Bitcoin funds had their worst week since late January, losing $1.26 billion.",
    "The Block", "23 May", "https://www.theblock.co/news/markets/2026-05-23-spot-bitcoin-etfs-shed-1-26-billion-in-worst-week-since-late-january-as-ether-funds-see-10-day-outflow-streak-402420"),
], [], []);

add("2026-05-24", [
  it("Breach", "StablR's euro and dollar tokens lose their pegs after a mint attack",
    "An attacker took control of the issuer's minting contract and created 4.5 million EURR and 8.35 million USDR, then sold about $10.4 million of face value on exchanges. EURR fell to $0.85 and USDR to $0.40. StablR confirmed the incident about eight hours after activity on the contracts stopped.",
    "The Block", "24 May", "https://www.theblock.co/news/regulation/2026-05-24-stablrs-eurr-and-usdr-depeg-after-attacker-mints-13-5-million-in-unbacked-tokens-through-multisig-exploit-402429"),
], [
  it("Institutional", "IHC moves Dh110 million with a dirham stablecoin",
    "International Holding Company settled a Dh110 million, or about $30 million, transaction in DDSC on ADI Chain. The issuer had recently won Central Bank of the UAE approval. It is one of the largest stablecoin payments recorded in the region.",
    "Khaleej Times", "24 May", "https://www.khaleejtimes.com/business/cryptocurrency/uae-advances-digital-finance-push-with-dh110m-stablecoin-transaction"),
], []);

add("2026-05-25", [], [
  it("Regulation", "War pushes UAE firms toward dirham stablecoin rails",
    "The Middle East Stablecoin Association says the Iran conflict speeded up work on payment routes to China, India and Africa. The central bank has built a regulated dirham payment-token framework, and foreign stablecoins stay restricted inside the country. Zand, Rakbank, First Abu Dhabi Bank and Al Maryah have approval or have applied to issue.",
    "AGBI", "25 May", "https://www.agbi.com/analysis/finance/2026/05/iran-conflict-accelerates-uae-stablecoin-push"),
  it("Tech and upgrades", "Ledger adds the ADI token from the UAE-linked chain",
    "The hardware wallet maker now supports $ADI in Ledger Wallet and on its signing devices. ADI Chain is a layer-2 built for regulated stablecoins and tokenised assets. The token pays gas on the network.",
    "Cointelegraph", "25 May", "https://cointelegraph.com/news/ledger-integrates-uae-backed-adi-token-as-gulf-blockchain-infrastructure-expands"),
], []);

add("2026-05-26", [
  it("Regulation", "Britain sanctions HTX and a ruble stablecoin issuer",
    "The Foreign Office listed 18 people and firms accused of moving money and goods for Russia's war effort, including Huobi Global and the operators of Rapira and Bitpapa. For the first time Britain applied banking-style sanctions to crypto exchanges, so UK firms must freeze funds and trace transactions. Officials linked the A7 network to more than $90 billion of military support.",
    "CoinDesk", "26 May", "https://www.coindesk.com/business/2026/05/26/uk-sanctions-huobi-and-ruble-stablecoin-issuer-in-crackdown-on-russia-crypto-networks"),
], [], []);

add("2026-05-27", [
  it("Tech and upgrades", "XRP Ledger validators must update for a 27 May amendment",
    "Version 3.1.3 carries the fixCleanup3_1_3 amendment, which was set to activate on 27 May. Nodes on older software can be blocked from amendments and lose normal transaction processing. The fix covers expired NFT offers, permissioned domains, vault withdrawals and loan accounting.",
    "crypto.news", "18 May", "https://crypto.news/xrpl-validators-face-may-27-deadline-as-upgrade-nears-activation"),
], [], []);

add("2026-05-28", [
  it("Institutional", "BlackRock's bitcoin fund loses $528 million in a day",
    "IBIT shed $527.84 million on 27 May, its second-largest daily outflow since launch. The eleven US spot funds lost $733.43 million together, taking more than $2 billion out in two weeks as bitcoin fell below $73,000. A $1.29 billion block trade in IBIT the day before pointed to institutions cutting exposure.",
    "CoinDesk", "28 May", "https://www.coindesk.com/markets/2026/05/28/blackrock-s-bitcoin-etf-sheds-usd528-million-the-second-largest-daily-outflow-on-record"),
  it("Regulation", "French regulator threatens unlicensed crypto firms with court",
    "The AMF said firms without a MiCA licence by 30 June can be blacklisted and sued. It has already warned that some companies have not answered requests for a wind-down plan. The deadline applies across the EU.",
    "Reuters", "28 May", "https://www.reuters.com/business/finance/crypto-companies-without-eu-licences-face-prosecution-french-regulator-warns-2026-05-28"),
  it("Tech and upgrades", "Gemini puts a Grok-powered feed inside its app",
    "Command Center gives users live signals, summaries and predictions, shaped by what they follow. It was built with SpaceXAI and runs on Grok. The exchange is pushing beyond spot trading into derivatives and prediction markets.",
    "The Block", "28 May", "https://www.theblock.co/news/web3/2026-05-28-gemini-crypto-exchange-launches-ai-data-feed-powered-grok-402961"),
], [], []);

add("2026-05-29", [
  it("Institutional", "May ends with $2.4 billion out of bitcoin ETFs",
    "US spot funds had net outflows of $2.4 billion over 20 trading days, with six days of inflows and 14 of outflows. The worst day was 27 May at minus $733.4 million, and IBIT alone lost about $1.4 billion in the month. April had added $1.97 billion.",
    "TFTC", "29 May", "https://www.tftc.io/bitcoin-etf-flows/may-2026"),
], [], []);

add("2026-05-30", [], [], [{ h: "What to watch next", t: "A quiet Saturday. Month-end flow and price data follow on 31 May." }]);

add("2026-05-31", [], [
  it("Regulation", "Saudi Arabia may test a state-backed stablecoin this year",
    "Faisal Al Monai of droppGroup told Al-Monitor he expects at least a sandbox or proof-of-concept stablecoin transaction before the end of 2026. He frames it as part of a wider move to tokenise assets and draw foreign investment. No regulator has announced a launch.",
    "Al-Monitor", "31 May", "https://www.al-monitor.com/originals/2026/04/saudi-arabia-eyes-state-backed-stablecoin-amid-digital-finance-push"),
], []);

let files = 0, items = 0;
for (const d of days) {
  const ymd = d.d, y = ymd.slice(0, 4), m = Number(ymd.slice(5, 7)), dd = Number(ymd.slice(8, 10));
  const label = `${dd} ${M[m - 1]} ${y}`;
  const title = `Crypto digest — ${label}`;
  let body = `<h1>${title}</h1>\n<p>Daily crypto news. Every item names its source.</p>\n`;
  for (const [name, list] of [["World", d.w], ["MENA", d.m]]) {
    body += `<h2>${name}</h2>\n`;
    if (list.length) list.forEach((x, i) => {
      body += `<h3>${i + 1}. <span class="cat">${x.cat}</span> ${x.title}</h3>\n`;
      body += `<p>${x.text} Source: <a href="${x.url}">${x.srcName}, ${x.srcDate}</a>.</p>\n`;
      items++;
    });
    else body += `<p class="note">No new ${name} item today.</p>\n`;
  }
  for (const n of d.notes) body += `<h2 class="plain">${n.h}</h2>\n<p class="note">${n.t}</p>\n`;
  writeFileSync(`raw/crypto/${ymd}.html`, HEAD.replace("TITLE", title) + body + "</body></html>\n");
  files++;
}
console.log(`wrote ${files} files, ${items} items`);
