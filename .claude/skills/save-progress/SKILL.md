---
name: save-progress
description: 'Log what changed in this project to the shared PROGRESS.md (newest entry on top), with before/after screenshots, preview/live links and commit links. Use when the user says "save progress" (or asks to log/record today''s work). Shared by Dan and Mack: both write to the same file. "Save progress" means act now: no plan to approve first.'
---

# Save progress (shared: Dan + Mack)

Add a dated entry to `PROGRESS.md` at the root of this repo, so anyone can see what changed, what it looks like now, and what's still open. Dan and Mack both write to this one file, so **always pull first and push soon after**.

## 1. Look before you write (read-only)

- **Get the latest first:** `git fetch` and `git pull origin main` (only if there's no uncommitted work in the way; never pull over someone's uncommitted edits. If blocked, stop and ask).
- **What changed** since the newest PROGRESS.md entry (the one at the top): `git log`, `git status`, `git diff`, plus what was done in this conversation.
- **Who is saving:** `git config user.name`. Use that first name in the entry ("Quick update from Mack 💬" / "Quick update from Dan 💬").
- **Is anything visible?** Page changes → screenshots. Docs, data, scripts → no screenshots; link the files instead.
- **Can you get a "before"?** The last commit before the changes. Never fake a before.
- **Links:** local preview URL (if a server can run), live URL https://crazy-curry-website-mockup.vercel.app, and commit links on https://github.com/danalphasentinel/crazy-curry-website-mockup (only once pushed).

## 2. No plan to approve: just do it

When the person says "save progress", act immediately. Only stop to ask if something needs their decision (someone else's uncommitted work, or the push). Ask that one thing and do everything else.

## 3. Write the entry

### Where it goes: newest on top
Put the new section **at the top**, directly under the intro lines (legend + "Shared by Dan and Mack…"), above the previous newest entry. Heading:

`## YYYY-MM-DD · HH:MM · <short title>` (local time of the save)

Never reorder or delete older entries. If an earlier entry is now wrong, add a short italic correction to it.

### Content
Start with a **"Quick update from <name> 💬"** blockquote: a WhatsApp-style message in first person, casual, readable in 20 seconds by a client or non-developer:
- What I did (and what's live now) ✅
- How long things took (only real timings from commits/file times; otherwise leave out)
- Challenges / blockers 😅
- Next ⏭️ in one line
- About 8-14 short lines, a few emojis, no file paths or jargon. Never make up feelings, promises or decisions.

Then, for whoever picks up the work:
- **Steps done** table with real times (`~` for estimates, blank if unknown):

  | Time | What happened | How long | Why |
  |---|---|---|---|

- Bullets of what changed, plain language, each with a status dot (⚪ Planned · 🟡 Working · 🟢 Done · 🔴 Blocked) and a repo-relative link to the file or page.
- **Waiting on:** open questions and who they're for.
- **Next:** numbered next steps.
- **Before → after** table of screenshots (if any).
- **Where to see it:** local preview (note "while the preview is running"), live URL, before/after commit links.
- If something was skipped (screenshots, commit), one line saying what and why.

Only real facts: never invent results, numbers, dates, client claims or approvals.

### Screenshots (only for visible changes)
- Same views before and after (same width, same scroll spots). Before = the earlier commit (temporary worktree); after = current.
- Small `.webp` (~1200 px wide, under ~150 KB) in `progress/YYYY-MM-DD/`, named `<page>-before-<scroll>.webp` / `<page>-after-<scroll>.webp`.
- No before available → after-only, and say so.

## 4. Commit, then push right away

- Commit only PROGRESS.md, the new screenshots and the files from this work. Never stage someone else's unrelated edits.
- Message: `Save progress: <short title>`.
- **Follow the repo rules in AGENTS.md:** commit on the branch you're working on (e.g. `feat/hero-proposal`). Mack never pushes to `main` or merges; the entry reaches the shared file when Dan merges the pull request. Dan may commit straight to `main`.
- **Ask before pushing** ("Push this branch to GitHub now?"). Once yes: `git pull --rebase origin <branch>` (if it exists on GitHub) then `git push origin <branch>`.
- If a pull or merge shows a conflict in PROGRESS.md: keep **both** entries, the newer one on top, then continue.
- Pushing does not update the Vercel link by itself yet; say so if the change is visible.

## 5. Report back

One short WhatsApp-style message: what was saved, links to the entry/screenshots, anything skipped, and the one question that needs an answer (e.g. "Push it now?").
