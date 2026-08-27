# Tasks — Implementation Checklist & Roadmap

> **Rule**: Each task is a single, focused unit of work. Execute in **dependency order** (Tip 14), update `state.md`, and verify against observable criteria (Tip 13).

---

## Completed Tasks ✅

- [x] **Setup & Environment**: `package.json`, Node.js v24 LTS, TypeScript, `grammy`, `dotenv`, `google-tts-api`
- [x] **Config Module**: `src/config.ts` loading and validating `TELEGRAM_BOT_TOKEN`
- [x] **Validator Module**: `src/validator.ts` rejecting non-English, empty, emoji-only, and $>1000$ char strings
- [x] **TTS Engine Module**: `src/tts.ts` generating speech audio buffers for short & long text
- [x] **Bot Handlers**: `src/bot.ts` with `/start`, `/help`, typing indicator, and `replyWithVoice`
- [x] **Entry Point**: `src/index.ts` with long polling and graceful shutdown
- [x] **Verification**: Automated test suite `tests/test-pipeline.ts` passed (validation + 32KB audio generation)
- [x] **Documentation**: Full `README.md` and `documentation/summary.md` generated

---

## 🎯 Next Steps Roadmap

### 1. Persian (Farsi) Language Support (🇮🇷)
- [ ] **Extend Validator (`src/validator.ts`)**:
  - Add Persian character range detection (`/[\u0600-\u06FF\uFB8A\u067E\u0686\u06AF]/`)
  - Auto-detect whether incoming message is English or Persian
- [ ] **Extend TTS Engine (`src/tts.ts`)**:
  - Add language parameter support (`lang: 'en' | 'fa'`)
  - Test Persian speech synthesis with sample Persian phrases (e.g. `"سلام، روز بخیر"`)

### 2. Male / Female Voice Options (👨/👩)
- [ ] **Integrate Multi-Voice Engine**:
  - Add support for natural male and female voices
- [ ] **User Voice Settings Command**:
  - Add `/settings` or `/voice` command with inline keyboard buttons allowing users to select:
    - 👨 Male Voice
    - 👩 Female Voice
  - Store user preference in memory or session state

### 3. Verification & Live Testing
- [ ] Update `tests/test-pipeline.ts` with Persian phrases and voice tests
- [ ] Test in live Telegram chat with Persian text and male/female voice switches
