# AI-Automated CI/CD, GitHub Actions & PR Review — Study Guide

> Concise, categorized reference for adding AI-powered automation to this Telegram bot project. **All tools listed are free** for public repos or within free-tier limits.

---

## 1. GitHub Actions — Basics

GitHub Actions is a **free** CI/CD platform built into every GitHub repo. It runs automated workflows triggered by events (push, PR, schedule).

### Core Concepts

- **Workflow**: A YAML file in `.github/workflows/` that defines automation steps
- **Trigger**: The event that starts a workflow (`push`, `pull_request`, `schedule`, `workflow_dispatch`)
- **Job**: A set of steps that run on a virtual machine (Ubuntu, Windows, macOS)
- **Step**: A single command or action inside a job
- **Action**: A reusable, pre-built step published on the GitHub Marketplace (most are free)

### Free Tier Limits

- **Public repos**: ✅ Unlimited minutes — completely free
- **Private repos**: 2,000 minutes/month on the free plan
- **Storage**: 500 MB for artifacts on the free plan

### How It Applies to This Project

```
Push code to GitHub
       │
       ▼
┌─────────────────────┐
│  GitHub Actions      │  ← Triggered automatically
│  .github/workflows/  │
└────────┬────────────┘
         │
    ┌────┴────┐
    ▼         ▼
 CI Job    CD Job (optional)
 - Lint     - Deploy to server
 - Build    - Docker build
 - Test     - Notify on Telegram
```

---

## 2. CI Pipeline for This Bot (Practical Example)

### Workflow File: `.github/workflows/ci.yml`

```yaml
name: CI

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  build-and-lint:
    runs-on: ubuntu-latest

    steps:
      # Step 1: Check out the code
      - uses: actions/checkout@v4

      # Step 2: Set up Node.js
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: 'npm'

      # Step 3: Install dependencies
      - run: npm ci

      # Step 4: Type-check (our "lint")
      - run: npx tsc --noEmit

      # Step 5: Build (verify it compiles)
      - run: npm run build
```

### What Each Step Does

- **`actions/checkout@v4`** — Clones your repo into the runner (free, official action)
- **`actions/setup-node@v4`** — Installs Node.js, caches `node_modules` for speed
- **`npm ci`** — Clean install of dependencies (faster than `npm install` in CI)
- **`tsc --noEmit`** — Type-checks all TypeScript without producing output files
- **`npm run build`** — Compiles TypeScript to JavaScript, catches any build errors

---

## 3. AI-Powered PR Review — Free Options

### Option A: GitHub Copilot Free (Built-in)

- **What**: GitHub now includes a **free tier** of Copilot that works in PR reviews
- **How**: When someone opens a PR, Copilot can automatically summarize changes and suggest improvements
- **Setup**: Enable in repo Settings → Copilot → Enable for PRs
- **Limitation**: Free tier has limited monthly interactions

### Option B: CodeRabbit (Free for Open Source)

