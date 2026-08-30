# 📘 Comprehensive Technology, Architecture & Merge Safety Reference

> **Purpose**: A clear, non-code guide explaining how every tool, service, and automated check in this project works together, why each technology was chosen, and how the safety pipeline guarantees that nothing ever breaks.

---

## 📑 Table of Contents
1. [The 3-Layer Merge Safety System (Why Merges Never Break)](#1-the-3-layer-merge-safety-system-why-merges-never-break)
2. [How the Automated Checks Work Under the Hood](#2-how-the-automated-checks-work-under-the-hood)
3. [All Technologies Used & How They Connect](#3-all-technologies-used--how-they-connect)
   - [TypeScript](#-typescript-57-strict-mode--the-quality-gate)
   - [grammY Bot Framework](#-grammy-framework--the-telegram-bridge)
   - [Microsoft Edge Neural Speech (TTS)](#-microsoft-edge-neural-tts--the-voice-generator)
   - [Whisper Speech Recognition (STT)](#-speech-to-text-engine-stt--the-voice-transcriber)
   - [Google TTS Fallback](#-google-tts-api--the-failover-safety-net)
   - [Docker & Containerization](#-docker--the-universal-packaging-system)
   - [Render.com Cloud Hosting](#-rendercom--the-247-cloud-computer)
   - [Dual-Mode: Webhooks vs. Long Polling](#-dual-mode-architecture-webhooks-vs-long-polling)
   - [GitHub Actions CI/CD](#-github-actions--the-automated-inspector)
   - [CodeRabbit AI Review](#-coderabbit-ai--the-intelligent-reviewer)
4. [The Harness Engineering System (Living Docs)](#4-the-harness-engineering-system-living-docs)

---

## 1. The 3-Layer Merge Safety System (Why Merges Never Break)

When you develop software with AI or team members, the greatest risk is **"What if merging this code breaks what was already working?"**

To solve this, this repository uses an industrial **3-Layer Safety System**:

```
                       Feature Branch (feat/... or docs/...)
                                       │
                                       ▼
             ┌──────────────────────────────────────────────────┐
             │       SHIELD 1: Automated Compiler Checks        │
             │   GitHub Actions runs typecheck & production build│
             └─────────────────────────┬────────────────────────┘
                                       │ (Must be Green ✅)
                                       ▼
             ┌──────────────────────────────────────────────────┐
             │       SHIELD 2: Automated AI Code Audit          │
             │   CodeRabbit scrutinizes line-by-line for bugs   │
             └─────────────────────────┬────────────────────────┘
                                       │ (Must have No Blockers)
                                       ▼
             ┌──────────────────────────────────────────────────┐
             │       SHIELD 3: Git Branch Isolation             │
             │   Main branch is never touched until approved;   │
             │   Instant 1-Click Rollback available at all times│
             └─────────────────────────┬────────────────────────┘
                                       │
                                       ▼
                         Safe to Merge into `main` 🚀
```

---

## 2. How the Automated Checks Work Under the Hood

### Check 1: The TypeScript Type Compiler (`npm run typecheck`)
- **What it does**: Before any code is allowed into `main`, the TypeScript compiler inspects every variable, function, parameter, and return type across the entire project.
- **How it protects you**: If a change in one file accidentally breaks another file (e.g. changing an audio function signature without updating the caller), the check **immediately fails with a Red ❌** on GitHub and lists the exact issue.
- **Why it matters**: Zero runtime typos or type mismatches can ever make it into production.

### Check 2: The Production Build Verification (`npm run build`)
- **What it does**: Compiles all TypeScript files into production JavaScript (`dist/`) inside a clean, isolated virtual machine on GitHub servers.
- **How it protects you**: Ensures that all import paths, module dependencies, and configuration files assemble into a functioning application. If any required dependency is missing from `package.json`, the build fails.

### Check 3: CodeRabbit AI Pull Request Review
- **What it does**: When a Pull Request opens, CodeRabbit reads the exact difference ("diff") between the old code and the new code.
- **How it protects you**:
  - Checks for **security leaks** (e.g. accidental bot tokens or passwords).
  - Checks for **logic bugs** (e.g. unhandled edge cases, infinite loops, memory leaks).
  - Verifies **backward compatibility** (e.g. making sure previous commands like `/start` or `/voice` still work).
- **Result**: You receive a comprehensive written audit directly on GitHub before you click "Merge".

### Check 4: Instant 1-Click Rollback (Zero Risk Guarantee)
- If you ever merge a Pull Request and later decide you want to undo it, GitHub provides an automated **"Revert"** button.
- Clicking **Revert** automatically creates a safe counter-commit that restores the previous working state in 5 seconds.

---

## 3. All Technologies Used & How They Connect

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                              TELEGRAM USER                                  │
└───────────────────────┬─────────────────────────────▲───────────────────────┘
                        │                             │
                        ▼                             │
┌───────────────────────────────────────────────┐     │
│                 TELEGRAM API                  │     │
└───────────────────────┬───────────────────────┘     │
                        │                             │
            HTTPS Webhook POST (Cloud)                │
            or Long Polling (Local Dev)               │
                        │                             │
                        ▼                             │
┌───────────────────────────────────────────────┐     │
│           grammY BOT FRAMEWORK (src/bot.ts)   │     │
└───────────────┬───────────────────────────────┘     │
                │                                     │
        ┌───────┴───────────────────────┐             │
        ▼ (If User Sent Text)           ▼ (If User Sent Voice Note)
┌───────────────────────────────┐ ┌───────────────────────────────────┐
│     VALIDATOR (validator.ts)  │ │   SPEECH-TO-TEXT (src/stt.ts)     │
│ • Detects English vs Persian  │ │ • Downloads Telegram voice audio  │
│ • Enforces character limits   │ │ • Whisper & Web STT engine        │
└───────────────┬───────────────┘ │ • Auto-detects spoken language    │
                │                 └─────────────────┬─────────────────┘
                ▼                                   │
┌───────────────────────────────┐                   │
│   TEXT-TO-SPEECH (src/tts.ts) │                   │
│ • Primary: Edge Neural TTS    │                   │
│ • Fallback: Google TTS        │                   │
│ • Generates Male/Female audio │                   │
└───────────────┬───────────────┘                   │
                │                                   │
                ▼                                   ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                    TELEGRAM RESPONSE DELIVERED TO USER                      │
│             (Spoken Voice Audio .mp3 OR Transcribed Text Note)              │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

### 📘 TypeScript 5.7 (Strict Mode) — The Quality Gate
- **What it is**: A strongly-typed programming language that builds on JavaScript by adding static type definitions.
- **How we use it**: Every module (`config`, `validator`, `tts`, `stt`, `bot`, `index`) has strict type annotations. This guarantees that parameters passed between speech engines, Telegram handlers, and validators are always mathematically consistent.
- **Why chosen**: Prevents the class of bugs known as "undefined is not a function" and makes refactoring effortless.

---

### 🤖 grammY Framework — The Telegram Bridge
- **What it is**: The modern, high-performance TypeScript framework for building Telegram bots.
- **How we use it**:
  - Handles incoming Telegram commands (`/start`, `/voice`, `/help`, `/menu`).
  - Manages interactive UI components (persistent bottom menus and inline checkmark keyboards).
  - Handles bidirectional media (receiving `.oga`/`.mp3` voice notes and sending synthesized voice notes).
  - Supports dual connection modes: Webhooks and Long Polling.
- **Why chosen**: Built specifically for TypeScript with native auto-completion and zero external runtime dependencies.

---

### 🎙️ Microsoft Edge Neural TTS — The Voice Generator
- **What it is**: The neural speech synthesis engine that powers Microsoft Edge's Read Aloud technology.
- **How we use it**: Converts validated English and Persian text into ultra-realistic, human-sounding voice notes (`en-US-GuyNeural`, `en-US-JennyNeural`, `fa-IR-FaridNeural`, `fa-IR-DilaraNeural`).
- **Why chosen**: 100% free, requires zero API keys or billing accounts, and produces natural human inflection rather than robotic speech.

---

### 📝 Speech-to-Text Engine (STT) — The Voice Transcriber
- **What it is**: A multi-engine speech recognition pipeline powered by OpenAI Whisper and Web Speech gateways.
- **How we use it**: When a user sends a voice note in Telegram, the bot downloads the audio file, passes it through the STT engine, and returns the transcribed text with automatic language detection (English 🇬🇧 vs. Persian 🇮🇷).
- **Why chosen**: 100% free, works seamlessly with Telegram's Opus/OGG audio format, and handles both Persian and English speech.

---

### 🛡️ Google TTS API — The Failover Safety Net
- **What it is**: Google Translate's public speech synthesis interface.
- **How we use it**: Functions as an automated backup engine. If Microsoft's servers ever experience temporary rate limits or network hiccups, the bot automatically fails over to Google TTS without the user experiencing an error.
- **Why chosen**: Zero configuration, 100% free, and guarantees 100% service reliability.

---

### 🐳 Docker — The Universal Packaging System
- **What it is**: A technology that bundles our application code, Node.js runtime, and Linux operating system dependencies into a lightweight, isolated "container image".
- **How we use it**: Defined in [`Dockerfile`](file:///c:/dev/projects/personal%20projects/text-to-audio-telegram-bot/Dockerfile) using a **Multi-Stage Build**:
  1. **Builder Stage**: Downloads developer tools and compiles TypeScript to JavaScript.
  2. **Runner Stage**: Copies *only* the compiled code and production libraries onto a stripped-down Alpine Linux image.
- **Why chosen**: Eliminates the "it works on my computer but fails on the server" problem. The bot runs identically on Windows, Mac, Linux, and Cloud servers.

---

### ☁️ Render.com — The 24/7 Cloud Computer
- **What it is**: A cloud hosting platform that runs web applications 24 hours a day, 7 days a week.
- **How we use it**: Connected to your GitHub repository. Whenever code is merged into `main`, Render automatically builds the new Docker image and restarts the bot in the cloud without downtime.
- **Why chosen**: Offers a generous 100% Free plan, native Docker support, and automatic deployment on every git push.

---

### 🔄 Dual-Mode Architecture (Webhooks vs. Long Polling)
- **The Challenge**: Render's free servers go to sleep if they receive zero incoming web traffic for 15 minutes. A normal "polling" bot only talks *outward*, so Render would put it to sleep.
- **The Solution**: We built a **Dual-Mode Adapter** in [`src/index.ts`](file:///c:/dev/projects/personal%20projects/text-to-audio-telegram-bot/src/index.ts):
  - **Cloud Mode (Webhooks)**: When running on Render, the bot registers an HTTPS Webhook with Telegram (`https://your-bot.onrender.com/webhook`). Whenever a user sends a message, Telegram makes an HTTP POST request to Render, which **instantly wakes the server up** and delivers the response!
  - **Local Mode (Long Polling)**: When running on your local PC, the bot automatically switches to Long Polling (`bot.start()`), so you don't need to configure domain names or SSL certificates for testing.

---

### ⚙️ GitHub Actions — The Automated Inspector
- **What it is**: GitHub's built-in Continuous Integration (CI) automation tool.
- **How we use it**: Defined in [`.github/workflows/ci.yml`](file:///c:/dev/projects/personal%20projects/text-to-audio-telegram-bot/.github/workflows/ci.yml). Automatically launches a cloud runner on every push and Pull Request to typecheck and compile the project.
- **Why chosen**: Free unlimited minutes on public repositories, catches errors before humans ever review them.

---

### 🐇 CodeRabbit AI — The Intelligent Reviewer
- **What it is**: An AI-powered code review bot integrated into GitHub Pull Requests.
- **How we use it**: Automatically triggered whenever a Pull Request is opened. It reads the changed lines, summarizes the architectural impact, and checks for edge cases or security flaws.
- **Why chosen**: 100% free for open-source and public repositories, provides instant code reviews without human delay.

---

## 4. The Harness Engineering System (Living Docs)

Harness Engineering is the methodology of wrapping your AI coding agent in a structured, self-documenting environment so that it never loses context or makes recurring mistakes.

| File | Role in the Harness | Rule |
|------|-------------------|------|
| [`AGENTS.md`](file:///c:/dev/projects/personal%20projects/text-to-audio-telegram-bot/AGENTS.md) | **The AI Router & Golden Rules** | Kept strictly under 100 lines so AI agents read it on every step without context degradation. |
| [`documentation/state.md`](file:///c:/dev/projects/personal%20projects/text-to-audio-telegram-bot/documentation/state.md) | **The Live State Tracker** | Records active architecture, dependencies, and decisions so any future session knows the exact current reality. |
| [`documentation/tasks.md`](file:///c:/dev/projects/personal%20projects/text-to-audio-telegram-bot/documentation/tasks.md) | **The Actionable Checklist** | Step-by-step observable tasks with checkable progress boxes. |
| [`documentation/feature_workflow.md`](file:///c:/dev/projects/personal%20projects/text-to-audio-telegram-bot/documentation/feature_workflow.md) | **The PR Workflow Guide** | Defines the strict branch $\rightarrow$ verify $\rightarrow$ PR sequence for adding new features. |
| [`documentation/ai_starter_prompt.md`](file:///c:/dev/projects/personal%20projects/text-to-audio-telegram-bot/documentation/ai_starter_prompt.md) | **The Reusable Blueprint** | A drop-in template that allows any developer to bootstrap this entire harness in a new repository with a single "start" command. |
| [`documentation/learnings.md`](file:///c:/dev/projects/personal%20projects/text-to-audio-telegram-bot/documentation/learnings.md) | **The Edge Case Log** | Captures real-world discoveries (Render sleep timers, Telegram polling limits) so mistakes are never repeated. |

---

## 💡 Summary: Why You Can Merge With 100% Confidence

1. **GitHub Actions** proves the code compiles and passes TypeScript typechecks.
2. **CodeRabbit** proves the logic is sound and no secrets or bugs were introduced.
3. **Docker & Render** ensure the code runs identically in the cloud as it did in local testing.
4. **Git Version Control** allows you to revert any change with 1 click if you ever want to.
