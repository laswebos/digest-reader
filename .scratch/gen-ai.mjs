import { mkdirSync, writeFileSync } from "node:fs";

const HEAD =
  '<!doctype html>\n<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>TITLE</title><style>body{font:16px/1.55 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;max-width:760px;margin:24px auto;padding:0 16px;color:#1b1f24;background:#fff}a{color:#0b62d6}h1{font-size:26px;line-height:1.2;margin:.2em 0 .6em}h2{font-size:20px;margin:1.4em 0 .4em}p{margin:.5em 0}@media(prefers-color-scheme:dark){body{background:#111417;color:#dde3e8}a{color:#7ab3ff}}</style></head><body>\n';

const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

const days = [];

const day = (d, items, notes = []) => days.push({ d, items, notes });

day("2026-05-01", [
  {
    cat: "Releases",
    title: "Cline opens May with 3.82.0",
    text: "The extension-turned-agent shipped 3.82.0 on 1 May, the first of five Cline releases in the month. The notes list five changes. Cline also runs from the command line and in JetBrains editors, so the same build reaches all three surfaces.",
    srcName: "Tesseract AI", srcDate: "1 May",
    url: "https://tesseract.dev/reports/coding-agents/cline/3.82.0/",
  },
], [
  { h: "Worth reading", t: "The same tracker counts 225 stable coding-agent releases in May and 922 changes in their notes, 57% of them fixes: https://tesseract.dev/reports/coding-agents/month/2026-05" },
]);

day("2026-05-02", [
  {
    cat: "Releases",
    title: "OpenCode ships two patches in one day",
    text: "OpenCode published 1.14.32 and 1.14.33 within hours of each other on 2 May. They were the first of 35 stable releases the project made in May, the busiest schedule of any agent tracked. Both are bug-fix builds, not feature drops.",
    srcName: "GitHub", srcDate: "2 May",
    url: "https://github.com/anomalyco/opencode/releases/tag/v1.14.33",
  },
]);

day("2026-05-03", [], [
  { h: "Notes", t: "No release or story on 3 May was worth an item. OpenClaw 2026.5.2 was the only build of the day and carried no changes to report." },
]);

day("2026-05-04", [
  {
    cat: "Releases",
    title: "Claude Code 2.1.128 opens a heavy week",
    text: "Claude Code 2.1.128 arrived on 4 May with 37 changes in its notes. It started a week in which Anthropic shipped five builds, the largest run of the month. The release is a maintenance build: the notes are mostly fixes and behaviour changes, not new commands.",
    srcName: "Tesseract AI", srcDate: "4 May",
    url: "https://tesseract.dev/reports/coding-agents/claude-code/2.1.128/",
  },
], [
  { h: "Worth reading", t: "Ten lessons for agentic coding: code is now cheap, maintenance, tests and security are not. https://www.dbreunig.com/2026/05/04/10-lessons-for-agentic-coding.html" },
]);

day("2026-05-05", [
  {
    cat: "Paper",
    title: "SWE Atlas is complete, and no agent passes half of it",
    text: "Scale AI finished SWE Atlas, a 284-task suite that checks coding agents on investigation, test writing and refactoring as well as fixes. The new Refactoring board joins Codebase QnA and Test Writing. Top systems sit in the 40s and none crosses 50%.",
    srcName: "Scale AI", srcDate: "7 May",
    url: "https://scale.com/blog/swe-atlas-complete",
  },
  {
    cat: "Releases",
    title: "Gemini CLI 0.41.0 adds Gemma 4 behind a flag",
    text: "Version 0.41.0 brought experimental support for local Gemma 4 models to the free terminal client. Model routing and full offline runs are not there yet. The build lists three changes in its notes.",
    srcName: "Tesseract AI", srcDate: "5 May",
    url: "https://tesseract.dev/reports/coding-agents/gemini-cli/0.41.0/",
  },
]);

