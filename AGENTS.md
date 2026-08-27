# AI Agent Guidelines & Architecture Router

> **Harness Engineering Tip 4**: This coordinator file is kept strictly under 100 lines. It routes agents to relevant modules and rules.

## Project Overview
TypeScript-based Telegram Bot converting incoming English text into spoken audio voice messages using grammY and free Google TTS API via Long Polling.

## Key Modules & Source of Truth
- Entry Point: `src/index.ts` (Thin coordinator, starts long polling)
- Bot Handlers: `src/bot.ts` (Commands & text-to-voice routing)
- TTS Engine: `src/tts.ts` (100% free speech synthesis)
- Validator: `src/validator.ts` (English & character limit validation)
- Config: `src/config.ts` (Environment variable validation)

## Documentation Harness
- Project Description: `documentation/project_description.md`
- Dynamic State Tracker: `documentation/state.md`
- Tasks Checklist: `documentation/tasks.md`
- Technical Principles: `documentation/project_technical.md`
- CI/CD Guide: `documentation/ai_cicd_guide.md`

## Golden Rules
1. Never fix bugs quietly by hand; update harness rules and docs.
2. All tools and APIs used must be **100% free**.
3. Validate all user input before processing (English only, <= 1000 chars).
4. Run `npm run typecheck` to verify TypeScript types before committing.
