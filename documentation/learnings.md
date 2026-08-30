# Learnings — Reusable Discoveries & Edge Cases

> **Harness Tip 7**: Make the harness smarter with every repetition. Log edge cases, surprising behaviors, and reusable patterns here.

---

## Render Free Tier

- **Idle Sleep**: Render free web services go to sleep after 15 minutes of no incoming HTTP traffic. Long Polling bots connect *outward* to Telegram, which Render doesn't count as incoming traffic. Solution: Use Webhook mode so Telegram POSTs *to* Render.
- **`RENDER_EXTERNAL_URL`**: Render automatically sets this env var to the service's public URL. Use it to detect cloud vs local environment.
- **Docker Auto-Detection**: If Render finds a `Dockerfile` in the repo root, it uses Docker mode automatically. No build/start command fields are shown — they're defined in the Dockerfile.

## Telegram Bot API

- **Single Polling Constraint**: Telegram only allows one active `getUpdates` connection per bot token. If Render starts polling while local dev is also polling, local receives `409 Conflict: terminated by other getUpdates request`.
- **Webhook + Polling Conflict**: Must call `bot.api.deleteWebhook()` before starting Long Polling locally. Otherwise Telegram continues sending updates to the webhook URL instead of the polling client.

## Edge TTS

- **Temp File Requirement**: `node-edge-tts` writes to a temp file before producing a buffer. Ensure `./temp` directory exists or is created at runtime.
- **No API Key Needed**: Edge TTS uses the same endpoint as Microsoft Edge's Read Aloud feature. No Azure subscription or API key required.

## Git Security

- **GitHub Secret Scanning**: GitHub automatically detects tokens (like `8824551423:AAG...`) in committed files — including markdown documentation. Never commit real tokens even in docs. Use placeholders like `your_telegram_bot_token_here`.
- **Purging from History**: `git filter-branch` or `git filter-repo` is required to remove secrets from past commits. A simple `git rm` only removes from the current tree, not history.
