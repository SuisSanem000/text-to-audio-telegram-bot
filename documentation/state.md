# Project State — Dynamic Tracker (Telegram Serverless)

> **Rule:** This file is a living document. It MUST be updated with every meaningful change. Prune obsolete decisions. Reflect real-time project state.

## Active Architecture

- **Pattern**: Telegram Serverless Architecture ([core.telegram.org/bots/serverless](https://core.telegram.org/bots/serverless))
- **Execution Target**: Telegram V8 Isolate Cloud (24/7 on Telegram's servers)
- **Deployment Tool**: `@tgcloud/cli` (`npx tgcloud push`)
- **Modules**:
  - `handlers/message.js` — Telegram update entry point (commands `/start`, `/help`, and text routing)
  - `lib/validator.js` — Input validation (English characters, length limits, empty/emoji filtering)
  - `lib/tts.js` — Free TTS voice generation / audio URL builder
  - `AGENTS.md` — AI coordinator & project reference (under 100 lines)
- **Data Flow**: Telegram Serverless Event → `handlers/message.js` → `lib/validator.js` → `lib/tts.js` → `api.sendVoice`

## Current Dependencies

| Package        | Version | Purpose                                       | Status     |
| -------------- | ------- | --------------------------------------------- | ---------- |
| `@tgcloud/cli` | latest  | Telegram Serverless CLI (deploy, test, diff) | 🔲 Planned |
| `sdk`          | runtime | Built-in Telegram Serverless API & DB SDK     | 🔲 Runtime |

## Completed Milestones

- [x] Project repository initialized
- [x] Node.js LTS (v24) & npm installed and verified on system
- [x] Documentation updated for Telegram Serverless architecture
- [ ] Phase 2: Project setup & `@tgcloud/cli` configuration
- [ ] Phase 3: Implement `lib/validator.js` and `lib/tts.js`
- [ ] Phase 4: Implement `handlers/message.js`
- [ ] Phase 5: Test locally with `npx tgcloud run` and deploy with `npx tgcloud push`

## Active Decisions

| Decision | Status | Rationale |
| --- | --- | --- |
| Use Telegram Serverless | ✅ Final | Official Telegram hosting; zero servers, zero cost, 24/7 uptime |
| Event handlers (`handlers/`) | ✅ Final | Native Telegram V8 architecture without long polling or servers |
| `api.sendVoice` with Audio URL | ✅ Final | Direct voice delivery without needing a local disk or complex storage |
| Free Web TTS Stream | ✅ Final | 100% free, no API keys, instantaneous conversion |
| `AGENTS.md` coordinator | ✅ Final | Under 100 lines, guides AI and CLI tooling per Harness Tip 4 |

---

## Technical Aspects — Harness Engineering Principles Applied

### Principle: You Make the Decisions; the Agent Does the Typing (Tip 1)
All architectural decisions (switching to Telegram Serverless, `@tgcloud/cli`, URL-based TTS audio streaming) are explicitly supervisor-guided. Code files contain comments referencing these decisions.

### Principle: Point Docs at Live Code, Don't Describe It (Tip 3)
- Message handler → See `handlers/message.js`
- TTS engine → See `lib/tts.js`
- Validator → See `lib/validator.js`

### Principle: Keep Main Coordinator Under 100 Lines (Tip 4)
`AGENTS.md` is kept concise (<100 lines) acting strictly as the router/table of contents for agents and the `@tgcloud` environment.

### Principle: Define 'Done' as Something You Can See (Tip 13)
Every task in `tasks.md` defines clear verification criteria:
- Dry-run passing via `npx tgcloud run`
- Real-time response in Telegram chat after `npx tgcloud push`

### Principle: Implement by Logical Units, Not List Order (Tip 14)
Logical dependency order:
1. `lib/validator.js` (Pure logic)
2. `lib/tts.js` (Audio URL generation)
3. `handlers/message.js` (Routing & Bot API calls)
4. Integration & deployment with `tgcloud`

---

## File Index (Source of Truth Pointers)

| File | Purpose | Status |
| --- | --- | --- |
| `handlers/message.js` | Main message & command handler | 🔲 Planned |
| `lib/validator.js` | English text & constraint validator | 🔲 Planned |
| `lib/tts.js` | TTS audio URL generation helper | 🔲 Planned |
| `AGENTS.md` | Coordinator router for AI / tgcloud | 🔲 Planned |
| `package.json` | Project scripts & CLI configuration | 🔲 Planned |
| `.gitignore` | Excludes `.tgcloud/` credentials | 🔲 Planned |