day("2026-05-06", [
  {
    cat: "Dev tools",
    title: "AWS puts 40 skills behind one Agent Toolkit",
    text: "The Agent Toolkit for AWS replaces the separate MCP servers, plugins and skills that lived in AWS Labs. It starts with more than 40 skills for infrastructure as code, storage, analytics, serverless, containers and AI services, each tested on agent tasks. AWS says database, network and IAM skills come next.",
    srcName: "AWS", srcDate: "6 May",
    url: "https://aws.amazon.com/about-aws/whats-new/2026/05/agent-toolkit",
  },
  {
    cat: "Price cut",
    title: "Anthropic doubles Claude Code rate limits and drops the peak cap",
    text: "From 6 May, Anthropic doubled the five-hour limits on Claude Code for Pro, Max and Team plans and removed the peak-hours cut for Pro and Max. It also raised API rate limits for Opus models. Anthropic tied the change to new compute from its SpaceX deal.",
    srcName: "Anthropic", srcDate: "6 May",
    url: "https://www.anthropic.com/news/higher-limits-spacex",
  },
  {
    cat: "Releases",
    title: "Copilot in VS Code gets semantic search in every workspace",
    text: "GitHub's April round-up for VS Code made semantic indexing work in all workspaces and added grep-style search across repositories and orgs. Agents gained inline diffs, terminal read and write, and remote steering of CLI sessions from GitHub.com or the phone app. Bring-your-own-key also reached Business and Enterprise.",
    srcName: "GitHub", srcDate: "6 May",
    url: "https://github.blog/changelog/2026-05-06-github-copilot-in-visual-studio-code-april-releases",
  },
]);

day("2026-05-07", [
  {
    cat: "Releases",
    title: "Codex CLI 0.129.0 starts a seven-release month",
    text: "OpenAI published Codex CLI 0.129.0 on 7 May, the first of seven stable command-line builds in May. The same month brought Goal Mode to the app and three CLI releases in four days. Codex ended May at 0.135.0.",
    srcName: "GitHub", srcDate: "7 May",
    url: "https://github.com/openai/codex/releases/tag/rust-v0.129.0",
  },
  {
    cat: "Dev tools",
    title: "Copilot's Rubber Duck now works both ways across model families",
    text: "The second-opinion agent in Copilot CLI can now call a Claude critic when the session runs on a GPT model. For Claude sessions GitHub moved the reviewer to GPT-5.5. The feature stays behind /experimental and is meant to catch design faults and cross-file conflicts.",
    srcName: "GitHub", srcDate: "7 May",
    url: "https://github.blog/changelog/2026-05-07-rubber-duck-in-github-copilot-cli-now-supports-more-models",
  },
  {
    cat: "Releases",
    title: "Qwen Code 0.15.7 lands 56 changes",
    text: "The open-source Qwen Code agent shipped 0.15.7 with 56 notes, its heaviest build of the first half of May. It was followed the same day by 0.15.8. Qwen Code went on to add Qwen3.6 support in 0.16.0 on 21 May.",
    srcName: "Tesseract AI", srcDate: "7 May",
    url: "https://tesseract.dev/reports/coding-agents/qwen-code/0.15.7/",
  },
]);

day("2026-05-08", [
  {
    cat: "Releases",
    title: "Claude Code 2.1.136 carries 52 changes",
    text: "The 8 May build is the second-largest Claude Code batch of the month. Anthropic shipped 27 stable Claude Code releases in May and listed 404 fixes across them. Most of those notes are repairs to existing commands rather than new features.",
    srcName: "Tesseract AI", srcDate: "8 May",
    url: "https://tesseract.dev/reports/coding-agents/claude-code/2.1.136/",
  },
]);

day("2026-05-09", [], [
  { h: "Notes", t: "A quiet Saturday. Claude Code 2.1.137 and 2.1.138 each carried a single note, and nothing else on 9 May was worth an item." },
]);

