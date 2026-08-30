# Project State — Dynamic Tracker

> **Rule:** This file is a living document. It MUST be updated with every meaningful change. Prune obsolete decisions. Reflect real-time project state.

## Active Architecture

- **Pattern**: Dual-Mode Bilingual Telegram bot (Webhook for cloud, Long Polling for local)
- **Entry point**: `src/index.ts` — Webhook mode when `RENDER_EXTERNAL_URL` is set, Long Polling otherwise
- **Modules**:
  - `src/bot.ts` — grammY bot instance, commands (`/start`, `/help`, `/voice`, `/settings`), inline buttons & callback routing
  - `src/tts.ts` — Edge TTS neural engine with Google TTS fallback (English & Persian, Male & Female voices)
  - `src/validator.ts` — Input validation & auto language detection (`en` vs `fa`)
  - `src/config.ts` — Environment variable loading & validation (`TELEGRAM_BOT_TOKEN`)
  - `AGENTS.md` — AI coordinator & project router (< 100 lines)
- **Data flow**: Telegram Webhook/Polling → `src/bot.ts` → `src/validator.ts` → `src/tts.ts` → Telegram `ctx.replyWithVoice`

## Deployment Architecture

| Mode | Trigger | How It Works |
|------|---------|-------------|
| **Webhook (Cloud)** | `RENDER_EXTERNAL_URL` env var exists | Telegram POSTs updates to `{RENDER_EXTERNAL_URL}/webhook`. Bot registers webhook on startup via `bot.api.setWebhook()`. Render wakes on-demand. |
| **Long Polling (Local)** | No `RENDER_EXTERNAL_URL` | Bot calls `bot.start()` which polls Telegram's `getUpdates` endpoint. Deletes any existing webhook first. |

## Current Dependencies

| Package | Version | Purpose | Status |
| --- | --- | --- | --- |
| `grammy` | `^1.35.0` | Telegram Bot framework (webhooks + polling) | ✅ Active |
| `node-edge-tts` | `^1.2.10` | Microsoft Edge neural TTS engine (100% Free) | ✅ Active |
| `google-tts-api` | `^2.0.2` | Fallback Free TTS engine | ✅ Active |
| `dotenv` | `^16.4.7` | Env var loading | ✅ Active |
| `tsx` | `^4.19.3` | TypeScript dev runner | ✅ Active |
| `typescript` | `^5.7.3` | TypeScript compiler | ✅ Active |

## Completed Milestones

- [x] Project repository initialized
- [x] Node.js LTS & npm configured
- [x] Core architecture & documentation harness created
- [x] Multi-voice neural speech synthesis (4 voices: en Male/Female, fa Male/Female)
- [x] Persian (🇮🇷 Farsi) language recognition and speech synthesis
- [x] Male (👨) vs Female (👩) voice selection via interactive Telegram inline buttons
- [x] Automated test suite covering bilingual detection and multi-voice generation
- [x] Live bot deployed and verified in Telegram (`@sanem_text2audio_bot`)
- [x] Dual-mode architecture: Webhook (Render cloud) + Long Polling (local dev)
- [x] 24/7 cloud deployment on Render.com free tier
- [x] Dockerfile + render.yaml for containerized deployment
- [x] GitHub Actions CI pipeline (typecheck + build)
- [x] Reusable AI Starter Prompt for bootstrapping harness in new projects
- [x] Feature Development Workflow guide (PR-based best practices)
- [x] GitHub Copilot PR Review setup guide + custom instructions
- [x] README rewritten with technology deep-dive and framework links

## Active Decisions

| Decision | Status | Rationale |
| --- | --- | --- |
| Edge TTS Neural Models | ✅ Final | Ultra-realistic, natural speech for English and Persian — 100% free |
| In-memory Voice Preferences | ✅ Final | Fast, zero-overhead storage for user voice gender selection |
| Automatic Language Detection | ✅ Final | Detects Persian vs English without manual toggling |
| Dual-Engine TTS Architecture | ✅ Final | Edge TTS primary with Google TTS fallback for 100% reliability |
| Webhook Mode for Cloud | ✅ Final | Telegram POSTs to Render URL — wakes instance on-demand, no idle polling |
| Long Polling for Local Dev | ✅ Final | Simple dev experience, no tunnel/ngrok needed |
| PR-Based Feature Development | ✅ Final | Every feature in its own branch/PR for Copilot review and audit trail |

---

## File Index (Source of Truth Pointers)

| File | Purpose | Status |
| --- | --- | --- |
| `README.md` | User-facing docs with tech deep-dive | ✅ Complete |
| `src/index.ts` | Dual-mode entry point (Webhook + Polling) | ✅ Complete |
| `src/bot.ts` | Bot routing, commands & voice buttons | ✅ Complete |
| `src/tts.ts` | Neural TTS synthesis pipeline (Male/Female, En/Fa) | ✅ Complete |
| `src/validator.ts` | Persian & English text & length validation | ✅ Complete |
| `src/config.ts` | Env var validation (`TELEGRAM_BOT_TOKEN`) | ✅ Complete |
| `AGENTS.md` | AI agent coordinator (< 100 lines) | ✅ Complete |
| `.github/copilot-instructions.md` | Custom Copilot PR review rules | ✅ Complete |
| `.github/workflows/ci.yml` | CI pipeline (typecheck + build) | ✅ Complete |
| `Dockerfile` | Multi-stage Alpine container | ✅ Complete |
| `render.yaml` | Render.com deployment blueprint | ✅ Complete |
| `documentation/ai_starter_prompt.md` | Reusable harness bootstrap template | ✅ Complete |
| `documentation/feature_workflow.md` | PR-based feature development guide | ✅ Complete |
| `documentation/copilot_pr_review_guide.md` | Copilot PR review setup instructions | ✅ Complete |
