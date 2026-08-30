# 🎙️ Text-to-Audio & Audio-to-Text Telegram Bot (Bilingual)

> A lightweight, modern TypeScript Telegram Bot that converts text into ultra-realistic spoken voice notes and transcribes incoming voice messages into text in **English 🇬🇧 & Persian 🇮🇷** using **100% free Neural Speech & Whisper STT** technology.

[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-blue.svg)](https://www.typescriptlang.org/)
[![grammY](https://img.shields.io/badge/grammY-Telegram%20Framework-brightgreen.svg)](https://grammy.dev/)
[![Free Neural TTS & STT](https://img.shields.io/badge/Neural%20TTS%20%26%20STT-100%25%20Free-success.svg)](#)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

---

## 🌟 Features

### 1️⃣ Text ➔ Spoken Voice Audio (TTS)
- 🇮🇷 **Persian (فارسی) & English (🇬🇧)**: Auto-detects language from text.
- 👨 / 👩 **Male & Female Neural Voices**: Natural human-like speech powered by high-definition models:
  - **English Male**: `en-US-GuyNeural` | **English Female**: `en-US-JennyNeural`
  - **Persian Male**: `fa-IR-FaridNeural` | **Persian Female**: `fa-IR-DilaraNeural`
- 🔘 **Interactive Voice Selection**: Switch voices anytime with `/voice` using clickable Telegram buttons.
- 🚀 **Dual-Engine Reliability**: Microsoft Edge Neural TTS primary with Google TTS fallback.

### 2️⃣ Voice Note ➔ Transcribed Text (STT)
- 📝 **Automatic Speech Transcription**: Send or forward any Voice note (`.oga`/`.ogg`) or Audio file (`.mp3`).
- 🌐 **Bilingual STT**: Transcribes English and Persian voice notes into formatted text with language tags.
- ⚡ **100% Free**: Zero API costs, zero subscriptions.

---

## 🏛️ Architecture Flow

```
┌────────────────────────────────────────────────────────┐
│                     Telegram User                      │
└──────────────┬──────────────────────────▲──────────────┘
               │                          │
 (Sends Text)  │                          │ (Receives Transcribed Text)
               ▼                          │
┌──────────────────────────────┐ ┌────────────────────────┐
│ Text-to-Audio Pipeline       │ │ Audio-to-Text Pipeline │
│ 1. [src/validator.ts]        │ │ 1. Download Voice Note │
│ 2. Check Voice (👨/👩)       │ │ 2. [src/stt.ts] Engine │
│ 3. [src/tts.ts] (Edge TTS)   │ │ 3. Format text & lang  │
│ 4. ctx.replyWithVoice()      │ │ 4. ctx.reply() text    │
└──────────────┬───────────────┘ └────────▲───────────────┘
               │                          │
 (Receives     │                          │ (Sends Voice / Audio)
 Voice Note)   ▼                          │
┌────────────────────────────────────────────────────────┐
│                     Telegram User                      │
└────────────────────────────────────────────────────────┘
```

---

## 📁 Project Structure

```
text-to-audio-telegram-bot/
├── .github/
│   ├── workflows/ci.yml                   # CI pipeline (typecheck + build)
│   └── copilot-instructions.md            # Custom rules for Copilot PR review
├── documentation/                         # Harness Engineering documentation
│   ├── technology_and_safety_reference.md # Complete non-code guide for all tech & checks
│   ├── ai_starter_prompt.md               # Reusable AI prompt to bootstrap harness in any repo
│   ├── feature_workflow.md                # PR-based feature development guide
│   ├── copilot_pr_review_guide.md         # Guide for CodeRabbit & Copilot PR reviews
│   ├── project_description.md             # Architecture, tech stack, deployment modes
│   ├── project_technical.md               # Technical principles & harness mapping
│   ├── state.md                           # Live state tracker (deps, decisions, architecture)
│   ├── tasks.md                           # Actionable progress checklist
│   ├── harness.md                         # Full 29-tip Harness Engineering reference
│   └── summary.md                         # Complete build session record
├── src/                                   # Source code (TypeScript)
│   ├── config.ts                          # Environment loading & validation
│   ├── validator.ts                       # Bilingual text validation & language detection
│   ├── tts.ts                             # Neural TTS engine (Male/Female, English/Persian)
│   ├── stt.ts                             # Free Speech-to-Text transcription engine
│   ├── bot.ts                             # grammY handlers, commands & voice buttons
│   └── index.ts                           # Dual-mode entry point (Webhook + Long Polling)
├── tests/                                 # Automated test suites
│   ├── test-pipeline.ts                   # Bilingual validation & multi-voice synthesis tests
│   ├── test-stt.ts                        # Speech-to-text automated test suite
│   └── test-edge-tts.ts                   # Edge TTS audio verification
├── AGENTS.md                              # AI Agent coordinator (<100 lines)
├── Dockerfile                             # Multi-stage Alpine production container
├── render.yaml                            # Render.com deployment blueprint
└── package.json                           # Dependencies & npm scripts
```

---

## 🔧 Technology & Framework Reference

Detailed non-code explanations are in [**`documentation/technology_and_safety_reference.md`**](documentation/technology_and_safety_reference.md):
- **[grammY](https://grammy.dev/)**: TypeScript-first Telegram Bot framework for Webhooks and Long Polling.
- **[Microsoft Edge Neural TTS](https://www.npmjs.com/package/node-edge-tts)**: 100% Free high-definition speech synthesis.
- **[Whisper & Web STT Engine](src/stt.ts)**: 100% Free speech recognition for English and Persian audio notes.
- **[Google Translate TTS](https://www.npmjs.com/package/google-tts-api)**: Fallback speech engine.
- **[Render.com](https://render.com/)**: 24/7 cloud hosting with Webhook auto-wake capability.
- **[Docker](https://www.docker.com/)**: Multi-stage Alpine containerization.
- **[GitHub Actions](https://github.com/features/actions)**: Automated CI typechecking and building.
- **[CodeRabbit AI](https://coderabbit.ai)**: Automated Pull Request safety audits.

---

## 🤖 Telegram Bot Commands

| Command | Description |
| --- | --- |
| `/start` | Bilingual welcome message and voice status |
| `/voice` | Switch voice gender between **👨 Male (مرد)** and **👩 Female (زن)** |
| `/help` | Detailed instructions for Text-to-Audio and Audio-to-Text |
| `[Send Any Text]` | Converts text into natural spoken audio |
| `[Send Any Voice/Audio]` | Transcribes audio into English or Persian text |

---

## 🚀 Getting Started

```bash
git clone https://github.com/SuisSanem000/text-to-audio-telegram-bot.git
cd text-to-audio-telegram-bot
npm install
npm run dev
```

---

## 📄 License
MIT License
