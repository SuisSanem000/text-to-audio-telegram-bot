# Tasks — Implementation Checklist

> **Rule**: Each task is a single, focused unit of work. Execute in **dependency order** (Tip 14), update `state.md`, and verify against observable criteria (Tip 13).

---

## Completed Tasks ✅

### Phase 1: Core Implementation
- [x] **Setup & Environment**: `package.json`, Node.js LTS, TypeScript, `grammy`, `dotenv`, `node-edge-tts`, `google-tts-api`
- [x] **Config Module**: `src/config.ts` loading and validating `TELEGRAM_BOT_TOKEN`
- [x] **Validator Module**: `src/validator.ts` supporting auto-detection of both **English (🇬🇧)** and **Persian (🇮🇷)** characters
- [x] **Multi-Voice TTS Engine Module**: `src/tts.ts` with natural Neural voices:
  - English Male: `en-US-GuyNeural`
  - English Female: `en-US-JennyNeural`
  - Persian Male: `fa-IR-FaridNeural`
  - Persian Female: `fa-IR-DilaraNeural`
- [x] **Bot Handlers & UI**: `src/bot.ts` with:
  - Bilingual `/start` and `/help`
  - `/voice` and `/settings` commands with interactive Inline Keyboard buttons
  - Real-time voice gender switching (👨 Male / 👩 Female)
- [x] **Entry Point**: `src/index.ts` with dual-mode Webhook + Long Polling and graceful shutdown
- [x] **Automated Tests**: `tests/test-pipeline.ts` verifying all 4 neural voice generations and bilingual validation

### Phase 2: Deployment & CI/CD
- [x] **Dockerfile**: Multi-stage Alpine container for production deployment
- [x] **Render.com Blueprint**: `render.yaml` for free web service hosting
- [x] **GitHub Actions CI**: `.github/workflows/ci.yml` with typecheck + build on push/PR
- [x] **Webhook Architecture**: Dual-mode entry point — Webhook for Render cloud, Long Polling for local dev
- [x] **24/7 Cloud Deployment**: Bot running on Render.com free tier

### Phase 3: Documentation & Harness Engineering
- [x] **Reusable AI Starter Prompt**: `documentation/ai_starter_prompt.md` — Drop-in template for bootstrapping harness in any new project
- [x] **Feature Development Workflow**: `documentation/feature_workflow.md` — PR-based guide with worked examples
- [x] **Copilot PR Review Guide**: `documentation/copilot_pr_review_guide.md` — Setup instructions for automatic AI review
- [x] **Copilot Custom Instructions**: `.github/copilot-instructions.md` — Project-specific review rules
- [x] **README Technology Deep-Dive**: Complete rewrite with framework descriptions, links, and rationale
- [x] **Documentation Sync**: Updated `AGENTS.md`, `state.md`, `tasks.md`, `summary.md`, `project_technical.md`
- [x] **Full Harness Documentation**: `README.md`, `project_description.md`, `state.md`, `tasks.md`, `summary.md` all updated

---

## Pending Tasks 🔲

- [ ] **Enable Copilot PR Review**: Follow `documentation/copilot_pr_review_guide.md` to create ruleset in GitHub repo settings (requires manual browser step)
- [ ] **Install CodeRabbit** (optional): 1-click install from GitHub Marketplace for additional AI review coverage
