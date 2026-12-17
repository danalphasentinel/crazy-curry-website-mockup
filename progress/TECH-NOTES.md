# Crazy Curry · technical progress notes

## 2026-12-17 · Newer Hero Build

- Branch `feat/newer-hero-build` from `44a8266`. File: `Hero Section Option 2.html` (CSS only, plus `<title>`).
- `.hero h1`: `white-space: nowrap`; size `min(13vw, 5.5rem)`, from 901px `min(7.2vw, 5.8rem)`. `strong` 1.5em, so both lines are nearly the same width.
- `.hero-actions` from 901px: `align-self: start` (was `end`).
- Measured at 320, 360, 390, 600, 768, 900, 901, 1024, 1280, 1440, 1920px: each headline line stays on one line.
- Known, not new: at 320px the page overflows by 30px. Also in `44a8266`. Likely cause: `.marquee-track`.
- Frozen copy swaps the two full-size videos for the 6 MB and 19 MB web copies from `main`. The working file still points to the full-size files.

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

