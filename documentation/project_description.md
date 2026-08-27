# Text-to-Audio Telegram Bot — Project Description

## Overview

A lightweight, modern TypeScript Telegram Bot that converts English and Persian text messages into high-quality spoken audio/voice notes using **100% free Neural Text-to-Speech** technology with **Male & Female voice options**.

---

## Execution Modes & 24/7 Availability

### 1. Local Development (Your PC)
- The bot process runs in your terminal (`npm run dev`).
- Perfect for development and rapid testing.
- **Limitation**: When your PC is turned off, this local process stops, and the bot goes offline.

### 2. Cloud Hosting (24/7 Online Without PC)
- **GitHub is only code storage** (stores and versions files, but does not run them).
- To keep the bot active 24/7 while your PC is off, the repository is connected to a free cloud host like **[Render.com](https://dashboard.render.com/)** using the pre-configured `render.yaml` or `Dockerfile`.
- Render runs the Node.js process 24/7 on its servers for free.

---

## Architecture Flow

```
User sends text (English 🇬🇧 or Persian 🇮🇷)
        │
        ▼
┌───────────────────────────────┐
│ grammY Bot Handler            │  ← Long Polling against Telegram API
│ (src/bot.ts)                  │
└───────────────┬───────────────┘
                │
                ├───▶ [src/validator.ts] ──▶ Detects English vs Persian, length limits
                │
                ├───▶ [User Preference]  ──▶ 👨 Male Voice vs 👩 Female Voice
                │
                ├───▶ [src/tts.ts]       ──▶ Edge Neural TTS Engine (with fallback)
                │
                ▼
┌───────────────────────────────┐
│ Telegram sendVoice            │  ← Direct audio buffer delivery
│ (voice message note)          │
└───────────────────────────────┘
```

---

## Technology Stack

| Layer | Technology | Why |
| --- | --- | --- |
| **Language** | TypeScript 5.7 (ESM) | Full type safety and modern JavaScript features |
| **Runtime** | Node.js 20+ LTS | High performance, stable LTS runtime |
| **Bot Framework** | grammY | Modern, native TypeScript support, long polling |
| **TTS Engine** | Microsoft Edge Neural Voices | **100% free**, ultra-realistic speech, zero API keys |
| **Fallback TTS** | Google Translate TTS API | Automatic redundancy for 100% uptime |
| **24/7 Host** | Render.com / Docker | Free cloud hosting via `render.yaml` / `Dockerfile` |

---

## Telegram Commands & Menu

- `/start` — Welcome message and current voice status
- `/voice` / `/menu` / `/settings` — Interactive inline menu for **👨 Male** / **👩 Female** voice selection
- `/help` — Detailed rules in English and Persian
- Bottom Persistent Menu Buttons: `[🎙️ Choose Voice]` and `[❓ Help]`
