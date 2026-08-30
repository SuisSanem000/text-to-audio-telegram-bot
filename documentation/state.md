# Project State — Dynamic Tracker

> **Rule:** This file is a living document. It MUST be updated with every meaningful change. Prune obsolete decisions. Reflect real-time project state.

## Active Architecture

- **Pattern**: Bidirectional Multi-Voice Telegram Bot (Text-to-Audio + Audio-to-Text)
- **Entry point**: `src/index.ts` — Webhook mode when `RENDER_EXTERNAL_URL` is set, Long Polling otherwise
- **Modules**:
  - `src/bot.ts` — grammY bot instance, command routing, text-to-voice and voice-to-text handlers
  - `src/tts.ts` — Edge TTS neural engine with Google TTS fallback (English & Persian, Male & Female voices)
  - `src/stt.ts` — 100% Free Speech-to-Text transcription engine (English & Persian)
  - `src/validator.ts` — Input validation & auto language detection (`en` vs `fa`)
  - `src/config.ts` — Environment variable loading & validation (`TELEGRAM_BOT_TOKEN`)
  - `AGENTS.md` — AI coordinator & project router (< 100 lines)

## Data Flows

1. **Text ➔ Spoken Voice Note**:
   Telegram Text Update $\rightarrow$ `src/bot.ts` $\rightarrow$ `src/validator.ts` $\rightarrow$ `src/tts.ts` $\rightarrow$ Telegram `ctx.replyWithVoice`
2. **Voice Note ➔ Transcribed Text**:
   Telegram Voice/Audio Update $\rightarrow$ `src/bot.ts` $\rightarrow$ Download audio $\rightarrow$ `src/stt.ts` $\rightarrow$ Telegram `ctx.reply(transcription)`

## Current Dependencies

| Package | Version | Purpose | Status |
| --- | --- | --- | --- |
| `grammy` | `^1.35.0` | Telegram Bot framework (webhooks + polling) | ✅ Active |
| `node-edge-tts` | `^1.2.10` | Microsoft Edge neural TTS engine (100% Free) | ✅ Active |
| `google-tts-api` | `^2.0.2` | Fallback Free TTS engine | ✅ Active |
| `dotenv` | `^16.4.7` | Env var loading | ✅ Active |
| `tsx` | `^4.19.3` | TypeScript dev runner | ✅ Active |
| `typescript` | `^5.7.3` | TypeScript compiler | ✅ Active |

## Completed Milestones

- [x] Project repository initialized
- [x] Multi-voice neural speech synthesis (4 voices: en Male/Female, fa Male/Female)
- [x] Persian (🇮🇷 Farsi) & English (🇬🇧) bilingual language recognition
- [x] Audio-to-Text Speech Recognition for English & Persian voice notes (`src/stt.ts`)
- [x] Interactive bottom menu and inline voice selection cards
- [x] Automated test suites covering bilingual detection, TTS synthesis, and STT transcription
- [x] Dual-mode architecture: Webhooks for Render Cloud + Long Polling for Local Dev
- [x] 24/7 cloud deployment on Render.com free tier
- [x] Reusable AI Starter Prompt template with "start" command trigger
- [x] Complete CI/CD and AI PR review harness (CodeRabbit / Copilot)