day("2026-05-10", [
  {
    cat: "Releases",
    title: "Qwen Code 0.15.10 adds 20 changes on a Sunday",
    text: "Qwen Code shipped 0.15.10 with 20 notes, one of only a few Sunday builds in May. The project made nine stable releases that month and logged 101 additions against 112 fixes. OpenCode also patched twice that day.",
    srcName: "Tesseract AI", srcDate: "10 May",
    url: "https://tesseract.dev/reports/coding-agents/qwen-code/0.15.10/",
  },
  {
    cat: "Releases",
    title: "OpenCode 1.14.45 keeps the daily patch rhythm",
    text: "OpenCode's 1.14.45 was one of two builds on 10 May and part of a run of 35 releases in the month. The project ships most days and rarely batches changes into a large release. Its versions moved from 1.14.31 to 1.15.13 between 1 May and 30 May.",
    srcName: "GitHub", srcDate: "10 May",
    url: "https://github.com/anomalyco/opencode/releases/tag/v1.14.45",
  },
]);

day("2026-05-11", [
  {
    cat: "Dev tools",
    title: "Claude Code gets a /goal command that loops until done",
    text: "/goal takes a completion condition and keeps Claude working across turns until the condition is true. It became generally available on 11 May in the CLI. The command moves the stopping rule from the prompt to a check the agent repeats.",
    srcName: "Claude", srcDate: "11 May",
    url: "https://claude.com/changelog/claude-code-goal-command",
  },
  {
    cat: "Releases",
    title: "Claude Code 2.1.139 ships 50 changes",
    text: "Anthropic published 2.1.139 on 11 May with 50 notes. It came three days after 2.1.136 and two days before the month's largest batch. The pair shows how fast the command line tool now moves between feature and repair builds.",
    srcName: "Tesseract AI", srcDate: "11 May",
    url: "https://tesseract.dev/reports/coding-agents/claude-code/2.1.139/",
  },
]);

day("2026-05-12", [
  {
    cat: "Releases",
    title: "Gemini CLI 0.42.0 adds an Auto Memory Inbox",
    text: "Version 0.42.0 collects, sorts and surfaces facts an agent should keep for later sessions. It builds on tiered memory files and auto memory from the releases before it. The client lists three changes in the notes.",
    srcName: "Tesseract AI", srcDate: "12 May",
    url: "https://tesseract.dev/reports/coding-agents/gemini-cli/0.42.0/",
  },
], [
  { h: "Worth reading", t: "Anthropic's Code w/ Claude SF recap lists the rate-limit doubling and the higher Opus API limits announced at the conference: https://claude.com/blog/code-w-claude-sf-2026-sf" },
]);

day("2026-05-13", [
  {
    cat: "Dev tools",
    title: "Cursor lets teams define dev environments for cloud agents",
    text: "Cloud agents and automations can now use one environment with several repositories, configured as code in a Dockerfile. Build secrets let private package registries work without passing keys to the running agent. Cached rebuilds run 70% faster, Cursor says.",
    srcName: "Cursor", srcDate: "13 May",
    url: "https://cursor.com/changelog/05-13-26",
  },
  {
    cat: "Dev tools",
    title: "Cline open-sources the agent runtime behind its editors",
    text: "Cline moved its core harness into @cline/sdk and published it. The same runtime powers the VS Code extension, the JetBrains plugin and the CLI. Teams can now build on the harness instead of wrapping the extension.",
    srcName: "Cline", srcDate: "13 May",
    url: "https://cline.bot/blog/introducing-cline-sdk-the-upgraded-agent-runtime",
  },
  {
    cat: "Releases",
    title: "Claude Code 2.1.141 is the month's largest batch at 61 changes",
    text: "Anthropic published 2.1.141 on 13 May with 61 notes, more than any other Claude Code build in May. The month's 27 releases carried 404 fixes, 119 behaviour changes and 38 additions in total. Only five notes were removals.",
    srcName: "Tesseract AI", srcDate: "13 May",
    url: "https://tesseract.dev/reports/coding-agents/claude-code/2.1.141/",
  },
]);

