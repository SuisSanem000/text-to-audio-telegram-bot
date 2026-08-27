# Project State — Dynamic Tracker

> **Rule:** This file is a living document. It MUST be updated with every meaningful change. Prune obsolete decisions. Reflect real-time project state.

## Active Architecture

- **Pattern**: Multi-voice, Bilingual Telegram bot with Long Polling
- **Entry point**: [`src/index.ts`](file:///c:/dev/projects/personal%20projects/text-to-audio-telegram-bot/src/index.ts) (< 30 lines coordinator)
- **Modules**:
  - [`src/bot.ts`](file:///c:/dev/projects/personal%20projects/text-to-audio-telegram-bot/src/bot.ts) — grammY bot instance, commands (`/start`, `/help`, `/voice`, `/settings`), inline buttons & callback routing
  - [`src/tts.ts`](file:///c:/dev/projects/personal%20projects/text-to-audio-telegram-bot/src/tts.ts) — Edge TTS neural engine with Google TTS fallback (supporting English & Persian, Male & Female voices)
  - [`src/validator.ts`](file:///c:/dev/projects/personal%20projects/text-to-audio-telegram-bot/src/validator.ts) — Input validation & auto language detection (`en` vs `fa`)
  - [`src/config.ts`](file:///c:/dev/projects/personal%20projects/text-to-audio-telegram-bot/src/config.ts) — Environment variable loading & validation (`TELEGRAM_BOT_TOKEN`)
  - [`AGENTS.md`](file:///c:/dev/projects/personal%20projects/text-to-audio-telegram-bot/AGENTS.md) — AI coordinator & project router (< 100 lines)
- **Data flow**: Telegram Update $\rightarrow$ `src/bot.ts` $\rightarrow$ `src/validator.ts` $\rightarrow$ `src/tts.ts` $\rightarrow$ Telegram `ctx.replyWithVoice`

## Current Dependencies

| Package | Version | Purpose | Status |
| --- | --- | --- | --- |
| `grammy` | `^1.35.0` | Telegram Bot framework | ✅ Active |
| `node-edge-tts` | `^1.3.4` | Microsoft Edge neural TTS engine (100% Free) | ✅ Active |
| `google-tts-api` | `^2.0.2` | Fallback Free TTS engine | ✅ Active |
| `dotenv` | `^16.4.7` | Env var loading | ✅ Active |
| `tsx` | `^4.19.3` | TypeScript dev runner | ✅ Active |
| `typescript` | `^5.7.3` | TypeScript compiler | ✅ Active |

## Completed Milestones

- [x] Project repository initialized
- [x] Node.js LTS (v24) & npm configured
- [x] Core architecture & documentation harness created
- [x] Multi-voice neural speech synthesis (`en-US-GuyNeural`, `en-US-JennyNeural`, `fa-IR-FaridNeural`, `fa-IR-DilaraNeural`)
- [x] Persian (🇮🇷 Farsi) language recognition and speech synthesis
- [x] Male (👨) vs Female (👩) voice selection via interactive Telegram inline buttons
- [x] Automated test suite covering bilingual detection and multi-voice generation
- [x] Live bot deployed and verified in Telegram (`@sanem_text2audio_bot`)

## Active Decisions

| Decision | Status | Rationale |
| --- | --- | --- |
| Edge TTS Neural Models | ✅ Final | Provides ultra-realistic, natural human-like speech for English and Persian |
| In-memory Voice Preferences | ✅ Final | Fast, zero-overhead storage for user voice gender selection |
| Automatic Language Detection | ✅ Final | Automatically detects Persian vs English text without requiring manual toggling |
| Dual-Engine Architecture | ✅ Final | Edge TTS as primary with Google TTS as fallback for 100% reliability |

---

## Technical Aspects — Harness Engineering Principles Applied

### Principle: You Make the Decisions; the Agent Does the Typing (Tip 1)
All architectural choices are documented and reflected with comments in source files.

### Principle: Point Docs at Live Code, Don't Describe It (Tip 3)
- Bot setup & routing $\rightarrow$ [`src/bot.ts`](file:///c:/dev/projects/personal%20projects/text-to-audio-telegram-bot/src/bot.ts)
- TTS synthesis logic $\rightarrow$ [`src/tts.ts`](file:///c:/dev/projects/personal%20projects/text-to-audio-telegram-bot/src/tts.ts)
- Input validation $\rightarrow$ [`src/validator.ts`](file:///c:/dev/projects/personal%20projects/text-to-audio-telegram-bot/src/validator.ts)
- Config loading $\rightarrow$ [`src/config.ts`](file:///c:/dev/projects/personal%20projects/text-to-audio-telegram-bot/src/config.ts)
- Entry point $\rightarrow$ [`src/index.ts`](file:///c:/dev/projects/personal%20projects/text-to-audio-telegram-bot/src/index.ts)

### Principle: Keep Main Coordinator Under 100 Lines (Tip 4)
- `AGENTS.md` is strictly under 100 lines.
- `src/index.ts` is strictly under 30 lines.

---

## File Index (Source of Truth Pointers)

| File | Purpose | Status |
| --- | --- | --- |
| [`README.md`](file:///c:/dev/projects/personal%20projects/text-to-audio-telegram-bot/README.md) | User-facing documentation & project guide | ✅ Complete |
| [`src/index.ts`](file:///c:/dev/projects/personal%20projects/text-to-audio-telegram-bot/src/index.ts) | Entry point & graceful shutdown | ✅ Complete |
| [`src/bot.ts`](file:///c:/dev/projects/personal%20projects/text-to-audio-telegram-bot/src/bot.ts) | Bot routing, commands & voice buttons | ✅ Complete |
| [`src/tts.ts`](file:///c:/dev/projects/personal%20projects/text-to-audio-telegram-bot/src/tts.ts) | Neural TTS synthesis pipeline (Male/Female, En/Fa) | ✅ Complete |
| [`src/validator.ts`](file:///c:/dev/projects/personal%20projects/text-to-audio-telegram-bot/src/validator.ts) | Persian & English text & length validation | ✅ Complete |
| [`src/config.ts`](file:///c:/dev/projects/personal%20projects/text-to-audio-telegram-bot/src/config.ts) | Env var validation (`TELEGRAM_BOT_TOKEN`) | ✅ Complete |
| [`AGENTS.md`](file:///c:/dev/projects/personal%20projects/text-to-audio-telegram-bot/AGENTS.md) | AI agent coordinator | ✅ Complete |
| [`package.json`](file:///c:/dev/projects/personal%20projects/text-to-audio-telegram-bot/package.json) | Dependencies & npm scripts | ✅ Complete |
| [`.gitignore`](file:///c:/dev/projects/personal%20projects/text-to-audio-telegram-bot/.gitignore) | Git exclusion rules | ✅ Complete |
| [`.env`](file:///c:/dev/projects/personal%20projects/text-to-audio-telegram-bot/.env) | Secret bot token | ✅ Configured |
