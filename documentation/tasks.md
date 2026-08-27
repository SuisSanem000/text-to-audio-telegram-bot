# Tasks — Implementation Checklist

> **Rule**: Each task is a single, focused unit of work. Execute in **dependency order** (Tip 14), update `state.md`, and verify against observable criteria (Tip 13).

---

## Setup & Environment Configuration

- [x] **Create `package.json`** — Initialized with ESM module type and scripts (`dev`, `build`, `typecheck`, `start`)
  - ✅ Done: `package.json` created and valid
- [x] **Install dependencies** — `grammy`, `google-tts-api`, `dotenv`
  - ✅ Done: Packages installed in `node_modules/`
- [x] **Install dev dependencies** — `typescript`, `tsx`, `@types/node`
  - ✅ Done: Compilers and dev runners installed
- [x] **Create `tsconfig.json`** — Configured for ES2022, NodeNext resolution, strict mode
  - ✅ Done: TypeScript configuration valid
- [x] **Create `.env` file** — Stored `TELEGRAM_BOT_TOKEN` securely
  - ✅ Done: Loaded and validated in config
- [x] **Create `.gitignore`** — Excludes `.env`, `node_modules/`, `dist/`, `temp/`
  - ✅ Done: Verified git ignore rules
- [x] **Create `AGENTS.md`** — Under 100 lines AI coordinator router
  - ✅ Done: Created and formatted

---

## Core Modules (Dependency Order)

### Config Module
- [x] **Create `src/config.ts`** — Load and validate `TELEGRAM_BOT_TOKEN` from `.env`.
  - ✅ Done: Missing token throws explicit descriptive error

### Validator Module
- [x] **Create `src/validator.ts`** — Implement `validateTextInput(text)`:
  - Reject empty / whitespace-only strings
  - Reject strings without English/Latin alphabetic characters
  - Reject strings exceeding 1000 characters
  - Return `{ isValid: boolean, error?: string }`
  - ✅ Done: Verified with automated unit tests in `tests/test-pipeline.ts`

### TTS Module
- [x] **Create `src/tts.ts`** — Implement `synthesizeSpeech(text)`:
  - 100% free speech synthesis with `google-tts-api`
  - Chunk splitting for long text (> 200 characters)
  - Returns audio `Buffer` ready for grammY `InputFile`
  - ✅ Done: Verified with automated synthesis test in `tests/test-pipeline.ts` (generated 32KB audio buffer)

### Bot Module
- [x] **Create `src/bot.ts`** — grammY bot setup:
  - `/start` command with friendly welcome message
  - `/help` command explaining usage rules
  - `message:text` handler running validation $\rightarrow$ typing status $\rightarrow$ TTS synthesis $\rightarrow$ voice reply
  - Global error handler `bot.catch`
  - ✅ Done: Handlers registered and typechecked

### Entry Point
- [x] **Create `src/index.ts`** — Thin coordinator (<30 lines):
  - Graceful shutdown on `SIGINT` / `SIGTERM`
  - Starts long polling via `bot.start()`
  - ✅ Done: Verified and ready for execution

---

## Live Verification

- [x] **Typecheck Verification** — `npm run typecheck` passes with 0 errors
- [x] **Pipeline Tests** — `npx tsx tests/test-pipeline.ts` passes all 4 validator tests + TTS audio synthesis
- [ ] **Live Telegram Chat Verification** — Start bot and test interactions in Telegram:
  - [ ] Send `/start`
  - [ ] Send `/help`
  - [ ] Send English text: `"Hello! This is a test."`
  - [ ] Send emoji-only: `"🎉🔥"`
  - [ ] Send text > 1000 characters