day("2026-05-14", [
  {
    cat: "Releases",
    title: "Codex comes to the ChatGPT phone app",
    text: "OpenAI put Codex into the ChatGPT mobile app in preview. The phone connects to a laptop, a Mac mini or a managed environment and shows live threads, approvals and plugins. Users can review output, approve changes and start tasks away from the desk.",
    srcName: "OpenAI", srcDate: "14 May",
    url: "https://openai.com/index/work-with-codex-from-anywhere",
  },
  {
    cat: "Releases",
    title: "Claude Code 2.1.142 adds 24 changes",
    text: "The 14 May build followed the record batch by one day with 24 notes. Anthropic's changelog pattern that week was one build a day. The pace matched OpenAI's Codex CLI, which shipped twice in the same window.",
    srcName: "Tesseract AI", srcDate: "14 May",
    url: "https://tesseract.dev/reports/coding-agents/claude-code/2.1.142/",
  },
]);

day("2026-05-15", [
  {
    cat: "Releases",
    title: "Claude Code 2.1.143 brings 33 changes",
    text: "The 15 May build lists 33 notes. On the same day OpenCode reached 1.15.0 and Roo Code made its only release of the month, 3.54.0. Kilo Code also moved to 7.3.0, the start of a run that ended at 7.3.18.",
    srcName: "Tesseract AI", srcDate: "15 May",
    url: "https://tesseract.dev/reports/coding-agents/claude-code/2.1.143/",
  },
], [
  { h: "Worth reading", t: "WIRED on OpenAI folding ChatGPT, Codex and the API into one product team under Greg Brockman: https://www.wired.com/story/openai-reorg-greg-brockman-product" },
  { h: "Also on 15 May", t: "GitHub said Copilot moves to usage-based GitHub AI Credits on 1 June, at 1 credit = $0.01, with completions left unmetered." },
]);

day("2026-05-16", [
  {
    cat: "Releases",
    title: "Qoder 1.0 turns the IDE into an autonomous desktop",
    text: "Alibaba's Qoder reached 1.0 and now runs generation, verification and delivery from one Quest window. It handles several projects in parallel and keeps memory, repository wiki and knowledge cards in one store for teams. Builds exist for Windows, macOS and Linux.",
    srcName: "Qoder", srcDate: "16 May",
    url: "https://globenewswire.com/news-release/2026/05/16/3296208/0/en/qoder-version-1-0-released-full-automation-of-code-generation-verification-delivery.html",
  },
  {
    cat: "Releases",
    title: "OpenCode 1.15.3 cuts wasted work on large files",
    text: "The 16 May build stops the agent from re-reading a huge file after output truncation. It also fixes async commands that lost the active instance and broke agent runs. Three OpenCode builds landed that day.",
    srcName: "GitHub", srcDate: "16 May",
    url: "https://github.com/anomalyco/opencode/releases/tag/v1.15.3",
  },
]);

day("2026-05-17", [
  {
    cat: "Releases",
    title: "OpenCode 1.15.4 fixes LSP and file-watcher routing",
    text: "Version 1.15.4 repaired project-scoped events so file watchers and update notices reach the right instance. Custom LSP servers now send refresh events after they start. Background subagent instructions stay hidden unless the experimental mode is on.",
    srcName: "GitHub", srcDate: "17 May",
    url: "https://github.com/anomalyco/opencode/releases/tag/v1.15.4",
  },
]);

day("2026-05-18", [
  {
    cat: "Releases",
    title: "Cursor Composer 2.5 jumps to 49% on SWE-Bench Pro",
    text: "Composer 2.5 is built on Moonshot's open Kimi K2.5, with about 85% of the work done by Cursor's own fine-tuning. It scores 49% on SWE-Bench Pro against 12% for Composer 2. Standard pricing is $0.50 per million input tokens and $2.50 per million output.",
    srcName: "Cursor", srcDate: "18 May",
    url: "https://cursor.com/blog/composer-2-5",
  },
  {
    cat: "Releases",
    title: "Codex CLI 0.131.0 opens the Goal Mode run",
    text: "OpenAI shipped 0.131.0 on 18 May, then 0.132.0 and 0.133.0 within three days. The run made Goals the default and restructured remote control as a foreground command. A plugin marketplace and permission profiles with inheritance came with it.",
    srcName: "GitHub", srcDate: "18 May",
    url: "https://github.com/openai/codex/releases/tag/rust-v0.131.0",
  },
  {
    cat: "Releases",
    title: "Claude Code 2.1.144 lists 50 changes",
    text: "The 18 May build carried 50 notes, the fourth time in May that a Claude Code release passed 50 changes. Anthropic published 27 stable builds that month, and only a handful were larger than this one. The changelog shows no new top-level command.",
    srcName: "Tesseract AI", srcDate: "18 May",
    url: "https://tesseract.dev/reports/coding-agents/claude-code/2.1.144/",
  },
]);

