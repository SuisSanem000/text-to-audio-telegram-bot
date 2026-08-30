# 🚀 AI Starter Prompt — Harness Engineering Bootstrap

> **What is this file?** Drop this file into the `documentation/` folder of any new GitHub repository. Then open your AI coding agent (Cursor, Antigravity, Copilot Workspace, etc.) and paste the prompt at the bottom of this file. The agent will create the entire Harness Engineering structure for your project.

---

## 🔧 PROJECT CONFIGURATION (Fill This In Before Using)

```yaml
Project Name:        [YOUR PROJECT NAME]
One-Line Description: [WHAT DOES THIS PROJECT DO IN ONE SENTENCE]
Tech Stack:          [e.g., TypeScript + Node.js + grammY, Python + FastAPI, etc.]
Deployment Target:   [e.g., Render.com Free Tier, Vercel, Railway, Docker, None]
Repository URL:      [e.g., https://github.com/username/repo-name]
```

---

## 📋 What Gets Created

When an AI agent executes this prompt, it will create the following structure:

```
your-project/
├── AGENTS.md                              # AI agent router (<100 lines)
├── .github/
│   ├── workflows/ci.yml                   # CI pipeline (typecheck + build on push/PR)
│   └── copilot-instructions.md            # Custom Copilot PR review rules
├── documentation/
│   ├── ai_starter_prompt.md               # This file (self-referential)
│   ├── project_description.md             # Architecture, flow diagrams, tech stack
│   ├── project_technical.md               # Technical principles & harness mapping
│   ├── state.md                           # Live state tracker (dependencies, decisions)
│   ├── tasks.md                           # Actionable checklist with progress boxes
│   ├── feature_workflow.md                # How to add features via PR workflow
│   ├── harness.md                         # Full 29-tip Harness Engineering reference
│   ├── copilot_pr_review_guide.md         # How to enable Copilot PR review
│   ├── learnings.md                       # Session learnings & edge cases
│   ├── tech-debt-tracker.md               # Intentional compromises log
│   └── blocked.md                         # External blockers (empty = unblocked)
└── README.md                              # User-facing docs with tech deep-dive
```

---

## 📐 Harness Engineering Principles (Reference for the Agent)

These are the 29 operational rules the agent must follow when building and maintaining the harness:

### Foundation
1. **You make the decisions; the agent does the typing.** Never fix bugs quietly by hand — update the harness rules so the mistake never repeats.
2. **Write detailed docs and cover everything.** Separate, cross-linked markdown files for architecture, business logic, patterns, and technologies. Include concrete examples.
3. **Point docs at live code, don't describe it.** One line pointing to the file is better than paragraphs explaining behavior. Code is the absolute truth.
4. **Keep the main coordinator file under 100 lines.** `AGENTS.md` must be a strict router/table of contents, not a knowledge dump.

### Knowledge Management
5. **Ingest knowledge outside the codebase.** Store pricing plans, Slack messages, support tickets as markdown files the agent can reference.
6. **Track tech debt in its own file.** `tech-debt-tracker.md` logs intentional compromises so the agent doesn't treat hacks as patterns.
7. **Make the harness smarter with every repetition.** Maintain `learnings.md` to collect reusable discoveries and edge cases.

### Context Hygiene
8. **Never compact your chat.** Keep chats short and focused — one task, one chat.
9. **Spawn helper agents for research.** Subagents do research and return summaries. They never write implementation code.
10. **Demand detailed commit messages, always.** Comprehensive Git commit messages let future agents reconstruct decisions from history.

### Planning
11. **Fix legacy bugs with historical context.** Provide authors, dates, symptoms. Write automated tests for every fix.
12. **Build the spec together with the agent.** Have the agent interview you about gaps, then compile into `SPECS.md` with checkable progress boxes.
13. **Define 'done' as something you can see.** Every spec must define observable validation — a passing test, a metric, a browser response.
14. **Implement by logical units, not list order.** Build shared/reusable components before individual pages.

