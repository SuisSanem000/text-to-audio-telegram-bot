# Project State — Dynamic Tracker

> **Rule:** This file is a living document. It MUST be updated with every meaningful change. Prune obsolete decisions. Reflect real-time project state.

## Active Architecture

- **Pattern**: Single-process bot with long polling
- **Entry point**: `src/index.ts` (planned)
- **Modules**:
  - `src/bot.ts` — grammY bot instance & handler registration
  - `src/tts.ts` — Edge TTS wrapper (text → audio file)
  - `src/validator.ts` — Input validation (English text checks)
  - `src/config.ts` — Environment variable loading & validation
- **Data flow**: Message → Validate → TTS → sendVoice → Cleanup

## Current Dependencies

| Package      | Version  | Purpose                    | Status     |
| ------------ | -------- | -------------------------- | ---------- |
| grammy       | latest   | Telegram Bot framework     | 🔲 Planned |
| edge-tts     | latest   | Free Text-to-Speech engine | 🔲 Planned |
| dotenv       | latest   | Env var loading            | 🔲 Planned |
| tsx          | latest   | TS execution (dev)         | 🔲 Planned |
| typescript   | latest   | TypeScript compiler        | 🔲 Planned |

## Completed Milestones

- [x] Project repository initialized
- [x] Documentation phase started (Phase 1)
- [ ] Phase 1 documentation complete (awaiting review)
- [ ] Phase 2: Implementation
- [ ] Phase 3: Testing & edge cases
- [ ] Phase 4: Final verification

## Active Decisions

| Decision                        | Status    | Rationale                                              |
| ------------------------------- | --------- | ------------------------------------------------------ |
| Use grammY over Telegraf        | ✅ Final  | Better TS types, active maintenance, modern API         |
| Use edge-tts over google-tts   | ✅ Final  | Truly free, no API key, no rate limits, high quality    |
| Long Polling over Webhooks      | ✅ Final  | Zero-config local dev, fits 2-hour constraint           |
| OGG format for voice messages   | ✅ Final  | Telegram's native voice format, no conversion needed    |
| Modular src/ file structure     | ✅ Final  | Separation of concerns, testable, maintainable          |
| tsx for dev execution           | ✅ Final  | No build step needed during development                 |

---

## Technical Aspects — Harness Engineering Principles Applied

This project follows the **Harness Engineering** methodology. Below is how each relevant principle maps to our workflow. These principles guide how we build, document, and iterate on the bot.

### Principle: You Make the Decisions; the Agent Does the Typing (Tip 1)

The engineer acts as **system designer and supervisor**. All architectural decisions (grammY, edge-tts, long polling) are made by the engineer. The agent executes the implementation based on these documented decisions.

- **In code**: Every file header will include a comment referencing the design decision that governs it.
- **Rule**: If the agent produces a bug, we update the harness docs (this file, tasks.md) — not silently fix the code.

### Principle: Write Detailed Docs and Cover Everything (Tip 2)

This `state.md` file, alongside `project_description.md` and `tasks.md`, forms the **documentation harness**. Each doc has a distinct purpose:

- `project_description.md` → Architecture & intent (static)
- `state.md` → Live project state & decisions (dynamic)
- `tasks.md` → Actionable checklist (progress tracker)
- `project_technical.md` → Harness principles reference

### Principle: Point Docs at Live Code, Don't Describe It (Tip 3)

Once code exists, this file will reference source files directly rather than re-explaining logic:

- Bot setup → See `src/bot.ts`
- TTS logic → See `src/tts.ts`
- Validation → See `src/validator.ts`
- Config → See `src/config.ts`

### Principle: Keep the Main Coordinator Under 100 Lines (Tip 4)

Our `src/index.ts` entry point will be a thin router — importing modules, starting the bot. No business logic in the entry point.

### Principle: Track Tech Debt in Its Own File (Tip 6)

If any compromises are made during the 2-hour build, they go into `documentation/tech-debt.md` (created as needed). This file stays clean.

### Principle: Make the Harness Smarter with Every Repetition (Tip 7)

A `documentation/learnings.md` file will be created during development to capture edge cases, surprises, and reusable discoveries. Updated after each implementation unit.

### Principle: One Task, One Chat (Tip 8 & 15)

Each implementation unit from `tasks.md` is treated as a focused, isolated unit of work. Complete one, update docs, then proceed to the next.

### Principle: Build the Spec Together (Tip 12)

The `tasks.md` file IS the spec. It was built collaboratively and defines clear, checkable units of work.

### Principle: Define 'Done' as Something You Can See (Tip 13)

Every task in `tasks.md` has an observable validation criterion — a passing test, a bot response, or a measurable behavior. "Done" is never a feeling.

### Principle: Implement by Logical Units, Not List Order (Tip 14)

Tasks will be executed in **dependency order**: Config → TTS Engine → Validator → Bot Handlers → Integration. Not necessarily top-to-bottom.

### Principle: Blocked File as a Handbrake (Tip 16)

If an external blocker is hit (e.g., edge-tts service down, BotFather unreachable), a `documentation/blocked.md` file will be created. Work halts until the block is resolved.

### Principle: Recover with Git Reset, Never by Hand (Tip 18)

If an implementation unit fails, we `git reset --hard` to the last clean state, fix the harness/spec, and re-run. No manual patching.

---

## File Index (Source of Truth Pointers)

> Updated as files are created during Phase 2.

| File                | Purpose                          | Status     |
| ------------------- | -------------------------------- | ---------- |
| `src/index.ts`      | Entry point, thin router         | 🔲 Planned |
| `src/bot.ts`        | Bot instance & handlers          | 🔲 Planned |
| `src/tts.ts`        | Edge TTS wrapper                 | 🔲 Planned |
| `src/validator.ts`  | Input validation                 | 🔲 Planned |
| `src/config.ts`     | Env var loading                  | 🔲 Planned |
| `.env`              | Bot token (gitignored)           | 🔲 Planned |
| `tsconfig.json`     | TypeScript configuration         | 🔲 Planned |
| `package.json`      | Dependencies & scripts           | 🔲 Planned |
