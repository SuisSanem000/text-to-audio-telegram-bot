# Project Technical — Harness Engineering Principles Guide

> This document explains **how and why** each Harness Engineering principle is applied in this project. It serves as the technical reference for the methodology governing our build process.

---

## What Is Harness Engineering?

A **harness** is the structured, controlled environment built *around* your AI agent. Instead of the engineer writing code line-by-line, the engineer designs the environment (documentation, tools, rules) and the agent executes within those guardrails.

Our harness consists of:

| Component        | Implementation in This Project                                   |
| ---------------- | ---------------------------------------------------------------- |
| **MD Files**     | `documentation/` folder — state, tasks, description, this file   |
| **Tools**        | `tsx` (TS runner), `npm` (package manager), `git` (version control) |
| **MCP**          | Not used — project is minimal, 2-hour scope                      |

---

## Principles Applied (Step by Step)

### 🔧 Tip 1 — You Make the Decisions; the Agent Does the Typing

**What it means**: The engineer is the architect. The agent is the builder. Never let the agent make design choices autonomously.

**How we apply it**:
- All architectural decisions (grammY, edge-tts, long polling, modular structure) are documented in `state.md` **before** any code is written.
- The agent implements code that matches these pre-approved decisions.
- **In code**: Every source file will include a header comment like:
  ```typescript
  // Harness: Decision made in state.md — uses edge-tts for free TTS (Tip 1)
  ```

**Why it matters here**: With a 2-hour deadline, we can't afford the agent wandering off to try Telegraf or google-tts-api. Decisions are locked.

---

### 📝 Tip 2 — Write Detailed Docs and Cover Everything

**What it means**: Maintain separate, cross-linked markdown files covering architecture, logic, patterns, and technologies. Include concrete examples.

**How we apply it**:
- Four documentation files, each with a distinct responsibility:
  - `project_description.md` → Static architecture & intent
  - `state.md` → Dynamic state & decisions
  - `tasks.md` → Actionable progress tracker
  - `project_technical.md` → This file (methodology reference)
- Each doc cross-references the others where relevant.

**Why it matters here**: These docs are the agent's "memory" across chat sessions. Without them, each session starts from zero.

---

### 🔗 Tip 3 — Point Docs at Live Code, Don't Describe It

**What it means**: Don't write paragraphs explaining code behavior. Point to the file. The code is truth.

**How we apply it**:
- `state.md` has a **File Index** section that maps each module to its source file.
- Example: "TTS logic → See `src/tts.ts`" instead of explaining the TTS implementation in prose.

**Why it matters here**: Prevents documentation drift. When `tts.ts` changes, we don't need to update two places.

---

### 📏 Tip 4 — Keep the Main Coordinator Under 100 Lines

**What it means**: Your entry point / main config file is a thin router — no business logic.

**How we apply it**:
- `src/index.ts` will be under 20 lines. It imports modules and starts the bot. Nothing else.
- Business logic lives in `bot.ts`, `tts.ts`, `validator.ts`, and `config.ts`.

**Why it matters here**: A bloated entry point is hard to debug under time pressure.

---

### 🗂️ Tip 6 — Track Tech Debt in Its Own File

**What it means**: Log intentional compromises separately. Don't let hacks contaminate your standards.

**How we apply it**:
- If any shortcuts are taken (e.g., skipping error retry logic, hardcoding a voice name), they go into `documentation/tech-debt.md`.
- This file is created **only when needed** — no empty placeholders.

**Why it matters here**: In a 2-hour build, compromises are inevitable. Logging them means we can fix them later without forgetting.

---

### 🔄 Tip 7 — Make the Harness Smarter with Every Repetition

**What it means**: Maintain a `learnings.md` file. Capture discoveries and edge cases. Update the harness.

**How we apply it**:
- `documentation/learnings.md` is created during development whenever we discover something unexpected.
- Example: "edge-tts requires `--codec` flag for OGG output" → add to learnings, update `tts.ts` comment.

**Why it matters here**: Future sessions (or future projects) benefit from captured knowledge.

---

### 🧠 Tip 8 — Never Compact Your Chat (One Task, One Chat)

**What it means**: Keep chats short and focused. Long sessions cause context loss via summarization.

**How we apply it**:
- Each task from `tasks.md` is a focused unit of work.
- If the chat gets long, we open a new session, point it at the docs, and continue from the last checked-off task.

**Why it matters here**: With multiple modules to build in 2 hours, losing context mid-build would be fatal.

---

### 📋 Tip 12 — Build the Spec Together with the Agent

**What it means**: The spec isn't handed down — it's collaboratively built, with the agent interviewing for gaps.

