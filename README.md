# TaskTide submissions

Mini Project 3 for the Growfin frontend interns. Every intern submits **one pull request** that adds their project in their own folder. Reviews, comments and approvals happen on the PR.

## Submit in 6 steps

1. **Fork** this repo (top right, Fork).
2. **Clone your fork** and create a branch:
   ```bash
   git clone https://github.com/<your-username>/tasktide-submissions.git
   cd tasktide-submissions
   git checkout -b <your-name>
   ```
3. **Put your project in your folder**, `interns/<your-name>/`, lowercase with hyphens, for example `interns/priya-k/`. Either build it there from the start, or copy your existing project in (without `node_modules` and `dist`). Your `package.json`, `package-lock.json`, `src/` and `REPORT.md` all go inside that folder.
4. **Commit and push**, then open a pull request from your fork's branch to this repo's `main`. Fill in the PR template.
5. **Keep pushing to the same PR** after every work session. The PR updates by itself. Open it early, even as a draft: you don't need to wait until you're finished.
6. **Don't force-push** and don't rewrite your history. Plain commits only.

## Rules

- **Touch only your own folder.** A PR that changes anything outside `interns/<your-name>/` fails the check.
- **Never commit your GoREST token**, not in code, `.env` or `REPORT.md`.
- **Commit `package-lock.json`.** The check runs `npm ci`, which needs it.
- **Track B:** commit `REPORT.md` with your code each session. Part 2 (Jarvis's log) must never be edited; the check looks at its history.

## What the automatic check does

Every push to your PR runs a check on GitHub. It:

1. confirms you changed files in one intern folder only,
2. runs `npm ci` and `npm run build` in your folder,
3. checks that `REPORT.md` exists and, for Track B, that Part 2 only ever grew.

A red ✗ on your PR means something failed: open **Details** to see what.

## If you're stuck

- `npm ci` fails: run `npm install` in your folder and commit the updated `package-lock.json`.
- Build fails on GitHub but works for you: run `npm run build` locally; type errors fail the build.
- Ask in the Slack channel, with a link to your PR.
