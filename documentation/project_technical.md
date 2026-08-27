# Project Technical — Architecture, Harness Engineering & Hosting Guide

> Technical reference explaining the architecture, Harness Engineering principles, local vs cloud execution lifecycles, and 24/7 hosting deployment for this bot.

---

## 1. System Architecture & Tech Stack

```
User Message (English / Persian)
        │
        ▼
┌───────────────────────────────┐
│ grammY Bot (src/bot.ts)       │  ← Telegram Bot API Long Polling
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
- **Framework**: grammY
- **TTS Engine**: Microsoft Edge Neural Voices (100% Free, zero API keys)
  - 🇬🇧 English: `en-US-GuyNeural` (Male) / `en-US-JennyNeural` (Female)
  - 🇮🇷 Persian: `fa-IR-FaridNeural` (Male) / `fa-IR-DilaraNeural` (Female)

---

## 2. Execution Lifecycle: Local Execution vs. 24/7 Cloud Hosting

### ❓ Why the Bot Stops When You Turn Off Your PC
1. **GitHub is only code storage** (like Google Drive for code). Pushing code to GitHub saves and tracks your files, but GitHub does **not** run your bot process.
2. When testing locally, the bot runs directly on your computer. When you turn off your PC or close the terminal, the process terminates, leaving Telegram with no running server to connect to.

---

### ☁️ Making the Bot Work 24/7 (Even When PC Is Turned Off)
A computer somewhere in the world **must** be running the code. That is why we use **[Render.com](https://dashboard.render.com/)** (or similar free cloud hosting platforms), which provide a cloud server that stays online 24/7 for free.

#### 2-Minute Step-by-Step Setup:
1. Open **[dashboard.render.com](https://dashboard.render.com/)** on any browser (PC or phone) and sign in with GitHub.
2. Click **New +** $\rightarrow$ select **Background Worker** (or Web Service).
3. Select your repository: **`text-to-audio-telegram-bot`**.
4. In the settings:
   - **Build Command**: `npm install && npm run build`
   - **Start Command**: `npm run start`
5. Under **Environment Variables**, click **Add Environment Variable**:
   - **Key**: `TELEGRAM_BOT_TOKEN`
   - **Value**: `your_telegram_bot_token_here` (Copy from @BotFather)
6. Click **Create Background Worker** (or **Deploy**).

> **Result**: Once Render finishes deploying (green **"Live"** status), **Render's servers will run your bot 24/7 for free**. You can turn off your PC, and the bot will continue responding on your phone anytime!

---

## 3. Harness Engineering Principles Applied

### 🔧 Tip 1 — You Make the Decisions; the Agent Does the Typing
All architectural choices (Edge Neural TTS, dual-engine fallback, Render 24/7 cloud hosting, bilingual auto-detection) are supervisor-guided and documented.

### 📝 Tip 2 — Write Detailed Docs and Cover Everything
- `project_description.md` $\rightarrow$ Architecture, flow, and specs
- `state.md` $\rightarrow$ Live state, decisions, dependencies
- `tasks.md` $\rightarrow$ Actionable checklist
- `project_technical.md` $\rightarrow$ This technical & hosting reference
- `ai_cicd_guide.md` $\rightarrow$ Automated CI/CD & PR review guide
- `summary.md` $\rightarrow$ Session history & build journey

### 🔗 Tip 3 — Point Docs at Live Code, Don't Describe It
- Bot handlers & menus $\rightarrow$ [`src/bot.ts`](file:///c:/dev/projects/personal%20projects/text-to-audio-telegram-bot/src/bot.ts)
- TTS synthesis logic $\rightarrow$ [`src/tts.ts`](file:///c:/dev/projects/personal%20projects/text-to-audio-telegram-bot/src/tts.ts)
- Bilingual validator $\rightarrow$ [`src/validator.ts`](file:///c:/dev/projects/personal%20projects/text-to-audio-telegram-bot/src/validator.ts)
- Entry point coordinator $\rightarrow$ [`src/index.ts`](file:///c:/dev/projects/personal%20projects/text-to-audio-telegram-bot/src/index.ts)

### 📏 Tip 4 — Keep the Main Coordinator Under 100 Lines
`AGENTS.md` is strictly under 100 lines acting as the project router.

### 👁️ Tip 13 — Define 'Done' as Something You Can See
Every task has an observable test in `tests/test-pipeline.ts` and live Telegram responses.

### 🏗️ Tip 14 — Implement by Logical Units, Not List Order
Implementation order:
1. `src/config.ts` $\rightarrow$ 2. `src/validator.ts` $\rightarrow$ 3. `src/tts.ts` $\rightarrow$ 4. `src/bot.ts` $\rightarrow$ 5. `src/index.ts`
