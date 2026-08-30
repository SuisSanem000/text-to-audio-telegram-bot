# 🎙️ Text-to-Audio Telegram Bot (Bilingual: English & Persian)

> A lightweight, modern TypeScript Telegram Bot that automatically converts text messages into ultra-realistic spoken voice notes using **100% free Neural Text-to-Speech** technology with **Male & Female voice options** and **Bilingual support (English 🇬🇧 & Persian 🇮🇷)**.

[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-blue.svg)](https://www.typescriptlang.org/)
[![grammY](https://img.shields.io/badge/grammY-Telegram%20Framework-brightgreen.svg)](https://grammy.dev/)
[![Free Neural TTS](https://img.shields.io/badge/Neural%20TTS-100%25%20Free-success.svg)](#)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

---

## 🌟 Features

- 🇮🇷 **Persian (فارسی) & English (🇬🇧) Support**: Automatically detects language from your text input.
- 👨 / 👩 **Male & Female Neural Voices**: Natural human-like speech powered by high-definition neural models:
  - **English Male**: `en-US-GuyNeural`
  - **English Female**: `en-US-JennyNeural`
  - **Persian Male**: `fa-IR-FaridNeural`
  - **Persian Female**: `fa-IR-DilaraNeural`
- 🔘 **Interactive Voice Selection**: Switch voices anytime with `/voice` using clickable Telegram buttons.
- ⚡ **Instant Voice Conversion**: Turns user messages into playable Telegram voice notes (`.mp3`).
- 💸 **100% Free**: Zero API keys, zero subscription costs.
- 🛡️ **Bilingual Validation**: Rejects empty inputs, emoji-only strings, unsupported characters, and messages > 1000 characters.
- 🚀 **Dual-Engine Reliability**: Microsoft Edge Neural TTS primary with Google TTS fallback.
- ☁️ **24/7 Cloud Hosting**: Deployed on Render.com with Webhook architecture for zero-downtime operation.

---

## 🏛️ Architecture Flow

```
┌──────────────────┐
│ Telegram User    │
└────────┬─────────┘
         │ (Sends English or Persian Text)
         ▼
┌──────────────────┐
│ Telegram Servers │  ← HTTPS Webhook POST (Cloud) / Long Polling (Local)
└────────┬─────────┘
         │
         ▼
┌──────────────────┐
│ grammY Bot       │
│ (src/bot.ts)     │
└────────┬─────────┘
         │
         ├───▶ [src/validator.ts] ──▶ Detects Language (English / Persian)
         │
         ├───▶ [userVoicePreferences] ──▶ Checks User Voice Gender (👨 Male / 👩 Female)
         │
         ├───▶ [ctx.replyWithChatAction("record_voice")] ──▶ Telegram UI Status
         │
         ▼
┌──────────────────┐
│ Neural TTS Engine│  ← Generates realistic speech with Edge Neural Voices
│ (src/tts.ts)     │
└────────┬─────────┘
         │
         ▼
┌──────────────────┐
│ sendVoice        │  ← Direct buffer delivery as Telegram voice message
└────────┬─────────┘
         │
         ▼
┌──────────────────┐
│ User Hears Audio │
└──────────────────┘
```

---

## 📁 Project Structure

```
text-to-audio-telegram-bot/
├── .github/
│   ├── workflows/ci.yml                   # CI pipeline (typecheck + build)
│   └── copilot-instructions.md            # Custom rules for Copilot PR review
├── documentation/                         # Harness Engineering documentation
│   ├── ai_starter_prompt.md               # Reusable AI prompt to bootstrap harness in any repo
│   ├── project_description.md             # Architecture, tech stack, deployment modes
│   ├── project_technical.md               # Technical principles & harness mapping
│   ├── state.md                           # Live state tracker (deps, decisions, architecture)
│   ├── tasks.md                           # Actionable progress checklist
│   ├── feature_workflow.md                # PR-based feature development guide
│   ├── copilot_pr_review_guide.md         # How to enable Copilot PR reviews
│   ├── harness.md                         # Full 29-tip Harness Engineering reference
│   ├── ai_cicd_guide.md                   # CI/CD, GitHub Actions & AI review guide
│   └── summary.md                         # Complete build session record
├── src/                                   # Source code (TypeScript)
│   ├── config.ts                          # Environment loading & validation
│   ├── validator.ts                       # Bilingual text validation & language detection
│   ├── tts.ts                             # Neural TTS engine (Male/Female, English/Persian)
│   ├── bot.ts                             # grammY handlers, commands & voice buttons
│   └── index.ts                           # Dual-mode entry point (Webhook + Long Polling)
├── tests/                                 # Automated test suites
│   ├── test-pipeline.ts                   # Bilingual validation & multi-voice synthesis tests
│   └── test-edge-tts.ts                   # Edge TTS audio verification
├── AGENTS.md                              # AI Agent coordinator (<100 lines)
├── Dockerfile                             # Multi-stage Alpine production container
├── render.yaml                            # Render.com deployment blueprint
├── tsconfig.json                          # TypeScript compiler configuration
├── package.json                           # Dependencies & npm scripts
└── .gitignore                             # Excluded paths (.env, node_modules, dist)
```

---

## 🔧 Technology & Framework Reference

This section explains **what** each technology is, **why** it was chosen, and **where** to learn more. Code-level details are documented in inline comments within the source files themselves (Harness Engineering Tip 3).

### [TypeScript](https://www.typescriptlang.org/) — Language

TypeScript is a strongly-typed superset of JavaScript developed by Microsoft. It compiles to standard JavaScript but adds static type checking at compile time, catching bugs before runtime. This project uses TypeScript 5.7 in strict mode with ES2022 target and ESM (ECMAScript Modules) format.

**Why chosen**: Full type safety across all modules, excellent IDE autocompletion, and native support by the grammY framework. The `npm run typecheck` command acts as the project's primary quality gate.

### [Node.js 20+ LTS](https://nodejs.org/) — Runtime

Node.js is a JavaScript/TypeScript runtime built on Chrome's V8 engine. It allows running JavaScript on the server side. This project targets Node.js 20 LTS (Long Term Support) for stability and native `fetch()` API support.

**Why chosen**: Industry-standard runtime for JavaScript server applications, LTS guarantees long-term security patches, and Node 20+ includes native `fetch()` which the keep-alive ping and webhook systems rely on.

### [grammY](https://grammy.dev/) — Telegram Bot Framework

grammY is a modern, TypeScript-first framework for building Telegram bots. It provides type-safe wrappers around the Telegram Bot API, including message handling, inline keyboards, callback queries, and webhook/polling support.

**Why chosen**: Native TypeScript types (no `@types/` needed), built-in `webhookCallback()` for cloud deployment, clean middleware architecture, and excellent [documentation](https://grammy.dev/guide/). It was chosen over alternatives like `node-telegram-bot-api` (JavaScript-only, less maintained) and `Telegraf` (less TypeScript-native).

- [grammY Documentation](https://grammy.dev/guide/)
- [grammY on npm](https://www.npmjs.com/package/grammy)
- [Telegram Bot API](https://core.telegram.org/bots/api)

### [Microsoft Edge Neural TTS](https://www.npmjs.com/package/node-edge-tts) — Primary Speech Engine

The `node-edge-tts` package provides access to Microsoft's Edge browser neural text-to-speech voices **completely free of charge** — no API key, no Azure subscription, no usage limits. These are the same high-quality voices used in Microsoft Edge's built-in Read Aloud feature.

The engine supports 400+ neural voices across 100+ languages. This project uses 4 voices:

| Voice ID | Language | Gender |
|----------|----------|--------|
| `en-US-GuyNeural` | English | Male |
| `en-US-JennyNeural` | English | Female |
| `fa-IR-FaridNeural` | Persian | Male |
| `fa-IR-DilaraNeural` | Persian | Female |

**Why chosen**: 100% free with no API keys, highest quality among free options, supports Persian natively, and produces natural human-like speech rather than robotic output.

- [node-edge-tts on npm](https://www.npmjs.com/package/node-edge-tts)
- [Microsoft Edge TTS Voices List](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/language-support)

### [Google Translate TTS API](https://www.npmjs.com/package/google-tts-api) — Fallback Speech Engine

The `google-tts-api` package accesses Google Translate's built-in text-to-speech endpoint. It's used as a fallback if Edge TTS fails for any reason, ensuring the bot always returns audio even during Edge service outages.

**Why chosen**: 100% free, no API key required, widely available. Quality is lower than Edge Neural TTS (robotic-sounding), which is why it serves as fallback only.

- [google-tts-api on npm](https://www.npmjs.com/package/google-tts-api)

### [Render.com](https://render.com/) — Cloud Hosting (24/7)

Render is a cloud platform that runs your code on their servers 24/7. The free tier provides a web service with 0.1 CPU and 512 MB RAM — more than enough for a Telegram bot.

This project uses **Webhook mode** on Render: instead of the bot constantly polling Telegram for updates (which keeps the process busy), Telegram sends HTTPS POST requests directly to the Render URL whenever a user sends a message. This is more efficient and wakes up Render's free tier service on-demand.

**Why chosen**: Free tier available, automatic deploys from GitHub, Docker support, and the `RENDER_EXTERNAL_URL` environment variable enables automatic webhook registration.

- [Render Dashboard](https://dashboard.render.com/)
- [Render Free Tier Docs](https://render.com/docs/free)
- [render.yaml Blueprint Spec](https://render.com/docs/blueprint-spec)

### [Docker](https://www.docker.com/) — Containerization

Docker packages the application and all its dependencies into a portable container that runs identically on any machine. This project uses a multi-stage Alpine build:
1. **Builder stage**: Installs all dependencies and compiles TypeScript
2. **Runner stage**: Copies only the compiled JavaScript and production dependencies (smaller image)

**Why chosen**: Guarantees identical behavior between local and cloud environments, enables Render auto-detection, and Alpine Linux base keeps the image size minimal.

- [Docker Documentation](https://docs.docker.com/)
- [Node.js Docker Best Practices](https://github.com/nodejs/docker-node/blob/main/docs/BestPractices.md)

### [GitHub Actions](https://github.com/features/actions) — CI/CD Pipeline

GitHub Actions runs automated workflows on every push and pull request. This project's CI pipeline (`.github/workflows/ci.yml`) runs two checks:
1. `npm run typecheck` — Verifies all TypeScript types are correct
2. `npm run build` — Compiles TypeScript to JavaScript and catches build errors

**Why chosen**: Free unlimited minutes for public repositories, built directly into GitHub (no external service), and integrates with Copilot PR reviews.

- [GitHub Actions Documentation](https://docs.github.com/en/actions)
- [actions/checkout](https://github.com/actions/checkout) — Official repo checkout action
- [actions/setup-node](https://github.com/actions/setup-node) — Official Node.js setup action

### [GitHub Copilot Code Review](https://docs.github.com/en/copilot/using-github-copilot/code-review/using-copilot-code-review) — AI PR Review

Copilot automatically reviews every Pull Request, posting inline comments about bugs, security issues, and style improvements. Custom review rules are defined in `.github/copilot-instructions.md`.

**Why chosen**: Free for public repositories, zero-configuration via repository rulesets, and reviews are customizable with project-specific instructions.

- [Setup Guide](documentation/copilot_pr_review_guide.md)
- [Copilot Code Review Docs](https://docs.github.com/en/copilot/using-github-copilot/code-review/using-copilot-code-review)

### [Harness Engineering](documentation/harness.md) — Development Methodology

Harness Engineering is a structured approach to AI-assisted software development. It involves creating a controlled environment of markdown documentation, rules, and tools around your AI coding agent so that it produces consistent, high-quality output.

This project follows 29 harness engineering principles documented in [`documentation/harness.md`](documentation/harness.md) and implements them through the documentation structure in the `documentation/` folder.

- [Full 29-Tip Reference](documentation/harness.md)
- [AI Starter Prompt Template](documentation/ai_starter_prompt.md)

---

## 🚀 Getting Started

### Prerequisites

- [Node.js 20+ LTS](https://nodejs.org/)
- Telegram account with a bot created via [@BotFather](https://t.me/BotFather)

### 1. Clone & Install Dependencies

```bash
git clone https://github.com/SuisSanem000/text-to-audio-telegram-bot.git
cd text-to-audio-telegram-bot
npm install
```

### 2. Configure Environment Variables

Create a `.env` file in the project root:

```env
TELEGRAM_BOT_TOKEN=your_telegram_bot_token_here
```

### 3. Run the Bot

**Development mode (Hot Reload):**
```bash
npm run dev
```

**Production mode:**
```bash
npm run build
npm run start
```

**Run Automated Tests:**
```bash
npx tsx tests/test-pipeline.ts
```

---

## 🤖 Telegram Bot Commands

| Command | Description |
| --- | --- |
| `/start` | Bilingual welcome message and voice status |
| `/voice` or `/settings` | Switch voice gender between **👨 Male (مرد)** and **👩 Female (زن)** |
| `/help` | Detailed rules and usage instructions in English and Persian |
| `[Any Text]` | Automatically detected (English / Persian) and converted to a voice note |

---

## 📚 Documentation

| File | Purpose |
|------|---------|
| [`documentation/ai_starter_prompt.md`](documentation/ai_starter_prompt.md) | Reusable AI prompt to bootstrap harness engineering in any new project |
| [`documentation/feature_workflow.md`](documentation/feature_workflow.md) | PR-based feature development guide with worked examples |
| [`documentation/copilot_pr_review_guide.md`](documentation/copilot_pr_review_guide.md) | How to enable automatic Copilot PR reviews |
| [`documentation/harness.md`](documentation/harness.md) | Full 29-tip Harness Engineering reference |
| [`documentation/project_description.md`](documentation/project_description.md) | Architecture overview and design rationale |
| [`documentation/project_technical.md`](documentation/project_technical.md) | Technical principles and harness principle mapping |
| [`documentation/state.md`](documentation/state.md) | Live state tracker — dependencies, decisions, architecture |
| [`documentation/tasks.md`](documentation/tasks.md) | Actionable progress checklist |
| [`documentation/ai_cicd_guide.md`](documentation/ai_cicd_guide.md) | GitHub Actions CI/CD and AI review reference |

---

## 🤝 Contributing

1. Read [`documentation/feature_workflow.md`](documentation/feature_workflow.md) for the PR-based development process
2. Create a feature branch: `git checkout -b feat/your-feature`
3. Follow the checklist in the workflow guide
4. Push and open a PR — Copilot will review automatically

---

## 📄 License

This project is licensed under the MIT License.
