# Project Technical — Harness Engineering & Telegram Serverless Guide

> Technical reference explaining how Harness Engineering principles apply to the **Telegram Serverless** platform ([core.telegram.org/bots/serverless](https://core.telegram.org/bots/serverless)).

---

## 1. What Is Telegram Serverless?

Telegram Serverless runs your bot code **directly on Telegram's global infrastructure**.
- **No servers to buy, configure, or maintain**: 0 server cost, 24/7 availability.
- **Isolated V8 Sandboxes**: Fast execution right alongside Telegram's Bot API servers.
- **Official CLI (`@tgcloud/cli`)**: Deploy atomically (`npx tgcloud push`), dry-run locally (`npx tgcloud run`), and view diffs (`npx tgcloud diff`).
- **Native SDK (`sdk`)**: Direct built-in access to `api` (Telegram Bot API methods) and `fetch` without needing external wrappers.

---

## 2. Harness Engineering Principles Applied

### 🔧 Tip 1 — You Make the Decisions; the Agent Does the Typing
- **Supervisor Decision**: We adopted Telegram Serverless based on explicit user requirements (0 cloud/PC hosting required, 100% native Telegram hosting).
- Code files include headers linking back to the supervisor decisions in `state.md`.

---

### 📝 Tip 2 — Write Detailed Docs and Cover Everything
Documentation files under `documentation/` manage project architecture:
- `project_description.md` → Architecture, flow, and serverless specs
- `state.md` → Live dynamic state, dependencies, and decision tracking
- `tasks.md` → Actionable progress checklist with observable "done" criteria
- `project_technical.md` → This guide
- `ai_cicd_guide.md` → CI/CD & AI PR review automation

---

### 🔗 Tip 3 — Point Docs at Live Code, Don't Describe It
Instead of duplicating code in markdown, documents point directly to source files:
- Entry point message routing → `handlers/message.js`
- English text validation logic → `lib/validator.js`
- Audio URL synthesis → `lib/tts.js`

---

### 📏 Tip 4 — Keep the Main Coordinator Under 100 Lines
- An `AGENTS.md` file is created at the repository root.
- It acts strictly as a concise router (<100 lines) guiding AI agents and the `tgcloud` environment on file structure and rules.

---

### 👁️ Tip 13 — Define 'Done' as Something You Can See
Every step has observable proof:
1. **Local Dry-Run**: `npx tgcloud run handlers/message '{"chat":{"id":123},"text":"Hello"}'` prints execution time and Bot API call logs.
2. **Cloud Deployment**: `npx tgcloud push` reports atomic module synchronization.
3. **Live Bot Message**: Bot delivers a voice message directly in Telegram on your phone or desktop.

---

### 🏗️ Tip 14 — Implement by Logical Units, Not List Order
Implementation proceeds in strict dependency order:
1. Pure validation helper (`lib/validator.js`)
2. Pure TTS audio generator (`lib/tts.js`)
3. Event handler integrating both (`handlers/message.js`)
4. CLI setup and push (`@tgcloud/cli`)

---

### 🚧 Tip 16 — Give the Agent a Handbrake: `blocked.md`
If BotFather access token is missing or Telegram serverless service experiences an outage, a `documentation/blocked.md` file is generated and execution pauses.

---

### ↩️ Tip 18 — Recover with Git Reset, Never by Hand
If a handler behaves unexpectedly during testing:
1. Discard broken state via `git reset --hard` / `npx tgcloud reset`
2. Update the rule/prompt in the harness
3. Re-execute cleanly.

---

## 3. Quick Reference Card (Telegram Serverless Workflow)

```
┌────────────────────────────────────────────────────────┐
│             TELEGRAM SERVERLESS WORKFLOW               │
├────────────────────────────────────────────────────────┤
│ 1. Turn on Serverless in @BotFather                   │
│ 2. Grab CLI Access Token from @BotFather               │
│ 3. Authenticate: npx tgcloud login                     │
│ 4. Build handlers: handlers/message.js, lib/           │
│ 5. Dry-run locally: npx tgcloud run handlers/message   │
│ 6. Check differences: npx tgcloud diff                 │
│ 7. Deploy to Telegram: npx tgcloud push                │
│ 8. Test live in Telegram chat (24/7 online)            │
└────────────────────────────────────────────────────────┘
```
