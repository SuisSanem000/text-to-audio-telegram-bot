# Tasks — Implementation Checklist

> **Rule**: Each task is a single, focused unit of work. Execute in **dependency order** (Tip 14), update `state.md`, and verify against observable criteria (Tip 13).

---

## Completed Tasks ✅

- [x] **Setup & Environment**: `package.json`, Node.js v24 LTS, TypeScript, `grammy`, `dotenv`, `node-edge-tts`, `google-tts-api`
- [x] **Config Module**: `src/config.ts` loading and validating `TELEGRAM_BOT_TOKEN`
- [x] **Validator Module**: `src/validator.ts` supporting auto-detection of both **English (🇬🇧)** and **Persian (🇮🇷)** characters
- [x] **Multi-Voice TTS Engine Module**: `src/tts.ts` with natural Neural voices:
  - English Male: `en-US-GuyNeural`
  - English Female: `en-US-JennyNeural`
  - Persian Male: `fa-IR-FaridNeural`
  - Persian Female: `fa-IR-DilaraNeural`
- [x] **Bot Handlers & UI**: `src/bot.ts` with:
  - Bilingual `/start` and `/help`
  - `/voice` and `/settings` commands with interactive Inline Keyboard buttons
  - Real-time voice gender switching (👨 Male / 👩 Female)
- [x] **Entry Point**: `src/index.ts` with long polling and graceful shutdown
- [x] **Automated Tests**: `tests/test-pipeline.ts` verifying all 4 neural voice generations and bilingual validation
- [x] **Documentation**: Full `README.md`, `documentation/summary.md`, and `state.md` updated
