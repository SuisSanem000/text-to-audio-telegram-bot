# AI Agent Guidelines & Architecture Router

> **Harness Engineering Tip 4**: This coordinator file is kept strictly under 100 lines. It routes agents to relevant modules and rules.

## Project Overview
Bidirectional TypeScript Telegram Bot for Text-to-Audio (TTS) and Audio-to-Text (STT) in English 🇬🇧 and Persian 🇮🇷 using 100% free neural speech engines and dual-mode cloud/local deployment.

## Key Modules & Source of Truth
- Entry Point: `src/index.ts` (Dual-mode: Webhook + Long Polling)
- Bot Handlers: `src/bot.ts` (TTS / STT command & message routing)
- TTS Engine: `src/tts.ts` (Edge Neural TTS primary, Google TTS fallback)
- STT Engine: `src/stt.ts` (100% free Whisper/Wit.ai Speech-to-Text)
- Validator: `src/validator.ts` (English & Persian validation & detection)
- Config: `src/config.ts` (Environment variable validation)

## Documentation Harness
- Tech & Safety Guide: `documentation/technology_and_safety_reference.md`
- AI Starter Prompt: `documentation/ai_starter_prompt.md`
- Feature Workflow: `documentation/feature_workflow.md`
- Copilot & CodeRabbit PR Guide: `documentation/copilot_pr_review_guide.md`
- Project Description: `documentation/project_description.md`
- Dynamic State Tracker: `documentation/state.md`
- Tasks Checklist: `documentation/tasks.md`
- Technical Principles: `documentation/project_technical.md`
- CI/CD Guide: `documentation/ai_cicd_guide.md`

## Golden Rules
1. Never fix bugs quietly by hand; update harness rules and docs.
2. All tools and APIs used must be **100% free**.
3. Validate user input prior to processing.
4. Run `npm run typecheck` before committing.
5. Every feature ships in its own PR following `documentation/feature_workflow.md`.