### Workflow
15. **One item, one fresh chat.** Open chat → read docs → implement one unit → update docs → check off → commit → push → close chat → repeat.
16. **Give the agent a handbrake: `blocked.md`.** If the agent hits an unresolvable blocker, it writes to `blocked.md` and halts immediately.
17. **Automate the whole thing.** Once the manual loop is robust, put the prompt in a file and run the agent in a loop.
18. **Recover with git reset and a prompt fix, never by hand.** If a run fails, hard reset, fix the prompt/harness, and retry.
19. **Give every loop ending its own exit code.** Predefine: `Done`, `Blocked`, `Budget`, `Compacted`.
20. **Log every iteration into its own file.** Retain thorough logs for diagnosis.
21. **Improve the loop from inside the loop.** Feed logs back and ask the agent to optimize the harness.
22. **Loop everything repetitive, not only features.** Tests, refactoring, cleanups, docs, audits.
23. **Climb one level at a time.** Manual code → chat → manual loops → automated loops → multi-agent orchestration.

### Verification
24. **Close the feedback loop with live logs.** Write execution logs, track in real time, feed back into the session.
25. **Replicate websites like a pro.** Four validation layers: code comparison, computed styles, pixel accuracy, user behavioral testing.
26. **Schedule reviewer agents in your project.** Automate reviewers to check code against rules and documentation consistency.

### Scale
27. **Make two agents argue about the design.** One proposes, one attacks. The survivor becomes the spec.
28. **Choose your shipping mode: sequential or parallel.** Sequential = one at a time. Parallel = multiple branches with a reviewer agent.
29. **Add a work board when loops multiply.** Track active state, cost, and proof of work across parallel runs.

---

## 🔄 How to Add a New Feature (Preserving Harness Integrity)

This workflow applies to **any project** using this harness. Every feature lives in its own PR.

### Step-by-Step Checklist

```
1. CREATE BRANCH
   git checkout main && git pull
   git checkout -b feat/short-feature-name

2. UPDATE TASKS
   Open documentation/tasks.md
   Add: - [ ] Feature: [description]

3. IMPLEMENT
   Write the code in the appropriate module
   Add inline comments explaining non-obvious decisions
   Keep AGENTS.md under 100 lines (add new modules to it if needed)

4. UPDATE DOCUMENTATION
   documentation/state.md    → Add new module/dependency/decision
   documentation/tasks.md    → Check off: - [x] Feature: [description]
   AGENTS.md                 → Add new file references if applicable
   README.md                 → Update if user-facing behavior changes

5. VERIFY
   npm run typecheck          (or equivalent for your stack)
   npm run build              (must pass cleanly)
   Run relevant tests

6. COMMIT WITH DETAIL
   git add .
   git commit -m "feat(scope): short description" \
              -m "- What changed and why\n- What docs were updated"

7. PUSH & OPEN PR
   git push -u origin feat/short-feature-name
   Open PR on GitHub → Copilot auto-reviews → address feedback → merge

8. CLEAN UP
   git checkout main && git pull
   git branch -d feat/short-feature-name
```

### Rules That Must Never Be Broken

| Rule | Why |
|------|-----|
| Always update `state.md` when architecture changes | Prevents doc drift — future agents read this first |
| Always update `tasks.md` with checkboxes | Observable progress (Tip 13) |
| Always run typecheck before committing | Catches type errors before they reach CI |
| Never push directly to `main` | PRs enable Copilot review and maintain audit trail |
| Never add paid APIs without documenting in `tech-debt-tracker.md` | Keeps the 100% free constraint visible |
| Always keep `AGENTS.md` under 100 lines | Prevents context pollution (Tip 4) |

---

## 🤖 HOW TO USE — Just Say "start"

> **Instructions**: After filling in the PROJECT CONFIGURATION above, open your AI coding agent and say: **"start"**. The agent will read this file and do everything automatically.

When the agent sees "start" and this file exists in the repo, it must execute the following automated sequence:

---

