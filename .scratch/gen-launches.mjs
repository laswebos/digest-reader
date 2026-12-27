import { writeFileSync } from "node:fs";
const HEAD =
  '<!doctype html>\n<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>TITLE</title><style>body{font:16px/1.55 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;max-width:760px;margin:24px auto;padding:0 16px;color:#1b1f24;background:#fff}a{color:#0b62d6}h1{font-size:26px;line-height:1.2;margin:.2em 0 .6em}h2{font-size:20px;margin:1.4em 0 .4em}p{margin:.5em 0}@media(prefers-color-scheme:dark){body{background:#111417;color:#dde3e8}a{color:#7ab3ff}}</style></head><body>\n';
const M = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const days = {};
const it = (cat, title, text, launch, maker, srcName, srcDate, url) => ({ cat, title, text, launch, maker, srcName, srcDate, url });

days["2026-05-02"] = [
  it("AI", "Schole turns the work you already do into a lesson",
    "The tool reads what a person is doing at work and builds short, task-based lessons around it. It aims at teams that want training inside the working day. It was the top launch of 2 May with 305 points.",
    "producthunt.com/products/schole-2", "schole.ai", "Product Hunt", "2 May", "https://www.producthunt.com/leaderboard/daily/2026/5/2"),
  it("AI", "Manus sells a cloud computer for agents",
    "Cloud Computer gives an agent a machine of its own, away from the user's laptop. The agent runs software and bots there while the person does something else. It placed second on the day.",
    "producthunt.com/products/manus", "manus.im", "Product Hunt", "2 May", "https://www.producthunt.com/leaderboard/daily/2026/5/2"),
  it("Consumer", "Feather edits photos with models that stay on the Mac",
    "The editor fills, selects and stacks photos on the machine, with no upload. It needs an Apple silicon Mac and costs once, not monthly. It reached 239 points.",
    "producthunt.com/products/feather", "producthunt.com/products/feather", "Product Hunt", "2 May", "https://www.producthunt.com/leaderboard/daily/2026/5/2"),
  it("B2B", "Ara builds a business from a text thread",
    "The product lets a founder set up and run a small business by sending messages. It was seventh on the day with 120 points.",
    "producthunt.com/products/dereference-the-100x-ide", "producthunt.com/products/dereference-the-100x-ide", "Product Hunt", "2 May", "https://www.producthunt.com/leaderboard/daily/2026/5/2"),
];

days["2026-05-09"] = [
  it("Open source", "Ghost spins up game servers on your own cloud account",
    "The open-source panel starts Minecraft, Valheim, Rust, Palworld, Enshrouded or Terraria on a Hetzner Cloud account in seconds. The user keeps the server and the bill. It led the day with 340 points.",
    "producthunt.com/products/ghost-8", "github.com/haydenbleasel/ghost", "Product Hunt", "9 May", "https://www.producthunt.com/leaderboard/daily/2026/5/9"),
  it("AI", "MolmoAct 2 is an open model that reasons in 3D before it moves",
    "The Allen Institute released an action reasoning model that plans in three dimensions and handles two-handed tasks without fine-tuning for each one. It runs up to 37 times faster than the first MolmoAct. The code and a bimanual dataset come with it.",
    "allenai.org/blog/molmoact2", "allenai.org", "Product Hunt", "9 May", "https://www.producthunt.com/leaderboard/daily/2026/5/9"),
  it("B2B", "A twelve-minute test grades how well a company uses AI",
    "The AI Fluency Index asks a team questions and returns an explainable grade with steps to improve. It is built from benchmarks at Ramp, Fin, Shopify, Zapier and Jobber. It reached 230 points on the day.",
    "producthunt.com/products/how-ai-pilled-are-you", "ai-pilled.com", "Product Hunt", "9 May", "https://www.producthunt.com/leaderboard/daily/2026/5/9"),
  it("B2B", "Prism sorts candidates by fit, not by who is free",
    "The recruiting tool ranks people on the role rather than on how soon they can start. It placed third on 9 May.",
    "producthunt.com/products/prism", "producthunt.com/products/prism", "Product Hunt", "9 May", "https://www.producthunt.com/leaderboard/daily/2026/5/9"),
];

days["2026-05-16"] = [
  it("AI", "Loova Agents runs an AI video studio for ads and product shots",
    "The workspace makes video, product images and ad campaigns with several models and agents in one place. It targets marketers and small brands. It topped 16 May with 387 points.",
    "producthunt.com/products/loova-agents", "loova.ai", "Product Hunt", "16 May", "https://www.producthunt.com/leaderboard/daily/2026/5/16"),
  it("Dev tools", "Agentmemory gives coding agents a memory that fits the context",
    "The open-source tool stores what an agent learned and returns only what matters, which it says cuts tokens per session by up to 95% against pasting a CLAUDE.md. It keeps every memory searchable. It reached 307 points.",
    "producthunt.com/products/agent-memory-dev", "producthunt.com/products/agent-memory-dev", "Product Hunt", "16 May", "https://www.producthunt.com/leaderboard/daily/2026/5/16"),
  it("B2B", "mysoft.ai opens a marketplace that takes any AI tool",
    "Builders list agents, workflows, custom GPTs, prompt packs, software and consulting, and the site handles payment and trust. It launched on Product Hunt on 16 May with eight sellers and 18 listings. The first hundred sellers pay 5% commission for life.",
    "mysoft.ai", "mysoft.ai", "LinkedIn", "16 May", "https://linkedin.com/pulse/builder-who-saw-gap-decided-fill-ai-startup-imapact-vmgtc"),
];

