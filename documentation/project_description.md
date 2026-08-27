# Text-to-Audio Telegram Bot — Project Description

## Overview

A lightweight Telegram bot built with TypeScript that receives English text messages from users, converts them into spoken audio using a free Text-to-Speech engine, and sends the audio back as a Telegram voice message. The bot runs locally via **long polling** — no webhooks, no public URLs, no cloud deployment required.

## Architecture Flow

```
User sends text message
        │
        ▼
┌─────────────────────┐
│  grammY Bot Handler  │  ← Long Polling (getUpdates)
│  (message listener)  │
└────────┬────────────┘
         │
         ▼
┌─────────────────────┐
│  Input Validation    │  ← English text only, length limits,
│                      │    reject empty/emoji-only strings
└────────┬────────────┘
         │
         ▼
┌─────────────────────┐
│  Edge TTS Engine     │  ← Free Microsoft Edge TTS via edge-tts npm
│  (text → OGG/MP3)   │    No API key, no rate limits
└────────┬────────────┘
         │
         ▼
┌─────────────────────┐
│  Telegram sendVoice  │  ← Bot sends OGG audio back to the user
│  (voice message)     │
└────────┬────────────┘
         │
         ▼
┌─────────────────────┐
│  Cleanup temp file   │  ← Delete generated audio from disk
└─────────────────────┘
```

## Technology Stack

| Layer            | Technology                  | Why                                                    |
| ---------------- | --------------------------- | ------------------------------------------------------ |
| Language          | TypeScript 5.x             | Type safety, modern JS features                         |
| Runtime           | Node.js 20+                | LTS, stable, native ESM support                         |
| Bot Framework     | grammY                     | Modern, fast, excellent TypeScript support, free         |
| TTS Engine        | edge-tts (npm)             | **100% free**, no API key, uses Microsoft Edge's TTS    |
| Dev Runner        | tsx                        | Zero-config TS execution, fast startup                  |
| Env Management    | dotenv                     | Load `.env` file for bot token                          |
| Polling Mode      | grammY built-in polling    | Zero-config, no public URL needed                       |

> **All tools are fully free** — no paid APIs, no usage quotas, no credit cards.

## Environment Variables

| Variable            | Required | Description                                      |
| ------------------- | -------- | ------------------------------------------------ |
| `TELEGRAM_BOT_TOKEN`| ✅ Yes   | Bot token from [@BotFather](https://t.me/BotFather) |

## Key Design Decisions

1. **edge-tts over google-tts-api**: `edge-tts` has no request limits, no CAPTCHA issues, produces high-quality audio, and requires zero API keys.
2. **grammY over Telegraf**: grammY has better TypeScript types, active maintenance, and built-in plugin ecosystem.
3. **Long Polling over Webhooks**: Eliminates need for public URL, SSL, or reverse proxy — ideal for local development and the 2-hour time constraint.
4. **OGG format**: Telegram's native voice message format. No conversion step needed.

## Source of Truth

> **The code is the source of truth.** This document describes intent and architecture. For implementation details, always refer to the actual source files. See → `src/` directory (to be created in Phase 2).
