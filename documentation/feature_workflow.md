# Feature Development Workflow — PR-Based Best Practices

> **Purpose**: Step-by-step guide for adding any new feature to this project while keeping Harness Engineering integrity intact. Every feature ships in its own Pull Request.

---

## 🔀 Branch Naming Convention

| Type | Format | Example |
|------|--------|---------|
| New feature | `feat/short-description` | `feat/arabic-language-support` |
| Bug fix | `fix/short-description` | `fix/edge-tts-timeout` |
| Documentation | `docs/short-description` | `docs/update-readme-links` |
| Refactor | `refactor/short-description` | `refactor/split-tts-module` |
| CI/CD | `ci/short-description` | `ci/add-lint-step` |

---

## 📋 Feature Development Checklist

Use this exact sequence for every feature. Do not skip steps.

### Phase 1: Setup

```bash
# 1. Start from latest main
git checkout main && git pull origin main

# 2. Create feature branch
git checkout -b feat/your-feature-name
```

### Phase 2: Plan

- [ ] Open `documentation/tasks.md` and add a new unchecked item:
  ```
  - [ ] **Feature Name**: Brief description of what this adds
  ```
- [ ] If the feature adds a new module, plan where it fits in the architecture flow:
  ```
  config.ts → validator.ts → [NEW MODULE] → tts.ts → bot.ts → index.ts
  ```

### Phase 3: Implement

- [ ] Write the code in the appropriate module(s)
- [ ] Add inline comments explaining **non-obvious** decisions (not what the code does — that's readable from the code)
- [ ] If you created a new file, add it to `AGENTS.md` under "Key Modules & Source of Truth"
- [ ] Verify `AGENTS.md` is still under 100 lines after your additions

### Phase 4: Update Documentation

Every code change requires at least one documentation update. This is non-negotiable.

| File | When to Update |
|------|---------------|
| `AGENTS.md` | New module added, architecture changed, or new golden rule discovered |
| `documentation/state.md` | New dependency, new decision, or architecture change |
| `documentation/tasks.md` | Check off completed item: `- [x] Feature Name` |
| `documentation/project_description.md` | User-facing behavior changed |
| `README.md` | New command, new feature visible to users, or new dependency |
| `documentation/tech-debt-tracker.md` | You made an intentional shortcut or compromise |
| `documentation/learnings.md` | You discovered an edge case or non-obvious behavior |

### Phase 5: Verify

```bash
# TypeScript type-check (must pass with 0 errors)
npm run typecheck

# Production build (must compile cleanly)
npm run build

# Run tests if applicable
npx tsx tests/test-pipeline.ts
```

### Phase 6: Commit

Write **detailed** commit messages following the [Conventional Commits](https://www.conventionalcommits.org/) format:

```bash
git add .
git commit -m "feat(scope): short description of what changed" \
           -m "- Detailed explanation of what was added and why
- Which documentation files were updated
- Any architectural decisions made"
```

**Scope examples**: `tts`, `bot`, `validator`, `config`, `docs`, `ci`, `deploy`

### Phase 7: Push & Open PR

```bash
# Push feature branch
git push -u origin feat/your-feature-name
```

Then on GitHub:
1. Click **"Compare & pull request"**
2. Write a descriptive PR title and body
3. **Wait for Copilot to review** (automatic if enabled via rulesets)
4. **Wait for CI to pass** (typecheck + build)
5. Address any Copilot feedback
6. Merge when everything is green

### Phase 8: Clean Up

```bash
git checkout main && git pull origin main
git branch -d feat/your-feature-name
```

---

## 🔒 Rules That Must Never Be Broken

1. **Never push directly to `main`** — All changes go through PRs for audit trail and Copilot review.
2. **Never skip documentation updates** — If code changed, at least `tasks.md` must be updated.
3. **Never add paid APIs** — All tools and APIs must be 100% free. If you must use a paid tool temporarily, document it in `tech-debt-tracker.md`.
4. **Never let `AGENTS.md` exceed 100 lines** — If it's getting long, split content into separate documentation files and link to them.
5. **Always run `npm run typecheck` before committing** — Catches errors before they reach CI.
6. **Always write detailed commit messages** — Future AI agents and developers reconstruct decisions from Git history (Harness Tip 10).

---

## 📝 Worked Example: Adding Arabic Language Support

Here is a complete walkthrough of adding a new feature using this workflow.

### 1. Branch
```bash
git checkout main && git pull
git checkout -b feat/arabic-language-support
```

### 2. Plan — Update `tasks.md`
```markdown
- [ ] **Arabic Language Support**: Add Arabic (ar) text detection and neural voice synthesis
```

### 3. Implement

**`src/validator.ts`** — Add Arabic Unicode regex:
```typescript
const ARABIC_REGEX = /[\u0627-\u064A]/;  // Arabic-specific letters
```

**`src/tts.ts`** — Add Arabic voices to VOICE_MAP:
```typescript
ar: {
  male: "ar-SA-HamedNeural",
  female: "ar-SA-ZariyahNeural",
}
```

**`src/bot.ts`** — Update help text to mention Arabic support.

### 4. Update Documentation

- `AGENTS.md` — No change needed (no new module)
- `state.md` — Add Arabic to "Active Decisions" table
- `tasks.md` — Check off: `- [x] **Arabic Language Support**: ...`
- `README.md` — Add Arabic to features list and voice table
- `project_description.md` — Add Arabic to architecture flow

### 5. Verify
```bash
npm run typecheck   # 0 errors
npm run build       # Clean
```

### 6. Commit
```bash
git add .
git commit -m "feat(tts): add Arabic language detection and neural voice synthesis" \
           -m "- Added ar-SA-HamedNeural (male) and ar-SA-ZariyahNeural (female)
- Updated validator.ts with Arabic Unicode regex
- Updated README, state.md, tasks.md, and project_description.md"
```

### 7. Push & PR
```bash
git push -u origin feat/arabic-language-support
```
Open PR → Copilot reviews → CI passes → Merge.

### 8. Clean Up
```bash
git checkout main && git pull
git branch -d feat/arabic-language-support
```

---

## 🔗 Related Documentation

- [AI Starter Prompt](./ai_starter_prompt.md) — Reusable template for bootstrapping harness in any project
- [Copilot PR Review Guide](./copilot_pr_review_guide.md) — How to enable automatic AI code review
- [Harness Engineering Reference](./harness.md) — Full 29-tip reference
- [CI/CD Guide](./ai_cicd_guide.md) — GitHub Actions and deployment automation
