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
- 🛡️ **Bilingual Validation**: Rejects empty inputs, emoji-only strings, unsupported characters, and messages $> 1000$ characters.
- 🚀 **Dual-Engine Reliability**: Microsoft Edge Neural TTS primary with Google TTS fallback.

---

## 🏛️ Architecture Flow

```
┌──────────────────┐
│ Telegram User    │
└────────┬─────────┘
         │ (Sends English or Persian Text)
         ▼
┌──────────────────┐
│ grammY Bot       │  ← Long Polling (getUpdates)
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
├── documentation/               # Harness Engineering docs & technical guides
│   ├── project_description.md   # Architectural overview & design rationale
│   ├── state.md                 # Dynamic tracker of current state & decisions
│   ├── tasks.md                 # Actionable progress checklist
│   ├── project_technical.md     # Step-by-step Harness Engineering guide
│   ├── ai_cicd_guide.md         # CI/CD, GitHub Actions & AI PR review guide
│   └── summary.md               # Summary of implementation session
├── src/                         # Source code (TypeScript)
│   ├── config.ts                # Environment loading & validation
│   ├── validator.ts             # Bilingual text validation & auto language detection
│   ├── tts.ts                   # Neural TTS engine (Male/Female, English/Persian)
│   ├── bot.ts                   # grammY handlers, commands & voice buttons
│   └── index.ts                 # Thin coordinator entry point (<30 lines)
├── tests/                       # Automated test suites
│   ├── test-pipeline.ts         # Bilingual validation & multi-voice synthesis tests
│   └── test-edge-tts.ts         # Edge TTS audio verification script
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