### The Automated Sequence

```
Read the file documentation/ai_starter_prompt.md in this repository.

Using the PROJECT CONFIGURATION at the top of that file, execute this
COMPLETE AUTOMATED SEQUENCE. Do NOT stop to ask questions — do everything
in order and only stop if you hit an external blocker (write it to
documentation/blocked.md and halt).

PHASE 1 — CREATE BRANCH
========================
git checkout main && git pull origin main
git checkout -b setup/harness-engineering

PHASE 2 — BUILD THE HARNESS (create all files)
===============================================

1. Create AGENTS.md in the project root as a <100 line router/coordinator.
   It must contain:
   - Project overview (from the configuration)
   - Key modules & source of truth (point to actual source files)
   - Documentation harness (point to each documentation/ file)
   - Golden rules (4-5 project-specific rules)

2. Create ALL documentation files listed in the "What Gets Created" section.
   Each file must be populated with REAL project-specific content — not
   placeholders:
   - documentation/ai_starter_prompt.md     (keep this file as-is)
   - documentation/project_description.md   (architecture, flow, tech stack)
   - documentation/project_technical.md     (technical principles, harness mapping)
   - documentation/state.md                 (live state tracker)
   - documentation/tasks.md                 (actionable checklist)
   - documentation/feature_workflow.md      (PR-based feature dev guide)
   - documentation/harness.md               (copy the 29 tips from this file)
   - documentation/copilot_pr_review_guide.md (Copilot + CodeRabbit setup)
   - documentation/learnings.md             (empty template, ready for entries)
   - documentation/tech-debt-tracker.md     (empty template with table headers)
   - documentation/blocked.md              (empty, "no active blockers")

3. Create .github/workflows/ci.yml with a CI pipeline appropriate for the
   tech stack (typecheck + build + test on push and pull_request to main).

4. Create .github/copilot-instructions.md with project-specific review rules
   covering: architecture integrity, cost constraints, code standards,
   security (no hardcoded secrets), and documentation requirements.

5. Update README.md with:
   - Project description and features
   - Architecture flow diagram (ASCII)
   - Technology & Framework Reference section (what each tool is, why it
     was chosen, link to official docs — NO inline code explanations)
   - Getting Started instructions
   - Project structure tree
   - Documentation table linking to all documentation/ files

PHASE 3 — VERIFY
=================
Run the project's typecheck and build commands. Fix any errors.
Verify AGENTS.md is under 100 lines.

PHASE 4 — COMMIT & PUSH
========================
git add .
git commit -m "docs: bootstrap Harness Engineering structure" \
           -m "Created: AGENTS.md, all documentation/ files, CI pipeline,
Copilot instructions, and README with technology reference.
Following all 29 Harness Engineering principles."
git push -u origin setup/harness-engineering

PHASE 5 — REPORT
=================
Tell the user:
1. Branch 'setup/harness-engineering' has been pushed.
2. Open this link to create and merge the PR:
   https://github.com/[REPO_URL]/pull/new/setup/harness-engineering
3. After merging, enable AI PR review by installing CodeRabbit:
   https://github.com/apps/coderabbitai — free for all repos (public + private).
4. Future features should follow documentation/feature_workflow.md
```

---

## 🔧 Enabling AI PR Review (After Merging the PR)

### Option A: CodeRabbit (Recommended — Free for ALL repos)
1. Go to **https://github.com/apps/coderabbitai**
2. Click **Install** → Select your repository
3. Done! CodeRabbit automatically reviews every future PR with detailed inline comments.

### Option B: GitHub Copilot Rulesets (Free for PUBLIC repos only)
1. Repo **Settings** → **Rules** → **Rulesets** → **New branch ruleset**
2. Target: **Include default branch** (main)
3. Enable: **Require Copilot code review** → check "Run on each push" + "Run on drafts"
4. Save

> ⚠️ **Note**: Copilot rulesets are NOT enforced on private repos with free GitHub accounts. Use CodeRabbit instead for private repos.
