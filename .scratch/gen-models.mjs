import { mkdirSync, writeFileSync } from "node:fs";

const HEAD =
  '<!doctype html>\n<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>TITLE</title><style>body{font:16px/1.55 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;max-width:760px;margin:24px auto;padding:0 16px;color:#1b1f24;background:#fff}a{color:#0b62d6}h1{font-size:26px;line-height:1.2;margin:.2em 0 .6em}h2{font-size:20px;margin:1.4em 0 .4em}p{margin:.5em 0}@media(prefers-color-scheme:dark){body{background:#111417;color:#dde3e8}a{color:#7ab3ff}}</style></head><body>\n';
const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const days = [];
const day = (d, sections, notes = []) => days.push({ d, sections, notes });

day("2026-05-01", [], [
  { h: "Notes", t: "No model release or offer on 1 May was worth an item. The month's first launches came at the start of the following week." },
]);
day("2026-05-02", [], [
  { h: "Notes", t: "A quiet Saturday. No lab shipped a model or changed a price on 2 May." },
]);
day("2026-05-03", [], [
  { h: "Notes", t: "A quiet Sunday. The next release was xAI's Grok 4.3 on the API, two days later." },
]);

day("2026-05-04", [{
  name: "New models and updates",
  items: [{
    cat: "New model",
    title: "Cartesia ships a faster speech model, Sonic 3.5",
    text: "Cartesia put Sonic 3.5 into its line of text-to-speech models. The release is a voice model, not a chat model, and it is sold per audio token through the Cartesia API. It was one of the few model launches in the first week of May.",
    srcName: "BenchLM", srcDate: "4 May",
    url: "https://benchlm.ai/models/cartesia-sonic-3-5",
  }],
}]);

day("2026-05-05", [{
  name: "New models and updates",
  items: [
    {
      cat: "New model",
      title: "Grok 4.3 goes live with a 1M-token window",
      text: "xAI put Grok 4.3 on its API at $1.25 per million input tokens and $2.50 per million output. The model takes a 1M-token context and xAI says it leads two Artificial Analysis boards for tool calling and instruction following. It also ranks first on Vals AI tests for case law and corporate finance.",
      srcName: "SpaceXAI on X", srcDate: "5 May",
      url: "https://x.com/SpaceXSI/status/2051703217697010103",
    },
    {
      cat: "New model",
      title: "GPT-5.5 Instant reaches Microsoft Foundry as GPT-chat-latest",
      text: "The chat model, built on GPT-5.4 and GPT-5.3-chat, is now sold in Foundry with better factual accuracy and tool calling. Pricing is $5 per million input tokens, $0.50 for cached input and $30 for output. It is a chat model, so it does not replace the coding models in Codex.",
      srcName: "Microsoft", srcDate: "5 May",
      url: "https://techcommunity.microsoft.com/blog/azure-ai-foundry-blog/introducing-openais-newest-chat-model-in-microsoft-foundry/4516848",
    },
  ],
}]);

day("2026-05-06", [{
  name: "New models and updates",
  items: [{
    cat: "New model",
    title: "SubQ claims a 12M-token window at a fraction of the cost",
    text: "Subquadratic launched SubQ 1M-Preview on a sparse attention design where compute grows with context length, not the square of it. The company reports a 12M-token research result and says a run costs about a fifth of frontier models. It opened early access through an API and a coding agent called SubQ Code.",
    srcName: "eWeek", srcDate: "6 May",
    url: "https://www.eweek.com/news/subquadratic-subq-12m-token-llm-neuron",
  }],
}]);

day("2026-05-07", [{
  name: "New models and updates",
  items: [
    {
      cat: "New model",
      title: "OpenAI adds three voice models to the API",
      text: "GPT-Realtime-2 is the first voice model with GPT-5-class reasoning, so it can take harder requests and keep context across a long call. GPT-Realtime-Translate converts 70+ input languages into 13 output languages, and GPT-Realtime-Whisper streams speech to text. Prices are $32 per million audio input tokens and $64 for output, or $0.034 and $0.017 per minute for the other two.",
      srcName: "OpenAI", srcDate: "7 May",
      url: "https://openai.com/index/advancing-voice-intelligence-with-new-models-in-the-api",
    },
  ],
}]);

day("2026-05-08", [{
  name: "Credits, trials, student and startup programs",
  items: [{
    cat: "Free tier",
    title: "Kiro doubles its paid sign-up bonus to $20",
    text: "New paid subscribers now get $20 of credit, equal to 1,000 credits, when they first upgrade. The previous bonus was 500 credits. Kiro kept its free tier as it was, with Claude Sonnet 4.5, the Auto agent and open-weight models such as Qwen3 Coder Next and DeepSeek v3.2.",
    srcName: "Kiro", srcDate: "8 May",
    url: "https://kiro.dev/blog/new-paid-tier-bonus",
  }],
}]);

