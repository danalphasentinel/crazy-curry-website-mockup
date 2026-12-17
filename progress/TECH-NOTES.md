# Crazy Curry · technical progress notes

## 2026-12-17 · HOMEPAGE latest build 12-17

- Branch `feat/newer-hero-build`, on top of `55040d2`. Files: `Hero Section Option 2.html`, `branch.html`, `about.html`, `data/branches.js`, `img/branches/`, `media/web/`.
- `about.html` comes from `origin/feat/about-page` (`0d783a4`, PR #5). Changed here: links to this build, top franchise button, small video copy. The older home and branch pages on that branch were not used.
- `media/web/*.mp4` (11 MB + 18.8 MB) are normal git files, not LFS. The full-size originals in `media/` stay in LFS.
- Branch page: `.open/.stage/.photo/.plate`, sticky stage with `--p`/`--z` from a rAF scroll handler; phones get full width with no pinning. Optional `focus` in `branches.js` sets the photo position.
- Deploy: `index.html` is the home page, so links to `Hero%20Section%20Option%202.html` become `index.html`. Vercel project `homepage-latest-build-12-17`, team `jle5`, noindex header. Live files matched the deploy folder byte for byte at save time (home, branch, about, branches.js).
- Tests (Chrome on this PC only): 14 branch pages at 8 sizes, name never touches the photo; About at 1280/768/390/360; both videos play; no page errors. Not tested on a real phone or Safari.
- Frozen email file: the tall scroll section is shortened and page links go to the live site. On a phone-width window the Inigo picture does not show in it.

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

