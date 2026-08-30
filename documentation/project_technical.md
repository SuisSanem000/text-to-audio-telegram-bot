# Project Technical — Architecture, Harness Engineering & Hosting Guide

> Technical reference explaining the architecture, Harness Engineering principles, local vs cloud execution lifecycles, and 24/7 hosting deployment for this bot.

---

## 1. System Architecture & Tech Stack

```
User Message (English / Persian)
        │
        ▼
┌───────────────────────────────┐
│ Telegram Servers              │
└───────────────┬───────────────┘
                │
    ┌───────────┴───────────┐
    │ CLOUD (Render)        │ LOCAL (Dev)
    │ Webhook POST          │ Long Polling
    │ → /webhook endpoint   │ → bot.start()
    └───────────┬───────────┘
                │
                ▼
┌───────────────────────────────┐
│ grammY Bot (src/bot.ts)       │
└───────────────┬───────────────┘
                │
                ├───▶ [src/validator.ts] ──▶ Auto-detects English (en) vs Persian (fa)
                │
                ├───▶ [Voice Preference] ──▶ User selected: 👨 Male / 👩 Female
                │
                ├───▶ [src/tts.ts]       ──▶ Edge Neural TTS (with Google TTS fallback)
                │
                ▼
┌───────────────────────────────┐
│ sendVoice (Telegram API)      │  ← In-memory Audio Buffer
└───────────────────────────────┘
```

- **Runtime & Language**: Node.js 20+ LTS, TypeScript 5.7 (ESM, strict mode)
- **Framework**: [grammY](https://grammy.dev/) — TypeScript-first Telegram Bot framework
- **TTS Engine**: [Microsoft Edge Neural Voices](https://www.npmjs.com/package/node-edge-tts) (100% Free, zero API keys)
  - 🇬🇧 English: `en-US-GuyNeural` (Male) / `en-US-JennyNeural` (Female)
  - 🇮🇷 Persian: `fa-IR-FaridNeural` (Male) / `fa-IR-DilaraNeural` (Female)
- **Fallback TTS**: [Google Translate TTS API](https://www.npmjs.com/package/google-tts-api) — Auto-activates if Edge TTS fails

---

## 2. Dual-Mode Deployment Architecture

### Webhook Mode (Cloud — Render.com)

When the `RENDER_EXTERNAL_URL` environment variable is set (automatically provided by Render):

1. Bot registers a Telegram webhook at `{RENDER_EXTERNAL_URL}/webhook` via `bot.api.setWebhook()`
2. Telegram sends HTTPS POST requests to this URL whenever a user messages the bot
3. The POST triggers grammY's `webhookCallback()` handler, which processes the update
4. Render's free tier wakes up on-demand when Telegram POSTs — no continuous polling needed

**Advantages**: No idle CPU usage, instant wake-up on incoming messages, compatible with Render's free tier sleep policy.

### Long Polling Mode (Local Development)

When no `RENDER_EXTERNAL_URL` exists:

1. Bot deletes any existing webhook via `bot.api.deleteWebhook()`
2. Starts standard `bot.start()` loop which calls Telegram's `getUpdates` endpoint
3. Processes updates as they arrive

**Advantages**: No tunnel/ngrok needed for local dev, simple `npm run dev` to start.

### Why Not Long Polling on Render?

Render's free tier puts web services to sleep after 15 minutes of inactivity. With Long Polling, the bot process would go to sleep and stop polling Telegram. Webhooks solve this because Telegram's incoming POST request wakes the service up on-demand.

---

## 3. Execution Lifecycle: Local vs. Cloud

### ❓ Why the Bot Stops When You Turn Off Your PC
1. **GitHub is only code storage** (like Google Drive for code). Pushing code to GitHub saves and tracks your files, but GitHub does **not** run your bot process.
2. When testing locally, the bot runs directly on your computer. When you turn off your PC or close the terminal, the process terminates.

### ☁️ Making the Bot Work 24/7
A computer somewhere in the world **must** be running the code. [Render.com](https://dashboard.render.com/) provides a free cloud server that stays online 24/7.

#### Setup Steps:
1. Open [dashboard.render.com](https://dashboard.render.com/) and sign in with GitHub.
2. Click **New +** → select **Web Service**.
3. Select your repository: **`text-to-audio-telegram-bot`**.
4. Render auto-detects the Dockerfile — no build/start commands needed.
5. Under **Environment Variables**, add: `TELEGRAM_BOT_TOKEN` = `your_token_from_botfather`
6. Select **Free** instance type → Click **Deploy web service**.

> **Result**: Once Render shows green **"Live"** status, the bot runs 24/7 via Webhooks.

---

## 4. Harness Engineering Principles Applied

### 🔧 Tip 1 — You Make the Decisions; the Agent Does the Typing
All architectural choices are documented and reflected with comments in source files.

### 📝 Tip 2 — Write Detailed Docs and Cover Everything
- `project_description.md` → Architecture, flow, and specs
- `state.md` → Live state, decisions, dependencies
- `tasks.md` → Actionable checklist
- `project_technical.md` → This technical & hosting reference
- `ai_cicd_guide.md` → Automated CI/CD & PR review guide
- `feature_workflow.md` → PR-based feature development guide
- `copilot_pr_review_guide.md` → Copilot PR review setup
- `ai_starter_prompt.md` → Reusable harness bootstrap template
- `summary.md` → Session history & build journey

### 🔗 Tip 3 — Point Docs at Live Code, Don't Describe It
- Bot handlers & menus → `src/bot.ts`
- TTS synthesis logic → `src/tts.ts`
- Bilingual validator → `src/validator.ts`
- Entry point coordinator → `src/index.ts`

### 📏 Tip 4 — Keep the Main Coordinator Under 100 Lines
`AGENTS.md` is strictly under 100 lines acting as the project router.

### 👁️ Tip 13 — Define 'Done' as Something You Can See
Every task has an observable test in `tests/test-pipeline.ts` and live Telegram responses.

### 🏗️ Tip 14 — Implement by Logical Units, Not List Order
Implementation order: `config.ts` → `validator.ts` → `tts.ts` → `bot.ts` → `index.ts`

### 🔄 Tip 15 — One Item, One Fresh Chat
Each feature developed in its own branch and PR via `documentation/feature_workflow.md`.

### 📊 Tip 26 — Schedule Reviewer Agents
Copilot code review enabled via `.github/copilot-instructions.md` with project-specific rules.