- **What**: An AI-powered code review bot that comments on every PR automatically
- **How it works**:
  1. Install from GitHub Marketplace → [coderabbit.ai](https://coderabbit.ai)
  2. It reads your PR diff
  3. Posts inline comments: bugs, security issues, style suggestions, performance tips
- **Free tier**: ✅ Free for public/open-source repos
- **Setup for this project**:
  1. Go to GitHub Marketplace → search "CodeRabbit"
  2. Install on your repo
  3. Open a PR → CodeRabbit automatically reviews it
  4. No YAML config needed (it works out of the box)

### Option C: GitHub Actions + Free LLM API for Custom Review

- **What**: A custom GitHub Action that sends PR diffs to a free AI API for review
- **How**: Use a workflow that triggers on `pull_request`, extracts the diff, sends it to a free model
- **Example using free Gemini API**:

```yaml
name: AI PR Review

on:
  pull_request:
    types: [opened, synchronize]

jobs:
  ai-review:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4

      - name: Get PR diff
        run: |
          gh pr diff ${{ github.event.pull_request.number }} > diff.txt
        env:
          GH_TOKEN: ${{ secrets.GITHUB_TOKEN }}

      - name: AI Review with Gemini
        run: |
          # Use Google's free Gemini API (free tier: 15 RPM)
          curl -s "https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${{ secrets.GEMINI_API_KEY }}" \
            -H "Content-Type: application/json" \
            -d "{
              \"contents\": [{
                \"parts\": [{
                  \"text\": \"Review this code diff for bugs, security issues, and improvements. Be concise:\\n$(cat diff.txt | head -500)\"
                }]
              }]
            }" > review.json

      - name: Post Review Comment
        run: |
          REVIEW=$(cat review.json | jq -r '.candidates[0].content.parts[0].text')
          gh pr comment ${{ github.event.pull_request.number }} --body "## 🤖 AI Review\n\n$REVIEW"
        env:
          GH_TOKEN: ${{ secrets.GITHUB_TOKEN }}
```

> **Note**: Gemini API free tier gives 15 requests/minute — more than enough for PR reviews.

### Comparison Table

| Tool            | Cost for Public Repos | Setup Effort | Quality   | Auto-comments |
| --------------- | --------------------- | ------------ | --------- | ------------- |
| Copilot Free    | Free (limited)        | 1-click      | Good      | ✅ Yes        |
| CodeRabbit      | Free                  | 1-click      | Very Good | ✅ Yes        |
| Custom (Gemini) | Free (API free tier)  | Medium       | Depends   | ✅ Yes        |

---

## 4. Automated CD (Continuous Deployment) — Free Options

For a Telegram bot, "deployment" means running it on a server 24/7. Free options:

### Option A: Railway.app (Free Tier)

- **Free tier**: 500 hours/month, $5 credit
- **Setup**: Connect GitHub repo → auto-deploys on every push to `main`
- **Config**: Add `TELEGRAM_BOT_TOKEN` as environment variable in Railway dashboard

### Option B: Render.com (Free Tier)

- **Free tier**: Free for background workers
- **Setup**: Connect repo → set build command `npm run build` → start command `node dist/index.js`

### Option C: Self-hosted with GitHub Actions (Free)

- If you have a VPS or home server, use GitHub Actions to SSH and deploy:

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - name: Deploy to server
        uses: appleboy/ssh-action@v1
        with:
          host: ${{ secrets.SERVER_HOST }}
          username: ${{ secrets.SERVER_USER }}
          key: ${{ secrets.SSH_KEY }}
          script: |
            cd ~/text-to-audio-telegram-bot
            git pull
            npm ci
            npm run build
            pm2 restart telegram-bot
```

---

## 5. Applying Harness Engineering to CI/CD

### Tip 10 (Detailed Commits) → CI Enforces It

- Add a commit message linter to CI:
  ```yaml
  - uses: wagoid/commitlint-github-action@v5
  ```
- Rejects commits without proper format (e.g., `feat(tts): add edge-tts synthesis`)

### Tip 13 (Done = Observable) → CI is the Observer

- "Done" = **CI passes**. No green check = not done.
- Every PR must pass `tsc --noEmit` before merge.

### Tip 16 (Blocked File) → CI Checks for It

```yaml
- name: Check for blockers
  run: |
    if [ -f documentation/blocked.md ]; then
      echo "❌ Project is BLOCKED. See documentation/blocked.md"
      cat documentation/blocked.md
      exit 1
    fi
```

### Tip 26 (Reviewer Agents) → AI PR Review is the Agent

- CodeRabbit or custom Gemini review acts as the automated "reviewer agent" described in Tip 26.
- It checks code against best practices on every PR.

---

## 6. Recommended Setup for THIS Project (Minimal, Free)

Given the 2-hour scope and simplicity, here's what I recommend:

### Must-Have (5 minutes to set up)

- [x] **`.github/workflows/ci.yml`** — Type-check + build on every push/PR
- [x] **CodeRabbit** — 1-click install, free AI PR review

### Nice-to-Have (if time permits)

- [ ] **Gemini-based custom review** — More control over review prompts
- [ ] **Commitlint** — Enforce commit message format
- [ ] **Blocked file check** — Fail CI if `blocked.md` exists

### Skip for Now

- ❌ CD pipeline — Bot will run locally for now
- ❌ Docker — Overkill for a single-file bot
- ❌ Complex test suites — TypeScript type-checking is our "test" for now

---

## 7. Quick Start Checklist

1. [ ] Push project to GitHub (public repo for free CI)
2. [ ] Create `.github/workflows/ci.yml` with the template from Section 2
3. [ ] Install CodeRabbit from GitHub Marketplace (1 click)
4. [ ] Create a branch → make changes → open PR → see AI review in action
5. [ ] Merge when CI passes + AI review looks clean

---

## Key Takeaway

> **CI/CD + AI Review = Tip 13 + Tip 26 automated.** The CI pipeline makes "done" observable (green check), and the AI reviewer acts as your automated code review agent. Both are free for public repos.
