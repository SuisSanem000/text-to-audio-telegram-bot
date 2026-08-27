# Project State — Dynamic Tracker

> **Rule:** This file is a living document. It MUST be updated with every meaningful change. Prune obsolete decisions. Reflect real-time project state.

## Active Architecture

- **Pattern**: Single-process Telegram bot with Long Polling
- **Entry point**: [`src/index.ts`](file:///c:/dev/projects/personal%20projects/text-to-audio-telegram-bot/src/index.ts) (< 30 lines coordinator)
- **Modules**:
  - [`src/bot.ts`](file:///c:/dev/projects/personal%20projects/text-to-audio-telegram-bot/src/bot.ts) — grammY bot instance, commands (`/start`, `/help`) & text handler
  - [`src/tts.ts`](file:///c:/dev/projects/personal%20projects/text-to-audio-telegram-bot/src/tts.ts) — Google TTS API wrapper (text $\rightarrow$ audio buffer)
  - [`src/validator.ts`](file:///c:/dev/projects/personal%20projects/text-to-audio-telegram-bot/src/validator.ts) — Input validation (English characters, length limits, empty/emoji filtering)
  - [`src/config.ts`](file:///c:/dev/projects/personal%20projects/text-to-audio-telegram-bot/src/config.ts) — Environment variable loading & validation (`TELEGRAM_BOT_TOKEN`)
  - [`AGENTS.md`](file:///c:/dev/projects/personal%20projects/text-to-audio-telegram-bot/AGENTS.md) — AI coordinator & project router (< 100 lines)
- **Data flow**: Telegram Update $\rightarrow$ `src/bot.ts` $\rightarrow$ `src/validator.ts` $\rightarrow$ `src/tts.ts` $\rightarrow$ Telegram `ctx.replyWithVoice`

## Current Dependencies

| Package | Version | Purpose | Status |
| --- | --- | --- | --- |
| `grammy` | `^1.35.0` | Telegram Bot framework | ✅ Active |
| `google-tts-api` | `^2.0.2` | 100% Free Text-to-Speech engine | ✅ Active |
| `dotenv` | `^16.4.7` | Env var loading | ✅ Active |
| `tsx` | `^4.19.3` | TypeScript dev runner | ✅ Active |
| `typescript` | `^5.7.3` | TypeScript compiler | ✅ Active |

## Completed Milestones

- [x] Project repository initialized
- [x] Node.js LTS (v24) & npm verified and configured
- [x] Architecture & documentation harness established
- [x] Core modules implemented and verified (`config.ts`, `validator.ts`, `tts.ts`, `bot.ts`, `index.ts`)
- [x] Automated test pipeline created (`tests/test-pipeline.ts`)
- [x] Live bot deployed and verified in Telegram chat (`@sanem_text2audio_bot`)
- [x] Comprehensive [`README.md`](file:///c:/dev/projects/personal%20projects/text-to-audio-telegram-bot/README.md) and [`summary.md`](file:///c:/dev/projects/personal%20projects/text-to-audio-telegram-bot/documentation/summary.md) generated

## Active Roadmap (Next Up)

- [ ] **Feature 1**: Add Male Voice (👨) vs Female Voice (👩) selection
- [ ] **Feature 2**: Add Persian (🇮🇷 Farsi) language recognition & speech synthesis
- [ ] **Feature 3**: User settings keyboard (Inline Buttons for voice/language options)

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
| [`src/bot.ts`](file:///c:/dev/projects/personal%20projects/text-to-audio-telegram-bot/src/bot.ts) | Bot routing & voice message response | ✅ Complete |
| [`src/tts.ts`](file:///c:/dev/projects/personal%20projects/text-to-audio-telegram-bot/src/tts.ts) | Google TTS synthesis pipeline | ✅ Complete |
| [`src/validator.ts`](file:///c:/dev/projects/personal%20projects/text-to-audio-telegram-bot/src/validator.ts) | English text & length validation | ✅ Complete |
| [`src/config.ts`](file:///c:/dev/projects/personal%20projects/text-to-audio-telegram-bot/src/config.ts) | Env var validation (`TELEGRAM_BOT_TOKEN`) | ✅ Complete |
| [`AGENTS.md`](file:///c:/dev/projects/personal%20projects/text-to-audio-telegram-bot/AGENTS.md) | AI agent coordinator | ✅ Complete |
| [`package.json`](file:///c:/dev/projects/personal%20projects/text-to-audio-telegram-bot/package.json) | Dependencies & npm scripts | ✅ Complete |
| [`.env`](file:///c:/dev/projects/personal%20projects/text-to-audio-telegram-bot/.env) | Secret bot token | ✅ Configured |