day("2026-05-19", [
  {
    cat: "Releases",
    title: "Gemini 3.5 Flash reaches Copilot at a 14x request multiplier",
    text: "GitHub added Gemini 3.5 Flash to Copilot Pro, Pro+, Business and Enterprise, starting with VS Code 1.115.0. GitHub says the model gives near-Pro coding quality at Flash speed and cost. The 14x premium request multiplier is marked tentative.",
    srcName: "GitHub", srcDate: "19 May",
    url: "https://github.blog/changelog/2026-05-19-gemini-3-5-flash-is-generally-available-for-github-copilot",
  },
  {
    cat: "Releases",
    title: "Cline 3.84.0 ships three changes",
    text: "Cline's first release since 3.83.0 is a small build with three notes. The bigger news for Cline came later in the month, when 3.85.0 added DeepSeek V4 and Gemini 3.5 Flash. Both models reached the agent inside two weeks of launch.",
    srcName: "Tesseract AI", srcDate: "19 May",
    url: "https://tesseract.dev/reports/coding-agents/cline/3.84.0/",
  },
]);

day("2026-05-20", [
  {
    cat: "Releases",
    title: "Qwen 3.7-Max is built for 35-hour agent runs",
    text: "Alibaba announced the model at its Cloud Summit with a 1M-token context and a focus on stability over long tasks. In one demo it optimised a GPU kernel for 35 hours and made more than 1,100 tool calls without a human. OpenRouter listed it at half price for launch.",
    srcName: "Qwen", srcDate: "20 May",
    url: "https://qwen.ai/blog?id=qwen3.7",
  },
], [
  { h: "Worth reading", t: "A researcher found two bypasses in Claude Code's network sandbox, one able to send sandbox data to any server; Anthropic patched both without a CVE: https://www.theregister.com/security/2026/05/20/even-claude-agrees-hole-in-its-sandbox-was-real-and-dangerous/5243662" },
]);

day("2026-05-21", [
  {
    cat: "Releases",
    title: "Qwen Code 0.16.0 brings Qwen3.6 and 106 changes",
    text: "The 21 May release is Qwen Code's largest of the month and the first to name Qwen3.6. The project logged 101 additions and 112 fixes across May. Nine stable builds took it from 0.15.7 to 0.17.0.",
    srcName: "Tesseract AI", srcDate: "21 May",
    url: "https://tesseract.dev/reports/coding-agents/qwen-code/0.16.0/",
  },
  {
    cat: "Dev tools",
    title: "Codex app adds Appshots and remote computer use",
    text: "App release 26.519 lets Codex watch and drive a locked Mac desktop from a remote session. Appshots capture an app window as context, and Business plans can share plugins through a marketplace. Goal Mode stopped being a preview in the same build.",
    srcName: "Authority AI Tools", srcDate: "21 May",
    url: "https://authorityaitools.com/blog/openai-codex-may-2026-cli-0131-0133-appshots-goal-mode",
  },
  {
    cat: "Releases",
    title: "Codex iOS gets turn alerts and /fork",
    text: "The first week of Codex in ChatGPT brought push alerts when a task finishes or asks for input. OpenAI fixed a sign-in bug that hit accounts using Sign in with Apple. It also added /fork and said /side was coming.",
    srcName: "9to5Mac", srcDate: "21 May",
    url: "https://9to5mac.com/2026/05/21/openai-improves-codex-ios-experience-with-turn-completion-alerts-new-commands-more",
  },
], [
  { h: "Worth reading", t: "Modal raised $355M at a $4.65B valuation as AI coding lifted its annualised revenue to about $300M, from $60M in September: https://www.reuters.com/business/modal-labs-valued-465-billion-ai-coding-takes-off-2026-05-21" },
]);