day("2026-05-09", [{
  name: "New models and updates",
  items: [{
    cat: "New model",
    title: "Baidu cuts ERNIE 5.1 to a third of the old size",
    text: "ERNIE 5.1 keeps the ERNIE 5.0 training base but uses about one third of the total parameters and half the active parameters. Baidu says pre-training cost fell to about 6% of comparable models. It scored 1,223 on the Arena Search board on 9 May, fourth overall and first among Chinese models.",
    srcName: "Baidu", srcDate: "9 May",
    url: "https://ernie.baidu.com/blog/posts/ernie-5.1-0508-release",
  }],
}, {
  name: "Discounts and price comparisons",
  items: [{
    cat: "Price cut",
    title: "Nous Portal gives $20 off to its first 200 new users",
    text: "The code came with the launch of Nous Portal, a subscription that puts more than 300 models from several labs behind one key. The Portal also bundles web search, scraping, image generation, a browser and code execution. The offer covers the first 200 new accounts only.",
    srcName: "Nous Research on X", srcDate: "9 May",
    url: "https://x.com/NousResearch/status/2053205916640592325",
  }],
}]);

day("2026-05-10", [], [
  { h: "Notes", t: "A quiet Sunday. No model launch or price change on 10 May was worth an item." },
]);

day("2026-05-11", [{
  name: "Open and uncensored models, third-party gateways",
  items: [{
    cat: "Releases",
    title: "Alibaba Cloud starts serving DeepSeek V4-Pro",
    text: "Model Studio added deepseek-v4-pro for international text generation and reasoning. Alibaba lists 1.6 trillion parameters with 49 billion active and a context of up to one million tokens. The listing makes the open-weight model available without a DeepSeek account.",
    srcName: "Alibaba Cloud", srcDate: "11 May",
    url: "https://docs.modelstudio.console.alibabacloud.com/en/model-studio/newly-released-models",
  }],
}]);

day("2026-05-12", [], [
  { h: "Notes", t: "No launch on 12 May was worth an item. The next model news came from Thinking Machines Lab on 14 May." },
]);

day("2026-05-13", [{
  name: "Credits, trials, student and startup programs",
  items: [{
    cat: "Price rise",
    title: "DigitalOcean startup credits stop covering most AI products",
    text: "From 13 May the startup credit programme excludes Dedicated and Serverless Inference, third-party AI models, Paperspace machines and GPU Droplets. It also puts a monthly cap of $10,000 on the credit. Teams that host inference on DigitalOcean must now pay for it outside the programme.",
    srcName: "AgentDeals", srcDate: "13 May",
    url: "https://agentdeals.dev/reports/2026-05",
  }],
}]);

day("2026-05-14", [{
  name: "New models and updates",
  items: [{
    cat: "New model",
    title: "Thinking Machines Lab ships a model for live conversation",
    text: "Interaction Models is a 276B-parameter mixture-of-experts model with 12B active parameters, trained from scratch for speech, video and text at the same time. It answers in about 0.40 seconds and scores 77.8 on FD-bench v1.5. The demo reacts when a person walks into the camera frame.",
    srcName: "Thinking Machines Lab", srcDate: "14 May",
    url: "https://thinkingmachines.ai/blog/interaction-models",
  }, {
    cat: "New model",
    title: "Krea 2 is Krea's first image model trained from scratch",
    text: "Krea built its own foundation image model over six to seven months with nearly half the company on it. It takes up to four reference images for style control and generates in about 15 seconds. The focus is on varied aesthetics and moodboard workflows rather than raw resolution.",
    srcName: "Krea", srcDate: "14 May",
    url: "https://krea.ai/krea-2",
  }],
}]);

day("2026-05-15", [], [
  { h: "Notes", t: "No model release or offer on 15 May was worth an item. Cursor's Composer 2.5 followed three days later." },
]);

day("2026-05-16", [], [
  { h: "Notes", t: "A quiet Saturday. No lab published a model or a price change on 16 May." },
]);
day("2026-05-17", [], [
  { h: "Notes", t: "A quiet Sunday. Google's I/O model news came two days later." },
]);

