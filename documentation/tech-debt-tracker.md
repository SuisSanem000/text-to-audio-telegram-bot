# Tech Debt Tracker — Intentional Compromises

> **Harness Tip 6**: Log intentional compromises and architectural exceptions here. Keeps the main guidelines clean and prevents agents from treating temporary hacks as standard patterns.

---

## Active Tech Debt

| Item | Severity | Description | Mitigation |
|------|----------|-------------|------------|
| In-memory voice preferences | Low | User voice gender selections are stored in a `Map<number, VoiceGender>` that resets on server restart. Users lose their voice preference when Render redeploys. | Acceptable for free tier. If persistence is needed later, use a free database (e.g., Supabase free tier or JSON file on disk). |
| Single-process architecture | Low | Bot runs as a single Node.js process. No clustering or load balancing. | Sufficient for current user volume. grammY supports middleware-based scaling if needed. |
| Temp file TTS workflow | Low | Edge TTS writes audio to a temp file before reading it into a buffer. Creates brief disk I/O overhead. | Acceptable. Temp files are cleaned up after each request. |

---

## Resolved Tech Debt

| Item | Resolution Date | Description | Resolution |
|------|----------------|-------------|------------|
| Token in Git history | 2026-08-27 | Bot token was committed in markdown documentation | Purged from history with `git filter-branch`, force-pushed clean history |
| Long Polling on Render | 2026-08-27 | Render free tier put the bot to sleep after 15 min idle | Switched to Webhook mode — Telegram POSTs wake the instance on-demand |