days["2026-05-23"] = [
  it("AI", "Memdex turns past AI chats into local memory",
    "The app keeps what you discussed with assistants and makes it reusable, stored on the machine. It led 23 May with 269 points.",
    "producthunt.com/products/memdex", "producthunt.com/products/memdex", "Product Hunt", "23 May", "https://www.producthunt.com/leaderboard/daily/2026/5/23"),
  it("Dev tools", "Google puts Antigravity agents in the terminal",
    "The command line version runs coding agents from a shell instead of an editor window. It placed second on the day with 244 points.",
    "producthunt.com/products/google-antigravity", "antigravity.google", "Product Hunt", "23 May", "https://www.producthunt.com/leaderboard/daily/2026/5/23"),
  it("Consumer", "note.md keeps research writing in plain markdown files",
    "The workspace is local first and stores notes as markdown, so nothing is locked in a service. It reached 239 points.",
    "producthunt.com/products/note-md", "producthunt.com/products/note-md", "Product Hunt", "23 May", "https://www.producthunt.com/leaderboard/daily/2026/5/23"),
  it("Consumer", "RetroMac dresses a modern Mac as an old one",
    "The menu bar app changes how the machine looks and feels, as a joke more than a tool. It took 204 points.",
    "producthunt.com/products/retromac", "producthunt.com/products/retromac", "Product Hunt", "23 May", "https://www.producthunt.com/leaderboard/daily/2026/5/23"),
  it("Consumer", "Bulkmark turns an X bookmark pile into notes",
    "The tool pulls saved posts and sorts them into something you can read again. It reached 150 points.",
    "producthunt.com/products/bulkmark-2", "producthunt.com/products/bulkmark-2", "Product Hunt", "23 May", "https://www.producthunt.com/leaderboard/daily/2026/5/23"),
];

days["2026-05-30"] = [
  it("Consumer", "Wandesk puts a whole desktop in a browser tab",
    "The product offers docs, sheets, slides, 3D, CAD and boards, plus storage, SQLite and a Python sandbox, with an assistant across all of it. It syncs between devices and led 30 May with 392 points.",
    "producthunt.com/products/wandesk-ai", "wandesk.ai", "Product Hunt", "30 May", "https://www.producthunt.com/leaderboard/daily/2026/5/30"),
  it("B2B", "Wingbits AI watches the sky and tells you when something changes",
    "Users describe what to watch, such as military aircraft in a region or a GPS jamming spike, and get an alert when it happens. It runs on its own network of more than 5,600 antennas in 120 countries. It placed second with 254 points.",
    "producthunt.com/products/wingbits", "wingbits.com", "Product Hunt", "30 May", "https://www.producthunt.com/leaderboard/daily/2026/5/30"),
  it("B2B", "Ava 2.0 closes the loop on an AI sales rep",
    "Artisan rebuilt its autonomous sales development agent so it can carry a lead from first contact to a booked meeting. It was among the top launches of 30 May with 369 points.",
    "producthunt.com/products/artisan-3", "artisan.co", "ProductList", "30 May", "https://productlist.info/daily/2026-05-30"),
  it("Dev tools", "Openstatus checks MCP servers the way a client would",
    "The health checker talks to a server as a real AI client, not with a simple ping, so it finds broken tools and slow answers. It reached 198 points.",
    "producthunt.com/products/openstatus", "openstatus.dev", "Product Hunt", "30 May", "https://www.producthunt.com/leaderboard/daily/2026/5/30"),
];

let files = 0, items = 0;
for (const [ymd, list] of Object.entries(days)) {
  const y = ymd.slice(0, 4), m = Number(ymd.slice(5, 7)), dd = Number(ymd.slice(8, 10));
  const label = `${dd} ${M[m - 1]} ${y}`;
  const title = `Startups and product launches digest — ${label}`;
  let body = `<h1>${title}</h1>\n<p>New startups and product launches from the week. Every line names the source. AI tools are marked AI.</p>\n`;
  list.forEach((x, i) => {
    body += `<h3>${i + 1}. <span class="cat">${x.cat}</span> ${x.title}</h3>\n`;
    body += `<p>${x.text} Launch: <a href="https://${x.launch}">${x.launch}</a>. Maker: <a href="https://${x.maker}">${x.maker}</a>. Source: <a href="${x.url}">${x.srcName}, ${x.srcDate}</a>.</p>\n`;
    items++;
  });
  writeFileSync(`raw/launches/${ymd}.html`, HEAD.replace("TITLE", title) + body + "</body></html>\n");
  files++;
}
console.log(`wrote ${files} files, ${items} items`);