day("2026-05-18", [{
  name: "New models and updates",
  items: [{
    cat: "New model",
    title: "Composer 2.5 puts Opus-class coding at a fifth of the price",
    text: "Cursor trained Composer 2.5 on top of Moonshot's open Kimi K2.5, with permission, and reports 79.8% on SWE-Bench Multilingual. Standard pricing is $0.50 per million input tokens and $2.50 for output; the fast tier costs $3 and $15. On SWE-Bench Pro it scores 49%, up from 12% for Composer 2.",
    srcName: "Cursor", srcDate: "18 May",
    url: "https://cursor.com/blog/composer-2-5",
  }],
}]);

day("2026-05-19", [{
  name: "New models and updates",
  items: [{
    cat: "New model",
    title: "Gemini 3.5 Flash becomes the default agent model",
    text: "Google opened I/O with 3.5 Flash, priced at $1.50 per million input tokens and $9 for output with a 1M-token context. It scores 76.2% on Terminal-Bench 2.1, 55.1% on SWE-Bench Pro and 83.6% on MCP Atlas, all above Gemini 3.1 Pro. It is free in the Gemini app, AI Studio and Antigravity within a compute limit, and 3.5 Pro is due in June.",
    srcName: "Google", srcDate: "19 May",
    url: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-3-5/",
  }],
}, {
  name: "Credits, trials, student and startup programs",
  items: [{
    cat: "Price cut",
    title: "Google adds a $100 AI Ultra plan and cuts the top tier",
    text: "The new $100 plan gives five times the tokens of the $20 Pro plan, and the old $250 Ultra plan drops to $200 for twenty times Pro. Google also merged the separate Flash and Pro quotas into one limit that draws down at API prices. AI credits leave the base plans, and Ultra users get $100 in bonus credits until 25 May.",
    srcName: "Google Antigravity", srcDate: "19 May",
    url: "https://antigravity.google/blog/changes-to-antigravity-plans",
  }],
}]);

day("2026-05-20", [{
  name: "New models and updates",
  items: [
    {
      cat: "New model",
      title: "Qwen 3.7-Max is built for long autonomous runs",
      text: "Alibaba announced Qwen 3.7-Max at its cloud summit with a 1M-token context and a focus on stability over hours of work. In one demo the model optimised a GPU kernel for 35 hours and made more than 1,100 tool calls. It costs $2.50 per million input tokens and $7.50 for output.",
      srcName: "Qwen", srcDate: "20 May",
      url: "https://qwen.ai/blog?id=qwen3.7",
    },
    {
      cat: "New model",
      title: "Cohere opens Command A+ at 218B parameters",
      text: "Command A+ is Cohere's first mixture-of-experts model, with 218B total and 25B active parameters under Apache 2.0. It takes text and images and runs on two H100s or one Blackwell GPU at 4-bit. Weights are on Hugging Face in 16, 8 and 4-bit forms.",
      srcName: "Cohere", srcDate: "20 May",
      url: "https://cohere.com/blog/command-a-plus",
    },
  ],
}, {
  name: "Discounts and price comparisons",
  items: [{
    cat: "Price cut",
    title: "OpenRouter halves the price of Qwen 3.7-Max at launch",
    text: "The gateway listed Qwen 3.7-Max at $1.25 per million input tokens and $3.75 for output, half the list price from Alibaba. The discount is a launch promotion, not a permanent rate. It makes the long-context model cheaper per token than several smaller rivals for a short time.",
    srcName: "OpenRouter", srcDate: "20 May",
    url: "https://openrouter.ai/qwen/qwen3.7-max",
  }],
}]);

day("2026-05-21", [{
  name: "New models and updates",
  items: [{
    cat: "New model",
    title: "Gemini Omni edits video by conversation",
    text: "Google DeepMind's Omni is a video editor that takes text, images and video and keeps a scene consistent across many edits. It works like Nano Banana but for moving pictures, and each change builds on the last. It is live in the Gemini app, Google Flow and YouTube, with API access to come.",
    srcName: "Google DeepMind", srcDate: "21 May",
    url: "https://deepmind.google/models/gemini-omni",
  }],
}, {
  name: "Credits, trials, student and startup programs",
  items: [{
    cat: "Free tier",
    title: "Google opens an agent contest with $500 of credits",
    text: "The Google for Startups AI Agents Challenge is open to founders and developers worldwide. Each entrant gets $500 in cloud credits and access to the Agent Platform, and the prize pool is $90,000. Winners are judged on working agents, not pitches.",
    srcName: "Google Cloud", srcDate: "21 May",
    url: "https://cloud.google.com/blog/topics/startups/startup-news-from-io-and-what-it-means-to-founders",
  }],
}]);