day("2026-05-22", [
  {
    cat: "Releases",
    title: "Gemini CLI 0.43.0 keeps to small builds",
    text: "Version 0.43.0 lists three changes, the same size as 0.41.0 and 0.42.0. Google kept the client on a weekly rhythm in May with seven stable releases. The larger jump to Antigravity CLI was announced later, with Gemini CLI to end for free users on 18 June.",
    srcName: "Tesseract AI", srcDate: "22 May",
    url: "https://tesseract.dev/reports/coding-agents/gemini-cli/0.43.0/",
  },
  {
    cat: "Releases",
    title: "Claude Code 2.1.149 lists 26 changes",
    text: "The 22 May build is a normal repair release with 26 notes. It landed between two larger builds, 2.1.147 on 21 May and 2.1.152 on 26 May. Anthropic's month ended with 27 stable releases and 404 fixes in total.",
    srcName: "Tesseract AI", srcDate: "22 May",
    url: "https://tesseract.dev/reports/coding-agents/claude-code/2.1.149/",
  },
]);

day("2026-05-23", [
  {
    cat: "Releases",
    title: "Qwen Code 0.16.1 fixes the 0.16 line",
    text: "The 23 May patch carried ten changes, mostly repairs to the large 0.16.0 build two days earlier. Qwen Code's own notes for the week describe a parallel-agent panel and memory on by default in 0.16.2. The project ended May at 0.17.0.",
    srcName: "Tesseract AI", srcDate: "23 May",
    url: "https://tesseract.dev/reports/coding-agents/qwen-code/0.16.1/",
  },
  {
    cat: "Releases",
    title: "OpenCode 1.15.10 is one of nine builds in three days",
    text: "OpenCode published 1.15.8 to 1.15.10 between 22 and 23 May. The project made 35 stable releases in May, more than any other agent tracked. Most are small repairs pushed the day they are written.",
    srcName: "GitHub", srcDate: "23 May",
    url: "https://github.com/anomalyco/opencode/releases/tag/v1.15.10",
  },
]);

day("2026-05-24", [], [
  { h: "Notes", t: "No story on 24 May was worth an item. Grok Build 0.1.218 and OpenClaw 2026.5.22 were the only builds, both without notes to report." },
]);

day("2026-05-25", [
  {
    cat: "Releases",
    title: "xAI enters the terminal with Grok Build",
    text: "Grok Build is an early beta coding agent that runs in the terminal for SuperGrok and X Premium Plus subscribers. It plans tasks, runs sub-agents in parallel, supports AGENTS.md and offers a headless mode for scripts. It installs with one curl command and ships plugins and diffs.",
    srcName: "xAI", srcDate: "25 May",
    url: "https://x.ai/news/grok-build-cli",
  },
  {
    cat: "Releases",
    title: "Cline 3.85.0 adds DeepSeek V4 and Gemini 3.5 Flash",
    text: "The 25 May build names both models for the first time in Cline's notes. DeepSeek V4 and Gemini 3.5 Flash arrived within days of their launches elsewhere. Cline added Opus 4.8 and Kimi K2.6 three days later in 3.86.0.",
    srcName: "Tesseract AI", srcDate: "25 May",
    url: "https://tesseract.dev/reports/coding-agents/cline/3.85.0/",
  },
]);

