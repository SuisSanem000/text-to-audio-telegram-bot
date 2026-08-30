# GitHub Copilot PR Review — Setup Guide

> **Purpose**: Step-by-step instructions for enabling automatic AI code review on every Pull Request using GitHub Copilot. Free for public repositories.

---

## What Is Copilot Code Review?

GitHub Copilot can automatically review every Pull Request opened against your repository. It:
- Reads the diff (what changed)
- Posts inline comments identifying bugs, security issues, style problems, and improvement suggestions
- Runs on an agentic architecture using GitHub Actions under the hood

**Important notes:**
- Copilot reviews are **comment-only** — they don't block merges or count as required approvals
- **Free for public repositories** (uses AI Credits for private repos)
- You can customize what Copilot looks for using `.github/copilot-instructions.md`

---

## 🛠️ Setup Instructions (5 Minutes)

### Step 1: Navigate to Repository Settings

1. Open your repository on GitHub: **github.com/your-username/your-repo**
2. Click the **Settings** tab (gear icon, top-right area)
3. You need **admin access** to the repository to configure rulesets

### Step 2: Create a Ruleset

1. In the left sidebar, navigate to **Rules** → **Rulesets**
2. Click the green button **New ruleset** → select **New branch ruleset**
3. Give it a name, e.g.: `Main branch protections`

### Step 3: Configure Target Branches

1. Under **Target branches**, click **Add target**
2. Select **Include default branch** (this targets `main`)

### Step 4: Enable Copilot Code Review

1. Scroll down to the rules section
2. Find and **enable** the rule: **Require Copilot code review**
3. Configure the sub-options:
   - ✅ **Run on each push** — Re-runs the review when new commits are pushed to the PR
   - ✅ **Run on drafts** — Reviews draft PRs so you can iterate before formal review

### Step 5: Save the Ruleset

1. Set the **Enforcement status** to **Active**
2. Click **Create** (or **Save changes**)

That's it! Copilot will now automatically review every PR opened against `main`.

---

## 📝 Custom Instructions (`.github/copilot-instructions.md`)

You can customize what Copilot focuses on during reviews by creating a `.github/copilot-instructions.md` file in your repository. This file has already been created for this project.

Copilot reads this file and adjusts its review behavior accordingly. See [`.github/copilot-instructions.md`](../.github/copilot-instructions.md) for this project's custom rules.

---

## 🔍 What Copilot Reviews

| Category | What It Checks |
|----------|---------------|
| **Bugs** | Null pointer risks, off-by-one errors, unhandled promises, race conditions |
| **Security** | Hardcoded secrets, injection vulnerabilities, unsafe dependencies |
| **Performance** | Unnecessary re-renders, memory leaks, N+1 queries |
| **Style** | Naming conventions, dead code, overly complex functions |
| **TypeScript** | Type safety gaps, `any` usage, missing return types |
| **Project-specific** | Rules defined in `.github/copilot-instructions.md` |

---

## 🆚 Alternatives (Also Free)

| Tool | Cost (Public Repos) | Setup | Quality | Auto-Comments |
|------|---------------------|-------|---------|---------------|
| **GitHub Copilot** | Free (limited) | Ruleset (5 min) | Good | ✅ Yes |
| **CodeRabbit** | Free | 1-click Marketplace install | Very Good | ✅ Yes |
| **Custom (Gemini API)** | Free (API free tier) | Medium (write workflow YAML) | Depends on prompt | ✅ Yes |

### CodeRabbit (1-Click Alternative)

If you want even more detailed reviews:
1. Go to [GitHub Marketplace](https://github.com/marketplace) → Search **"CodeRabbit"**
2. Click **Install** → Select your repository
3. Open any PR → CodeRabbit automatically posts a detailed review comment
4. No configuration needed — works out of the box

---

## 🔗 Official Documentation

- [GitHub Docs: Copilot Code Review](https://docs.github.com/en/copilot/using-github-copilot/code-review/using-copilot-code-review)
- [GitHub Blog: Copilot Code Review Announcement](https://github.blog/changelog/2024-10-29-copilot-code-review-in-github-com-public-preview/)
- [Repository Rulesets Documentation](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets)

---

## 🔗 Related Documentation

- [Feature Development Workflow](./feature_workflow.md) — How to develop features via PRs
- [AI Starter Prompt](./ai_starter_prompt.md) — Reusable harness template for new projects
- [CI/CD Guide](./ai_cicd_guide.md) — GitHub Actions pipeline reference
