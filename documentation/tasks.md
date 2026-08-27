# Tasks — Implementation Checklist (Telegram Serverless)

> **Rule**: Each task is a single, focused unit of work. Execute in **dependency order** (Tip 14), update `state.md`, and verify against observable criteria (Tip 13).

---

## Setup & Environment Configuration

- [ ] **Create `package.json`** — Configure scripts for `@tgcloud/cli` (`push`, `status`, `diff`, `run`)
  - ✅ Done when: `package.json` exists with scripts: `deploy`, `status`, `diff`, `run`
- [ ] **Install `@tgcloud/cli`** — Add `@tgcloud/cli` as devDependency
  - ✅ Done when: `npx tgcloud --help` runs successfully
- [ ] **Create `.gitignore`** — Ignore `.tgcloud/` (contains secret CLI access token) and `node_modules/`
  - ✅ Done when: `.tgcloud/` and `node_modules/` are excluded from git
- [ ] **Create `AGENTS.md`** — Under 100 lines, guide AI coding and reference project modules
  - ✅ Done when: `AGENTS.md` is present and passes <100 lines rule
- [ ] **Link Telegram Bot via CLI** — Run `npx tgcloud login` with BotFather Serverless CLI Access token
  - ✅ Done when: `.tgcloud/` contains valid linked bot session

---

## Core Modules (Dependency Order)

### Validator Module
- [ ] **Create `lib/validator.js`** — Implement `validateTextInput(text)`:
  - Reject empty / whitespace-only strings
  - Reject strings without English/Latin alphabetic characters
  - Reject strings exceeding 1000 characters
  - Return `{ isValid: true }` or `{ isValid: false, reason: string }`
  - ✅ Done when: Unit tests / test inputs for all 4 scenarios produce expected validation outputs

### TTS Module
- [ ] **Create `lib/tts.js`** — Implement `getTtsAudioUrl(text)`:
  - Generate a free, direct audio stream URL for English TTS (Google Translate TTS / Web Audio API stream)
  - Properly encode URI query components
  - ✅ Done when: Passing "Hello, this is a test" returns a valid accessible audio URL

### Message Handler Module
- [ ] **Create `handlers/message.js`** — Implement default export function:
  - Handle `/start` command: Send welcome message explaining the bot
  - Handle `/help` command: Send usage instructions
  - Handle text messages: Run `validateTextInput(text)`
  - If invalid: Reply with error / guidance message
  - If valid: Call `getTtsAudioUrl(text)` and send voice message via `api.sendVoice({ chat_id, voice: audioUrl, caption: ... })`
  - ✅ Done when: `npx tgcloud run handlers/message '{"chat":{"id":12345},"text":"Hello"}'` executes without runtime errors

---

## Deployment & Live Verification

- [ ] **Check Status & Diff** — Run `npx tgcloud status` and `npx tgcloud diff`
  - ✅ Done when: Local modules (`handlers/message.js`, `lib/validator.js`, `lib/tts.js`) are ready to deploy
- [ ] **Deploy to Telegram Serverless** — Run `npx tgcloud push`
  - ✅ Done when: Output confirms modules are uploaded atomically to Telegram Cloud
- [ ] **Live Test in Telegram**
  - [ ] Send `/start` → verify welcome message
  - [ ] Send `/help` → verify usage guide
  - [ ] Send "Welcome to the future of AI text to audio!" → verify voice message plays aloud
  - [ ] Send emoji "🎉🔥" → verify non-English validation warning
  - [ ] Send long text (>1000 chars) → verify length limit warning
  - ✅ Done when: All live interactions in Telegram work as expected 24/7 without local PC running

---

## Documentation Updates (Continuous)

- [ ] **Update `state.md`** after each completed module
- [ ] **Log discoveries in `documentation/learnings.md`** if any runtime quirks occur
- [ ] **Record tech debt in `documentation/tech-debt.md`** if compromises are made
