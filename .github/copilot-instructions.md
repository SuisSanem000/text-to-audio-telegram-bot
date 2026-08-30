# Copilot Code Review — Custom Instructions

> These instructions are read by GitHub Copilot when reviewing Pull Requests against this repository. They customize what Copilot focuses on during automated reviews.

## Project Context

This is a TypeScript-based Telegram Bot that converts English and Persian text into spoken voice audio using free Neural Text-to-Speech (Microsoft Edge TTS + Google TTS fallback). It uses the grammY framework and is deployed on Render.com's free tier.

## Review Rules

### Architecture & Harness Integrity
- Verify that `AGENTS.md` remains under 100 lines. If a PR pushes it over 100 lines, flag it.
- If a new source file is added under `src/`, confirm it has been referenced in `AGENTS.md` under "Key Modules & Source of Truth".
- Confirm that `documentation/state.md` and `documentation/tasks.md` are updated when architecture or features change.

### Cost Constraint
- All APIs, tools, and services used must be **100% free**. Flag any dependency or API call that requires a paid subscription or API key with usage costs.

### TypeScript Standards
- Code must use TypeScript strict mode (as configured in `tsconfig.json`).
- Flag usage of `any` type — prefer explicit types or `unknown`.
- All modules use ESM imports (`.js` extension in import paths for compiled output).

### Bilingual Support
- If bot messages or error strings are modified, verify they include both English and Persian (فارسی) translations.
- If new Telegram commands are added, verify they are registered in `bot.api.setMyCommands()` in `src/index.ts`.

### Security
- Never allow bot tokens, API keys, or secrets to appear in source code or documentation. They must only exist in `.env` files (which are `.gitignore`d) or as Render environment variables.
- Flag any `console.log` that might leak sensitive data.

### Deployment
- If `src/index.ts` is modified, verify the dual-mode architecture is preserved:
  - Webhook mode when `RENDER_EXTERNAL_URL` is set (cloud)
  - Long Polling mode when running locally (no `RENDER_EXTERNAL_URL`)
- If `Dockerfile` or `render.yaml` is modified, verify the build and start commands are correct.

### Testing
- If core logic in `src/validator.ts`, `src/tts.ts`, or `src/bot.ts` is modified, suggest that corresponding tests in `tests/` are updated.

### Documentation
- If user-facing behavior changes (new commands, changed responses), verify `README.md` is updated.
- Commit messages should follow Conventional Commits format: `feat(scope):`, `fix(scope):`, `docs(scope):`, etc.
