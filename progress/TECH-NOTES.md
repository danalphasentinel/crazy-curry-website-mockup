# Crazy Curry · technical progress notes

## 2026-12-16 · 16:55 · Hero Option 2 Live

| Area | State |
|---|---|
| `main` | `55314ca` (merge of PR #7, build commit `a3f849a`) |
| Vercel | Deployed by CLI from a clean export of `main`. Git is not connected, so pushes do not deploy. Previous production deployment: `crazy-curry-website-mockup-8qnc1d7rp-lcs-ade6.vercel.app` |
| Videos | `media/web/inigo-reveal.mp4` (6.2 MB), `media/web/milestone.mp4` (18.8 MB), 1280 px wide, normal git files. Originals are in Git LFS on `feat/hero-option-2-review` |
| Tests, live and saved copy | 1280 and 390 px: page 200, intro on first visit only, no sideways scroll, no broken images, both videos play, branch links go to `branch.html`, no JavaScript errors |
| Known gap | `favicon.ico` returns 404 |
| Saved copy | Squarespace photos and Google Fonts downloaded into the copy, tab title set to the build title. The repo's `index.html` was not changed |
| Not in `main` | Mack's `44a8266`: `Hero Section Option 2.html`, `img/hero-chicken-bucket-cutout.png`, `AGENTS.md` |

## 2026-12-16 · Hero Section Option 2 baseline

| Area | Current state |
|---|---|
| Branch | `feat/hero-option-2-review` |
| Commit | `24525fd` |
| Review files | `Hero Section Option 1.html`, `Hero Section Option 2.html` |
| Media | Two MP4 files under `media/`, tracked with Git LFS |
| Live deployment | Not changed by this work; branch is for Dan’s review |
| Screenshots | Not captured in this baseline |

### Verification recorded

- Git status was clean after the review commit.
- The pushed branch tracks `origin/feat/hero-option-2-review`.
- The existing `index.html` was not changed by the review commit.
- The handoff log records the Hero Section Option 2 visual and motion changes.

### Save-progress workflow

The installed `save-progress` skill runs when a contributor explicitly asks to save progress. It does not run automatically on every commit or push. A full run should inspect Git state, create or refresh progress files, capture matching screenshots where applicable, freeze localhost previews, and prepare a commit. Pushing remains a separate approval step.

