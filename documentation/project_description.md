# Text-to-Audio Telegram Bot — Project Description (Telegram Serverless)

## Overview

A lightweight, zero-cost Telegram bot that receives English text messages and converts them into spoken audio/voice messages. 

**Execution Environment**: The bot runs **directly on Telegram's official Serverless infrastructure** ([core.telegram.org/bots/serverless](https://core.telegram.org/bots/serverless)). 
- ❌ **No PC or local process needed** to stay on
- ❌ **No third-party cloud providers** (AWS, Render, Railway, etc.)
- ✅ **100% hosted & executed by Telegram** inside isolated V8 sandboxes adjacent to the Telegram Bot API servers.

## Architecture Flow

```
User sends text in Telegram
        │
        ▼
┌────────────────────────────────────────┐
│   Telegram Serverless Infrastructure    │  ← Telegram receives update natively
└──────────────────┬─────────────────────┘
                   │
                   ▼
┌────────────────────────────────────────┐
│       `handlers/message.js`            │  ← Serverless event handler
│       (Default Export Function)        │
└──────────────────┬─────────────────────┘
                   │
                   ▼
┌────────────────────────────────────────┐
│       `lib/validator.js`               │  ← Rejects non-English, emoji-only,
│       (Input Validation)               │    empty or >1000 char strings
└──────────────────┬─────────────────────┘
                   │
                   ▼
┌────────────────────────────────────────┐
│       `lib/tts.js`                     │  ← Generates TTS voice audio URL
│       (Free Web TTS Engine)            │    (Google Translate TTS / free audio stream)
└──────────────────┬─────────────────────┘
                   │
                   ▼
┌────────────────────────────────────────┐
│       `api.sendVoice`                  │  ← Native Telegram Serverless SDK
│       (Telegram Bot API)               │    Sends voice message directly to chat
└────────────────────────────────────────┘
```

## Technology Stack

| Layer                | Technology                         | Why                                                               |
| -------------------- | ---------------------------------- | ----------------------------------------------------------------- |
| **Hosting Platform** | Telegram Serverless                | **Official Telegram hosting**; 0 servers, 0 cost, 24/7 uptime    |
| **Runtime**          | Telegram V8 Isolate (`sdk`)        | Ultra-fast execution right next to Telegram Bot API                |
| **Deployment CLI**   | `@tgcloud/cli` (`npx tgcloud`)     | Official CLI for atomic push, diff, testing, and migrations       |
| **Language**         | JavaScript / TypeScript (ESM)      | Native ES Modules supported by Telegram Serverless                |
| **TTS Engine**       | Free Web TTS stream / URL generator| **100% Free**, zero API keys, direct Telegram audio delivery     |
| **Bot API Interface**| `sdk` (`import { api } from 'sdk'`)| Built-in Serverless SDK for Telegram Bot API methods              |

> **100% Free**: No subscription, no credit cards, no servers to maintain.

## Project Structure (Telegram Serverless Pattern)

```
text-to-audio-telegram-bot/
├── documentation/               # Harness & project docs
│   ├── project_description.md
│   ├── state.md
│   ├── tasks.md
│   ├── project_technical.md
│   ├── ai_cicd_guide.md
│   └── harness.md
├── handlers/                    # Update handlers (entry points)
│   └── message.js               # Message handler for text & commands
├── lib/                         # Shared reusable modules
│   ├── tts.js                   # TTS audio URL generator
│   └── validator.js             # English text validator
├── AGENTS.md                    # AI agent instructions (read by tgcloud & IDE)
├── package.json                 # Project manifest & tgcloud scripts
└── .gitignore                   # Excludes .tgcloud/ and node_modules/
```

## Environment & Authentication

| Variable / Token | Where it comes from | Description |
| --- | --- | --- |
| **CLI Access Token** | `@BotFather` → Bot → Serverless → CLI Access | Used by `npx tgcloud login` to authenticate deployment |
| **Bot API Token** | Handled automatically by Telegram Serverless | The built-in `sdk` automatically authorizes Bot API calls |

## Key Design Decisions

1. **Telegram Serverless over Self-Hosted**: Code runs 24/7 on Telegram's infrastructure with zero hosting cost or server maintenance.
2. **URL-based Voice Delivery (`sendVoice`)**: Telegram Bot API's `sendVoice` natively accepts audio URLs. We supply a direct free TTS audio stream URL without requiring local disk storage.
3. **Event-Driven Handlers**: No polling loop or custom webhook server needed; Telegram automatically routes incoming updates to `handlers/message.js`.
4. **Local Dry-Run Testing**: Uses `npx tgcloud run handlers/message '{...}'` to test logic locally without deploying.

## Source of Truth

> **The code is the source of truth.** For implementation details, refer to `handlers/message.js`, `lib/tts.js`, and `lib/validator.js`.