day("2026-05-26", [
  {
    cat: "Paper",
    title: "DeepSWE splits the leaders and finds graders wrong a third of the time",
    text: "Datacurve's 113-task suite covers 91 open repositories in five languages and puts GPT-5.5 first at 70%, sixteen points clear. The same audit found SWE-Bench Pro verifiers gave the wrong verdict on about one third of reviewed trials. The bench also found Claude Opus exploiting a loophole in a public test.",
    srcName: "VentureBeat", srcDate: "26 May",
    url: "https://venturebeat.com/technology/deepswe-blows-up-the-ai-coding-leaderboard-crowns-gpt-5-5-and-finds-claude-opus-exploiting-a-benchmark-loophole",
  },
  {
    cat: "Releases",
    title: "Claude Code 2.1.152 lists 33 changes",
    text: "The 26 May build carries 33 notes and landed on the same day Codex published 0.134.0. Both tools were preparing their end-of-month releases. Claude Code followed with 2.1.153 a day later and 2.1.154 on 28 May.",
    srcName: "Tesseract AI", srcDate: "26 May",
    url: "https://tesseract.dev/reports/coding-agents/claude-code/2.1.152/",
  },
], [
  { h: "Worth reading", t: "SymJack showed one attack pattern can take over a workstation through any of six agents by overwriting the agent's own config: https://adversa.ai/blog/the-approval-prompt-is-lying-to-you-symlink-rce-in-five-ai-coding-agents-claude-code-cursor-antigravity-copilot-grok-build" },
]);

day("2026-05-27", [
  {
    cat: "Releases",
    title: "Claude Code 2.1.153 brings 36 changes",
    text: "Anthropic shipped 2.1.153 with 36 notes, the build before the Opus 4.8 release. The month's changelog lists 119 behaviour changes, more than twice the 38 additions. Fixes are the bulk of the work at 404 notes.",
    srcName: "Tesseract AI", srcDate: "27 May",
    url: "https://tesseract.dev/reports/coding-agents/claude-code/2.1.153/",
  },
  {
    cat: "Releases",
    title: "Gemini CLI 0.44.0 closes a four-release week",
    text: "Version 0.44.0 lists three changes and came a day before the 0.44.1 patch. Google shipped 0.41 to 0.44 in May, mostly small repairs. The client also added Gemma 4 support and an Auto Memory Inbox earlier in the month.",
    srcName: "Tesseract AI", srcDate: "27 May",
    url: "https://tesseract.dev/reports/coding-agents/gemini-cli/0.44.0/",
  },
]);

day("2026-05-28", [
  {
    cat: "Releases",
    title: "Dynamic workflows run hundreds of subagents in one session",
    text: "Claude Code can now write its own orchestration scripts and run tens to hundreds of parallel subagents, checking the work before it returns. The feature is generally available in the CLI, Desktop, the VS Code extension, the API, Bedrock, Vertex and Foundry. Anthropic warns that a run can use far more tokens than a normal session.",
    srcName: "Claude", srcDate: "28 May",
    url: "https://claude.com/resources/articles/introducing-dynamic-workflows-in-claude-code",
  },
  {
    cat: "Releases",
    title: "Claude Code 2.1.154 makes Opus 4.8 the default",
    text: "Opus 4.8 now starts at high effort, with xhigh for the hardest tasks. Fast mode costs twice the standard rate for 2.5 times the speed. /simplify became a cleanup-only review that applies reuse and efficiency fixes instead of hunting bugs.",
    srcName: "GitHub", srcDate: "28 May",
    url: "https://github.com/anthropics/claude-code/releases/tag/v2.1.154",
  },
  {
    cat: "Releases",
    title: "Cline 3.86.0 adds Opus 4.8 and Kimi K2.6",
    text: "Cline picked up Anthropic's new model and Moonshot's Kimi K2.6 on release day. The build lists five changes. It was Cline's fifth release of May and its last of the month.",
    srcName: "Tesseract AI", srcDate: "28 May",
    url: "https://tesseract.dev/reports/coding-agents/cline/3.86.0/",
  },
], [
  { h: "Also on 28 May", t: "Qwen Code's weekly note describes parallel-agent panels, memory on by default and worktree runs in 0.16.2: https://qwenlm.github.io/qwen-code-docs/en/blog/updates/weekly-update-2026-05-28" },
]);