**How we apply it**:
- `tasks.md` is the spec. It was created collaboratively in Phase 1 (this phase).
- Each task has checkable progress boxes and observable validation criteria.

**Why it matters here**: A spec built together catches gaps early — before we're 90 minutes in and realize we forgot input validation.

---

### 👁️ Tip 13 — Define 'Done' as Something You Can See

**What it means**: Every task must have a visible, testable outcome. "Done" is not a feeling.

**How we apply it**:
- Every task in `tasks.md` has a `✅ Done when:` line with a concrete, observable criterion.
- Examples:
  - "Bot replies with playable voice message"
  - "`tsc --noEmit` passes with no errors"
  - "Bot doesn't crash on unexpected errors"

**Why it matters here**: Under time pressure, it's tempting to call something "done" prematurely. Observable criteria prevent this.

---

### 🏗️ Tip 14 — Implement by Logical Units, Not List Order

**What it means**: Build in dependency order. Shared/foundation modules first, then consumers.

**How we apply it**:
- Execution order: `config.ts` → `validator.ts` → `tts.ts` → `bot.ts` → `index.ts`
- NOT the order they appear in the task list.
- Each module is self-contained and testable in isolation before integration.

**Why it matters here**: Building `bot.ts` before `tts.ts` exists would mean writing untestable code.

---

### 🛑 Tip 15 — One Item, One Fresh Chat

**What it means**: Open chat → read docs → implement one spec item → update docs → commit → close chat → repeat.

**How we apply it**:
- Each module implementation is a focused unit.
- After completing a module, we update `state.md` (mark files as ✅) and `tasks.md` (check boxes).

---

### 🚧 Tip 16 — Give the Agent a Handbrake: `blocked.md`

**What it means**: If the agent hits an unresolvable external blocker, it must write to `blocked.md` and halt.

**How we apply it**:
- If edge-tts service is down, BotFather is unreachable, or npm registry fails → create `documentation/blocked.md` with the problem description.
- Work stops. Engineer resolves. File is cleared. Work resumes.

**Why it matters here**: The agent guessing around a blocker wastes the entire 2-hour budget.

---

### ↩️ Tip 18 — Recover with Git Reset, Never by Hand

**What it means**: If an implementation fails, `git reset --hard` to clean state. Fix the spec/harness. Re-run.

**How we apply it**:
- After each successful module, we commit. This creates a safe rollback point.
- If the next module fails badly, we reset to the last commit, adjust docs, and retry.

**Why it matters here**: Manual patching of broken code compounds errors under time pressure.

---

### 📊 Tip 10 — Demand Detailed Commit Messages

**What it means**: Every commit has a comprehensive message so future agents can reconstruct decisions from git history.

**How we apply it**:
- Commit format:
  ```
  feat(module): Short description

  - What was implemented
  - Key decisions made
  - What was tested
  - Harness docs updated: state.md, tasks.md
  ```

**Why it matters here**: If we need to debug later, git log is the first thing we read.

---

## Principles NOT Used (and Why)

| Principle                       | Why Skipped                                                      |
| ------------------------------- | ---------------------------------------------------------------- |
| Tip 5 (Ingest external knowledge) | No external context needed — bot is self-contained              |
| Tip 9 (Spawn helper subagents) | Project is too small for parallel research                       |
| Tip 11 (Fix legacy bugs)        | No legacy code — greenfield project                             |
| Tip 17 (Automate the loop)      | 2-hour scope, manual execution is faster                        |
| Tip 19-22 (Loop engineering)    | No automated loops — single-session manual build                |
| Tip 23 (Climb one level)        | We're at chat-with-agent level, appropriate for this scope      |
| Tip 24-25 (Live logs, pixel diff) | No frontend, no browser — backend bot only                    |
| Tip 26 (Reviewer agents)        | Solo project, no team, 2-hour scope                             |
| Tip 27-29 (Multi-agent orchestration) | Solo project, single agent is sufficient                  |

---

## Quick Reference Card

```
┌─────────────────────────────────────────────────┐
│           HARNESS ENGINEERING QUICK REF          │
├─────────────────────────────────────────────────┤
│ Before coding  → Read state.md + tasks.md       │
│ Making a choice → Document in state.md first    │
│ Writing code   → Add Tip reference in comments  │
│ Found a bug    → Update harness, don't hand-fix │
│ Hit a blocker  → Write blocked.md, STOP         │
│ Finished a unit → Update state.md + tasks.md    │
│ Learned something → Add to learnings.md         │
│ Made a compromise → Add to tech-debt.md         │
│ Failed badly   → git reset --hard, fix spec     │
│ After each unit → Commit with detailed message  │
└─────────────────────────────────────────────────┘
```
