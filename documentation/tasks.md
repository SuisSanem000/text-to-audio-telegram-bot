# Tasks — Implementation Checklist

> **Rule**: Each task is a single, focused unit of work. Complete one, update `state.md`, commit, then proceed. Execute in **dependency order** (Tip 14), not list order.

---

## Setup & Environment Configuration

- [ ] **Create `package.json`** — Initialize with `npm init -y`, set `"type": "module"` for ESM support
  - ✅ Done when: `package.json` exists with correct `type` field
- [ ] **Install dependencies** — `grammy`, `edge-tts`, `dotenv`
  - ✅ Done when: All packages in `node_modules/`, listed in `package.json`
- [ ] **Install dev dependencies** — `typescript`, `tsx`, `@types/node`
  - ✅ Done when: `tsc --version` runs, `tsx` runs
- [ ] **Create `tsconfig.json`** — Target ES2022, ESM module, strict mode, outDir `dist/`
  - ✅ Done when: `tsc --noEmit` passes with no errors
- [ ] **Create `.env` file** — Add `TELEGRAM_BOT_TOKEN=your_token_here`
  - ✅ Done when: File exists, is gitignored
- [ ] **Create `.gitignore`** — Ignore `node_modules/`, `.env`, `dist/`, `temp/`
  - ✅ Done when: Listed paths are excluded from `git status`
- [ ] **Add npm scripts** — `"dev": "tsx src/index.ts"`, `"build": "tsc"`
  - ✅ Done when: `npm run dev` starts the bot process

---

## Core Modules (Dependency Order)

### Config Module
- [ ] **Create `src/config.ts`** — Load and validate `TELEGRAM_BOT_TOKEN` from `.env` via dotenv. Throw clear error if missing.
  - ✅ Done when: Importing config with a missing token throws `"TELEGRAM_BOT_TOKEN is not set"` error

### Validator Module
- [ ] **Create `src/validator.ts`** — Implement `validateTextInput(text: string)` function:
  - Reject empty / whitespace-only strings → return error message
  - Reject emoji-only strings (no Latin characters) → return error message
  - Reject strings exceeding 1000 characters → return error message
  - Accept valid English text → return `null` (no error)
  - ✅ Done when: All 4 validation rules produce correct results when called directly

### TTS Module
- [ ] **Create `src/tts.ts`** — Implement `synthesizeSpeech(text: string): Promise<string>` function:
  - Use `edge-tts` to generate audio from English text
  - Save output to a temporary file in `temp/` directory
  - Return the absolute path to the generated audio file
  - ✅ Done when: Calling `synthesizeSpeech("Hello world")` produces a valid audio file on disk

### Bot Module
- [ ] **Create `src/bot.ts`** — Set up grammY bot instance:
  - Register `bot.on("message:text")` handler
  - Inside handler: validate input → synthesize speech → send voice → cleanup temp file
  - Register `/start` command with welcome message
  - Register `/help` command explaining usage
  - Add error handling middleware (bot.catch)
  - ✅ Done when: Bot object is exported and ready to start

### Entry Point
- [ ] **Create `src/index.ts`** — Thin router (under 20 lines):
  - Import config (triggers env validation)
  - Import bot
  - Call `bot.start()` with polling
  - Log startup message
  - ✅ Done when: `npm run dev` starts the bot and logs "Bot is running"

---

## Bot Handlers & Message Routing

- [ ] **`/start` command** — Sends a welcome message explaining the bot's purpose
  - ✅ Done when: Sending `/start` in Telegram returns the welcome text
- [ ] **`/help` command** — Sends usage instructions
  - ✅ Done when: Sending `/help` in Telegram returns help text
- [ ] **Text message handler** — Full pipeline: validate → TTS → sendVoice → cleanup
  - ✅ Done when: Sending "Hello world" returns a playable voice message
- [ ] **Error handler** — Catches and logs all unhandled errors gracefully
  - ✅ Done when: Bot doesn't crash on unexpected errors

---

## Live Testing & Edge-Case Verification

- [ ] **Happy path** — Send "Hello, how are you?" → receive voice message back
  - ✅ Done when: Voice message plays correctly in Telegram
- [ ] **Empty text** — Send just spaces → receive validation error message
  - ✅ Done when: Bot replies with "Please send non-empty English text"
- [ ] **Emoji-only** — Send "😀🎉🔥" → receive validation error message
  - ✅ Done when: Bot replies with appropriate error
- [ ] **Long text** — Send 1500+ characters → receive length limit error
  - ✅ Done when: Bot replies with character limit message
- [ ] **Special characters** — Send "Hello! How's it going? #test" → receive voice message
  - ✅ Done when: Voice message plays correctly (TTS handles punctuation)
- [ ] **Rapid messages** — Send 3 messages quickly → all get responses (no crashes)
  - ✅ Done when: All 3 messages receive voice responses
- [ ] **Bot restart resilience** — Stop and restart bot → continues working
  - ✅ Done when: Bot recovers and processes new messages after restart

---

## Documentation Updates (Continuous)

- [ ] **Update `state.md`** after each completed module — change status from 🔲 to ✅
- [ ] **Create `documentation/learnings.md`** if any surprises are encountered (Tip 7)
- [ ] **Create `documentation/blocked.md`** if any external blockers hit (Tip 16)
- [ ] **Create `documentation/tech-debt.md`** if any compromises are made (Tip 6)
- [ ] **Final commit** with detailed message documenting all changes (Tip 10)
