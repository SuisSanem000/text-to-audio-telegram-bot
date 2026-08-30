# AI Agent Guidelines & Architecture Router

> **Harness Engineering Tip 4**: This coordinator file is kept strictly under 100 lines. It routes agents to relevant modules and rules.

## Project Overview
TypeScript-based Telegram Bot converting incoming English and Persian text into spoken audio voice messages using grammY and free Microsoft Edge Neural TTS. Supports dual-mode deployment: Webhook (cloud/Render) and Long Polling (local dev).

## Key Modules & Source of Truth
- Entry Point: `src/index.ts` (Dual-mode: Webhook + Long Polling coordinator)
- Bot Handlers: `src/bot.ts` (Commands, inline buttons & text-to-voice routing)
- TTS Engine: `src/tts.ts` (Edge Neural TTS primary, Google TTS fallback)
- Validator: `src/validator.ts` (Bilingual English/Persian detection & character limits)
- Config: `src/config.ts` (Environment variable validation)

## Documentation Harness
- AI Starter Prompt: `documentation/ai_starter_prompt.md`
- Feature Workflow: `documentation/feature_workflow.md`
- Copilot PR Guide: `documentation/copilot_pr_review_guide.md`
- Project Description: `documentation/project_description.md`
- Dynamic State Tracker: `documentation/state.md`
- Tasks Checklist: `documentation/tasks.md`
- Technical Principles: `documentation/project_technical.md`
- CI/CD Guide: `documentation/ai_cicd_guide.md`
- Harness Reference: `documentation/harness.md`

## Deployment & CI
- Dockerfile: Multi-stage Alpine container for Render.com
- render.yaml: Blueprint for Render free web service
- `.github/workflows/ci.yml`: Typecheck + build on every push/PR
- `.github/copilot-instructions.md`: Custom Copilot PR review rules

## Golden Rules
1. Never fix bugs quietly by hand; update harness rules and docs.
2. All tools and APIs used must be **100% free**.
3. Validate all user input before processing (English + Persian, ≤ 1000 chars).
4. Run `npm run typecheck` before committing.
5. Every feature ships in its own PR via `documentation/feature_workflow.md`.
6. Always update `state.md` and `tasks.md` when architecture changes.