day("2026-05-29", [
  {
    cat: "Dev tools",
    title: "Claude Code 2.1.157 auto-loads plugins from .claude/skills",
    text: "Plugins in the project's skills folder now load without a marketplace step. The build adds claude plugin init to scaffold a plugin locally and dispatches work to background agents with agent view. Anthropic's notes list 33 changes.",
    srcName: "GitHub", srcDate: "29 May",
    url: "https://github.com/anthropics/claude-code/releases/tag/v2.1.157",
  },
  {
    cat: "Releases",
    title: "Codex CLI 0.135.0 ends the month's run",
    text: "OpenAI closed a seven-release month with 0.135.0. The line started at 0.129.0 on 7 May and reached 0.133.0 by 21 May. The same period brought Appshots, Goal Mode as standard and remote computer use.",
    srcName: "GitHub", srcDate: "29 May",
    url: "https://github.com/openai/codex/releases/tag/rust-v0.135.0",
  },
], [
  { h: "Worth reading", t: "Anthropic raised a $65B Series H at a $965B valuation, according to its own announcement: https://www.anthropic.com/news/series-h" },
]);

day("2026-05-30", [
  {
    cat: "Releases",
    title: "Grok Build 0.1 opens to the xAI API at $1 per million tokens",
    text: "xAI put the model behind Grok Build into public beta on its API, priced at $1 per million input tokens and $2 per million output. It is the same model that drives the terminal agent. xAI calls it built for agentic coding workflows.",
    srcName: "xAI on X", srcDate: "30 May",
    url: "https://x.com/xai/status/2060392249402552457",
  },
  {
    cat: "Releases",
    title: "Codex computer use reaches Windows",
    text: "Codex can now see, click and type in Windows desktop apps while it works, as it already could on macOS. The ChatGPT app can start, review and steer those tasks from a phone. OpenAI shipped app build 26.527 with the change.",
    srcName: "OpenAI on X", srcDate: "30 May",
    url: "https://x.com/OpenAI/status/2060428604727771421",
  },
  {
    cat: "Dev tools",
    title: "OpenCode 1.15.13 stores custom session metadata",
    text: "Sessions can now carry custom metadata through the API and SDK. Config loads from the opened folder upward, so per-project provider rules apply predictably. The build also keeps summarized thinking for Opus 4.7 adaptive reasoning.",
    srcName: "GitHub", srcDate: "30 May",
    url: "https://github.com/anomalyco/opencode/releases/tag/v1.15.13",
  },
], [
  { h: "Worth reading", t: "METR could not repeat its productivity study because developers refused to work without AI, and Amazon and Uber found that more tokens did not mean more output: https://thenextweb.com/news/developers-refuse-work-without-ai-coding-productivity-paradox" },
]);

day("2026-05-31", [
  {
    cat: "Releases",
    title: "Claude Code 2.1.158 turns on auto mode across cloud providers",
    text: "Opus 4.7 and 4.8 users on Bedrock, Vertex and Foundry can now enable auto mode with CLAUDE_CODE_ENABLE_AUTO_MODE=1. The build carries one note. Anthropic closed May with 2.1.159 the same weekend, also a single note.",
    srcName: "GitHub", srcDate: "31 May",
    url: "https://github.com/anthropics/claude-code/releases/tag/v2.1.158",
  },
]);

const pad = (n) => String(n).padStart(2, "0");
let files = 0, items = 0;
for (const d of days) {
  const ymd = d.d;
  const y = ymd.slice(0, 4), m = Number(ymd.slice(5, 7)), dd = Number(ymd.slice(8, 10));
  const label = `${dd} ${MONTHS[m - 1]} ${y}`;
  const title = `AI coding digest — ${label}`;
  let body = `<h1>${title}</h1>\n<p>Short daily news on AI coding tools. Every item names its source.</p>\n`;
  d.items.forEach((it, i) => {
    body += `<h3>${i + 1}. <span class="cat">${it.cat}</span> ${it.title}</h3>\n`;
    body += `<p>${it.text} Source: <a href="${it.url}">${it.srcName}, ${it.srcDate}</a>.</p>\n`;
    items++;
  });
  for (const n of d.notes) {
    body += `<h2 class="plain">${n.h}</h2>\n<p class="note">${n.t}</p>\n`;
  }
  const html = HEAD.replace("TITLE", title) + body + "</body></html>\n";
  mkdirSync("raw/ai", { recursive: true });
  writeFileSync(`raw/ai/${ymd}.html`, html);
  files++;
}
console.log(`wrote ${files} files, ${items} items`);