day("2026-05-22", [{
  name: "New models and updates",
  items: [{
    cat: "Releases",
    title: "Mistral makes Medium 3.5 the default in Vibe",
    text: "Mistral Medium 3.5 is a 128B dense model with a 256k context that merges instruction following, reasoning and coding, and it ships as open weights under a modified MIT licence. It is now the default model in the Vibe coding tool, with cloud agents that run tasks in the background. API pricing is $1.50 per million input tokens and $7.50 for output.",
    srcName: "Mistral", srcDate: "22 May",
    url: "https://mistral.ai/news/vibe-remote-agents-mistral-medium-3-5",
  }],
}, {
  name: "Discounts and price comparisons",
  items: [{
    cat: "Price cut",
    title: "DeepSeek makes the 75% V4-Pro discount permanent",
    text: "V4-Pro now costs $0.435 per million input tokens and $0.87 for output, the promotional rate made standard. The model has a 1M-token context and open weights under MIT. DeepSeek also serves V4-Flash at a lower rate for cheaper work.",
    srcName: "DeepSeek", srcDate: "22 May",
    url: "https://api-docs.deepseek.com/quick_start/pricing",
  }],
}]);

day("2026-05-23", [{
  name: "Ending soon",
  items: [{
    cat: "Ending soon",
    title: "Google's $100 Antigravity credit ends on 25 May",
    text: "Ultra subscribers can claim $100 in bonus AI credits for Antigravity, used only when a plan quota runs out. The offer closes on 25 May 2026. Google says the credits are an overage tool, because AI credits left the base plans.",
    srcName: "Google Antigravity", srcDate: "19 May",
    url: "https://antigravity.google/blog/changes-to-antigravity-plans",
  }],
}, {
  name: "Open and uncensored models, third-party gateways",
  items: [{
    cat: "New model",
    title: "Google posts a 12B Gemma 4 assistant build",
    text: "The gemma-4-12B-it-assistant card appeared on Hugging Face with no launch blog. It is an instruction-tuned member of the Gemma 4 family, which Google shipped earlier in 2026. The weights are free to download and run locally.",
    srcName: "Hugging Face", srcDate: "23 May",
    url: "https://huggingface.co/google/gemma-4-12B-it-assistant",
  }],
}]);

day("2026-05-24", [], [
  { h: "Notes", t: "A quiet Sunday. OpenBMB's 1B model came the next day and Anthropic's Opus 4.8 at the end of the week." },
]);

day("2026-05-25", [{
  name: "Open and uncensored models, third-party gateways",
  items: [{
    cat: "New model",
    title: "MiniCPM5-1B puts a usable model on a phone",
    text: "OpenBMB's 1B model scores 17.9 on the Artificial Analysis Intelligence Index, 7.4 points above others in its size class. It uses about 31 times fewer output tokens than Qwen3.5 2B on the same tests. The weights are free under Apache 2.0 and the model runs on a handset.",
    srcName: "Hugging Face", srcDate: "25 May",
    url: "https://huggingface.co/openbmb/MiniCPM5-1B",
  }],
}]);

day("2026-05-26", [{
  name: "New models and updates",
  items: [
    {
      cat: "New model",
      title: "HyperNova 60B sells at four cents per million tokens",
      text: "Multiverse Computing released HyperNova 60B 2605 under Apache 2.0 with a 131K context. API access costs $0.04 per million input tokens and $0.14 for output, among the lowest rates for a model of its size. The weights can also be self-hosted.",
      srcName: "Opper AI", srcDate: "26 May",
      url: "https://opper.ai/multiverse-computing/hypernova-60b",
    },
    {
      cat: "New model",
      title: "Eleven Music v2 reaches the API",
      text: "ElevenLabs' second music model became available through the Opper gateway on 26 May. It generates full songs from a text prompt and is sold per track rather than per token. It follows the company's voice and dubbing lines.",
      srcName: "Opper AI", srcDate: "26 May",
      url: "https://opper.ai/elevenlabs/music-v2",
    },
  ],
}]);

day("2026-05-27", [], [
  { h: "Notes", t: "No launch on 27 May was worth an item. Anthropic's Opus 4.8 landed the next day." },
]);

