# 🎙️ Text-to-Audio Telegram Bot

> A lightweight, modern TypeScript Telegram Bot that automatically converts text messages into natural spoken voice notes using **100% free Text-to-Speech** technology.

[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-blue.svg)](https://www.typescriptlang.org/)
[![grammY](https://img.shields.io/badge/grammY-Telegram%20Framework-brightgreen.svg)](https://grammy.dev/)
[![Free API](https://img.shields.io/badge/Cost-100%25%20Free-success.svg)](#)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

---

## 🌟 Features

- ⚡ **Instant Voice Conversion**: Turns user messages into playable Telegram voice notes (`.mp3`/`.ogg`).
- 💸 **100% Free**: Zero API keys, zero paid subscription services, zero hidden costs.
- 🛡️ **Robust Validation**: Rejects empty inputs, emoji-only strings, non-supported characters, and messages exceeding 1000 characters.
- 🔄 **Smart Audio Chunking**: Automatically splits long messages into seamless audio buffers.
- 🚀 **Zero-Config Long Polling**: Direct connection to Telegram Bot API servers without webhooks or reverse proxies.
- 🏗️ **Harness Engineering Built**: Modular architecture adhering to strict engineering guardrails.

---

## 🏛️ Architecture Flow

```
┌──────────────────┐
│ Telegram User    │
└────────┬─────────┘
         │ (Sends Text)
         ▼
┌──────────────────┐
│ grammY Bot       │  ← Long Polling (getUpdates)
│ (src/bot.ts)     │
└────────┬─────────┘
         │
         ├───▶ [src/validator.ts] ──▶ Rejects invalid/empty/emoji-only text
         │
         ├───▶ [ctx.replyWithChatAction("record_voice")] ──▶ Telegram UI Status
         │
         ▼
┌──────────────────┐
│ Free TTS Engine  │  ← Converts text into in-memory audio buffers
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
├── documentation/               # Harness Engineering docs & technical guides
│   ├── project_description.md   # Architectural overview & design rationale
│   ├── state.md                 # Dynamic tracker of current state & decisions
│   ├── tasks.md                 # Actionable progress checklist
│   ├── project_technical.md     # Step-by-step Harness Engineering guide
│   ├── ai_cicd_guide.md         # CI/CD, GitHub Actions & AI PR review guide
│   └── summary.md               # Summary of implementation session
├── src/                         # Source code (TypeScript)
│   ├── config.ts                # Environment loading & validation
│   ├── validator.ts             # Text validation rules
│   ├── tts.ts                   # Free TTS audio synthesis engine
│   ├── bot.ts                   # grammY handlers & voice routing
│   └── index.ts                 # Thin coordinator entry point (<30 lines)
├── tests/                       # Automated test suites
│   └── test-pipeline.ts         # Validation & TTS synthesis verification
├── AGENTS.md                    # AI Agent coordinator (<100 lines)
├── tsconfig.json                # TypeScript compiler configuration
├── package.json                 # Project dependencies & npm scripts
└── .gitignore                   # Excluded paths (.env, node_modules, dist)
```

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

**Build & Run Production:**
```bash
npm run build
npm run start
```

**Run Type Checks & Automated Tests:**
```bash
npm run typecheck
npx tsx tests/test-pipeline.ts
```

---

## 🤖 Telegram Bot Commands

| Command | Description |
| --- | --- |
| `/start` | Welcome message and introduction |
| `/help` | Detailed rules and usage instructions |
| `[Any English Text]` | Automatically converts to a voice note |

---

## 🗺️ Roadmap & Next Steps

- [ ] 🎙️ **Male Voice Option**: Allow users to switch between Natural Male and Female voices.
- [ ] 🇮🇷 **Persian (Farsi) Support**: Automatic language detection and high-quality Persian speech synthesis.
- [ ] ⚙️ **User Preference Menu**: Interactive Telegram inline keyboard for voice and speed selection.