day("2026-05-28", [{
  name: "New models and updates",
  items: [
    {
      cat: "New model",
      title: "Opus 4.8 keeps the price and adds an honesty push",
      text: "Claude Opus 4.8 keeps the $5 and $25 per million token rates of 4.7 and adds a 1M-token context with 128K output. It scores 69.2% on SWE-bench Pro, up from 64.3%, and 57.9% on Humanity's Last Exam with tools. Anthropic says it misses hidden bugs in its own code four times less often.",
      srcName: "Anthropic", srcDate: "28 May",
      url: "https://www.anthropic.com/news/claude-opus-4-8",
    },
    {
      cat: "New model",
      title: "JetBrains opens Mellum2 for code completion",
      text: "Mellum2 12B-A2.5B comes in thinking and instruct builds under an open licence. JetBrains trained it for coding inside its tools, where a small local model cuts latency and keeps code on the machine. The weights are on Hugging Face.",
      srcName: "BenchLM", srcDate: "28 May",
      url: "https://benchlm.ai/models/mellum2-12b-a2-5b-thinking",
    },
    {
      cat: "New model",
      title: "Liquid AI's LFM2.5 runs an 8B model on one billion active parameters",
      text: "LFM2.5-8B-A1B uses a mixture-of-experts design with 8B total and 1B active parameters and a 32K context. It targets laptops and small servers where memory is tight. Liquid AI published the weights for free.",
      srcName: "BenchLM", srcDate: "28 May",
      url: "https://benchlm.ai/models/lfm2-5-8b-a1b",
    },
  ],
}]);

day("2026-05-29", [{
  name: "New models and updates",
  items: [
    {
      cat: "New model",
      title: "StepFun opens Step 3.7 Flash at 20 cents per million tokens",
      text: "The 201B model ships under Apache 2.0 with a 262K context and a reasoning mode. It costs $0.20 per million input tokens and $1.15 for output, well below the closed frontier. StepFun published a model card and a hosted endpoint at launch.",
      srcName: "StepFun", srcDate: "29 May",
      url: "https://static.stepfun.com/blog/step-3.7-flash/",
    },
  ],
}, {
  name: "Discounts and price comparisons",
  items: [{
    cat: "Price rise",
    title: "Gemini 3.5 Flash costs three times the model it replaces",
    text: "The new Flash is cheaper than 3.1 Pro but three times the price of Gemini 3 Flash, which it succeeds. Google says heavy token users can still save money because the model needs fewer calls. The change fits a wider move to higher prices per token across labs in May.",
    srcName: "The Batch", srcDate: "29 May",
    url: "https://www.deeplearning.ai/the-batch/gemini-3-5-flash-pairs-smarts-with-speed",
  }],
}]);

day("2026-05-30", [{
  name: "New models and updates",
  items: [{
    cat: "New model",
    title: "Grok Build 0.1 opens on the xAI API for $1 per million tokens",
    text: "xAI put the model behind its terminal agent into public beta on the API at $1 per million input tokens and $2 per million output. It has a 256K context and is tuned for agentic coding loops. It is the same model that drives Grok Build.",
    srcName: "xAI on X", srcDate: "30 May",
    url: "https://x.com/xai/status/2060392249402552457",
  }],
}]);

day("2026-05-31", [{
  name: "Open and uncensored models, third-party gateways",
  items: [{
    cat: "New model",
    title: "NVIDIA opens Cosmos 3 for physical AI",
    text: "Cosmos 3 is an open world model that handles vision, video and robot actions in one system, with a 16B Nano build and a 64B Super build. NVIDIA released weights under OpenMDW 1.1 on Hugging Face, plus code, datasets and benchmarks. A smaller Edge model is due later for live inference.",
    srcName: "NVIDIA", srcDate: "31 May",
    url: "https://nvidianews.nvidia.com/news/nvidia-launches-cosmos-3-the-open-frontier-foundation-model-for-physical-ai",
  }],
}]);

const pad = (n) => String(n).padStart(2, "0");
let files = 0, items = 0;
for (const d of days) {
  const ymd = d.d;
  const y = ymd.slice(0, 4), m = Number(ymd.slice(5, 7)), dd = Number(ymd.slice(8, 10));
  const label = `${dd} ${MONTHS[m - 1]} ${y}`;
  const title = `AI models and offers digest — ${label}`;
  let body = `<h1>${title}</h1>\n<p>New AI models, prices and offers. Every item names its source.</p>\n`;
  for (const sec of d.sections) {
    body += `<h2>${sec.name}</h2>\n`;
    sec.items.forEach((it, i) => {
      body += `<h3>${i + 1}. <span class="cat">${it.cat}</span> ${it.title}</h3>\n`;
      body += `<p>${it.text} Source: <a href="${it.url}">${it.srcName}, ${it.srcDate}</a>.</p>\n`;
      items++;
    });
  }
  for (const n of d.notes) body += `<h2 class="plain">${n.h}</h2>\n<p class="note">${n.t}</p>\n`;
  writeFileSync(`raw/models/${ymd}.html`, HEAD.replace("TITLE", title) + body + "</body></html>\n");
  files++;
}
console.log(`wrote ${files} files, ${items} items`);
