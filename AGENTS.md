# Crazy Curry website · Handoff brief

⚪ Planned · 🟡 Working · 🟢 Done · 🔴 Blocked

> **For AI assistants (Claude, Codex):** this is the single source of truth for this repo. Read all of it before you change anything. Do today's jobs in order, follow the rules, and add a line to the **Handoff log** at the bottom before you stop.

## 1. Start here (1 minute)

- **What this is:** a website mockup for **Crazy Curry**, "the first and original curry fried chicken in the Philippines". It's built by Lunarcore Studios (Dan, lead) with Mack (design and build).
- **Live preview:** https://crazy-curry-website-mockup.vercel.app. It's a design preview, not the client's real site.
- **Repo:** https://github.com/danalphasentinel/crazy-curry-website-mockup. `main` is what's live.
- **This week's game plan (board):** https://crazy-curry-weekly-board.vercel.app
- **This brief in a browser:** https://crazy-curry-website-mockup.vercel.app/handoff.html
- **Who decides:** Dan reviews every change and merges it. Nobody merges their own pull request.

## 2. Mack: what to do (step by step)

1. **Get the latest** (~1 min). You already have the repo, so just pull:
   ```
   git checkout main
   git pull
   ```
   (New computer? Clone it instead: `git clone https://github.com/danalphasentinel/crazy-curry-website-mockup.git`)
2. **Start your AI** (~1 min). Open the folder in Claude Code or Codex and paste:
   ```
   Read AGENTS.md (the Handoff brief) and continue today's work. Start with the hero proposal, then the About Us page. Make one branch per task, and log what you did in the Handoff log before you stop.
   ```
3. **Preview while you work:** run `npx serve .`, then open http://localhost:3000/index.html.
   Note: `serve` hides `.html` endings and can drop `?b=` from branch links. To test branch cards, open `branch.html?b=n-domingo` directly or check the live Vercel preview.
4. **Hand it back** (~2 min per task):
   - push your branch (`feat/hero-proposal`, `feat/about-page`)
   - open a pull request into `main`
   - send Dan the PR link and one screenshot
   - don't merge it yourself
5. **Log your work:** type `save progress`. Claude adds a dated entry to the top of [PROGRESS.md](PROGRESS.md) (the shared log Dan uses too) and commits it on your branch.
6. **Stuck, or a fact is missing?** Write it under **Open questions** in the Handoff log, and put a visible "to confirm" on the page. Never make things up.

## 3. What's done 🟢

| Page | File | Notes |
| --- | --- | --- |
| Home page + chicken-bite intro | `index.html` | Intro plays once per visit (sessionStorage `cc-intro-seen`) and on every Home logo click. Add `?intro` to replay it. |
| Pick a branch (all branches) | `branch.html` (no `?b=`) | Search, cards grouped by region, franchise button. |
| 14 branch pages | `branch.html?b=<slug>` | All read from **`data/branches.js`**. Edit the data there, not in the HTML. |
| Intro on its own (for review) | `intro-preview.html` | Clips and storyboard are in `previews/`. |
| Older options (reference only) | `v1.html`, `v2.html`, `v3-komikax.html`, `heroes.html`, `gradient-a-sunset.html`, `gradient-b-neon.html`, `story-headlines.html` | Don't link these from the live pages. |

Menu links on every page: Menu (`#food` on home), Branches (`branch.html`), Franchise, About (`#story` on home for now), Careers.

## 4. Today's jobs 🟡

### Job 1 · Proposed new hero section → `hero-proposal.html`
**Goal:** a new version of the home page's first screen (big headline, food photo, two buttons), for Dan to compare with the current one.

1. Create a branch `feat/hero-proposal`.
2. Copy `index.html` to `hero-proposal.html`. In the copy:
   - Delete the intro, so the page opens straight on the hero. That means four parts: the `<div id="intro">…</div>` block, the small intro `<script>` in `<head>` (the one that sets `intro-on` / `no-intro`), the big intro `<script>` near the end, and the `#intro` / `html.intro-on` / `html.no-intro` CSS.
   - Redesign **only** the hero (`<div class="hero rays">` … its closing `</div>`). Leave every other section as it is.
3. Add a small bar at the very top: "Proposal · compare with the current hero → `index.html`".
4. The game plan says: use the gallery reference Dan shared in two ways, as copied code and as a prompt, and keep the version you prefer. **The reference isn't in this repo.** Ask Dan for it first. If he hasn't sent it yet, build one proposal from the brand rules and note "reference still needed" in the PR.
5. **Don't edit `index.html`.** The live home page only changes after Dan picks the proposal.

**Done when:**
- it looks right on a phone (390 px wide) and on a laptop (1280 px)
- both buttons work: "Find a branch" → `branch.html`, and "Franchise with us"
- it uses only the brand rules below
- the PR includes a before/after screenshot

### Job 2 · About Us page → `about.html`
**Goal:** a full About page. The home page keeps its short "Our story" section.

1. Create a branch `feat/about-page`.
2. Copy the `<header>` and `<footer>` from `branch.html`, which already use `index.html#…` links. Copy the page shell, `<head>` and base CSS too.
3. Build the page from the **real facts we have** (from the `#story` section of `index.html`):
   - Late 2023: a small weekend market stall to test a bold new concept, and the response was overwhelming.
   - Late 2024: the first permanent stores, built on tested recipes and quality ingredients.
   - Today: "14 branches across Metro Manila and beyond, plus a food truck" (that's the home page wording). **To confirm:** `data/branches.js` lists 14 entries, and one of them is the food truck, so the true count may be 13 + 1. Keep "To confirm" next to the number until Dan answers. The goal is to be the world's leading curry fried chicken brand.
   - "We took our time. We studied our products, our operations and the market, so we could build a brand that lasts, not just sell a franchise."
   - Brand ambassador campaign: "Join the Curry Revolution" with Inigo Pascual (`img/hero-inigo.webp`).
   - Photos you can use: `img/crew-opening.webp`, `img/n-domingo-opening.webp`, `img/bucket.webp`, `img/rooster.webp`.
4. Anything else (founders' names, mission wording, awards, numbers): show a visible "To confirm" placeholder. **Don't invent it.**
5. End with the franchise call to action. It isn't plain HTML: `branch.html` builds it with JavaScript from `window.FRANCHISE_CTA` in `data/branches.js`. Either load `<script src="data/branches.js"></script>` and reuse that render code from `branch.html`, or copy its finished HTML as static markup.
6. Don't change the "About" menu link yet. Dan switches it to `about.html` after approval.

**Done when:**
- it works on phone and laptop
- every link works
- there are no invented facts
- the PR has a screenshot

## 5. Rules (don't break these)

- **Colors:** the brand is Curry Red `#CC3727`, Turmeric `#FAD108` and White `#FFFFFF`. You may also use the dark and neutral variables already in the pages' CSS (`--ink`, `--deep`, `--night`, `--muted`, cream and the rest). Don't add new colors. All of them are still *draft* until official brand files arrive.
- **Fonts:** headlines in **Crazy Curry Bounce** (`fonts/CrazyCurryBounce-Regular.otf`, CSS name `CCB`), body in Montserrat. Chewy is only a backup if CCB fails to load. Great Vibes is only for the Inigo Pascual signature line. Still *to confirm*.
- **No white text outlines or outline rings.** Use color contrast instead (Dan's feedback). The red stamp in `#story` is the only outline allowed.
- **Never invent** facts, prices, opening hours, reviews or numbers. Use "To confirm".
- **Plain static HTML.** No framework, no build step. CSS goes inline in each page's `<style>`, like the existing pages. Links point to real files (`branch.html`, not `/branch`).
- **Phone first.** Most visitors are on phones.
- **One task = one branch = one pull request.** Keep each change small.

## 6. How it goes live

1. You push your branch and open a PR. Dan reviews and merges it into `main`.
2. Vercel auto-deploy on push **isn't connected yet**. After a merge, Dan (or his Claude) redeploys. Once it's connected, every PR also gets its own preview link.

## 7. Waiting on the client 🔴 (don't fill these in yourself)

- The real menu: item names, descriptions, prices (PHP)
- Opening hours for all 14 branches
- Branch opening photos and short stories (cards show "Photo soon" for now)
- Confirmation that TikTok is @crazycurryph
- The original rooster mascot and vector logo files

## 8. Handoff log (newest first)

Add one line at the end of every session: date · who · what changed · branch/PR · what's next.
- 2026-12-15 · Mack + Codex · Aligned the ambassador photo’s desktop right edge with the cards below. Verified at 901–1903 px and kept the phone spacing. Dan to review feat/hero-proposal (PR #4).
- 2026-12-15 · Mack + Codex · Saved the hero review checkpoint at 163e6b7 with laptop and phone comparisons in progress/2026-12-15. Updated feat/hero-proposal PR #4 for Dan to review.
- 2026-12-15 · Mack + Codex · Added a dark gold shadow to the red hero letters using turmeric and ink. Checked phone and laptop previews. Dan to review feat/hero-proposal (PR #4).
- 2026-12-15 · Mack + Codex · Restored the original left-aligned desktop headline and centered mobile layout from 116e921, keeping the red flash and lowered buttons. Dan to review feat/hero-proposal (PR #4).
- 2026-12-15 · Mack + Codex · Verified localhost serves the restored hero from acff847 at 1246 px. No design changes needed. Dan to review feat/hero-proposal (PR #4).
- 2026-12-15 · Mack + Codex · Restored the gentler right-aligned headline and laptop screenshot from acff847. Dan to review feat/hero-proposal (PR #4).
- 2026-12-15 · Mack + Codex · Matched the stronger desktop headline taper to Mack’s red guides and kept the gentler mobile taper. Checked at 1246 px and refreshed the laptop screenshot. Dan to review feat/hero-proposal (PR #4).
- 2026-12-15 · Mack + Codex · Right-aligned the hero headline and tapered the lettering toward the photo. Checked 320–1440 px and refreshed phone and laptop screenshots. Dan to review feat/hero-proposal (PR #4).
- 2026-12-15 · Mack + Codex · Lowered both hero buttons to match the left inset at laptop widths. Checked 390–1440 px. Dan to review feat/hero-proposal (PR #4).
- 2026-12-15 · Mack + Codex · Added the red intro flash above the hero photo’s upper-right edge and refreshed 390 and 1280 px screenshots. Dan to review feat/hero-proposal (PR #4).
- 2026-12-15 · Mack + Codex · Undid the shout treatment and restored the previous headline and screenshots (feat/hero-proposal, PR #4). Ready for review.
- 2026-12-15 · Mack + Codex · Reused the 500 ms hero label roll on See the collab (feat/hero-proposal, PR #4). Ready for review.
- 2026-12-15 · Mack + Codex · Matched the ambassador photo right gutter to the vertical frame (feat/hero-proposal, PR #4). Ready for review.
- 2026-12-15 · Mack + Codex · Inset the ambassador copy and added matching dark space above and below the photo (feat/hero-proposal, PR #4). Checked phone and laptop layouts. Ready for review.
- 2026-12-15 · Mack + Codex · Added a 500 ms label roll to both hero buttons (feat/hero-proposal, PR #4). Verified hover, keyboard focus and reduced motion. Ready for review.
- 2026-12-15 · Mack + Codex · Balanced desktop headline and button spacing on feat/hero-proposal (PR #4). Rechecked phone and laptop layouts. Ready for review.

- 2026-12-16 · Dan + Claude · Hero Section Option 2 moved into index.html for the live site. Web-size videos in media/web/; keep videos over 50 MB out of git. Next: confirm 14 or 15 branches (the milestone video says 15).
- 2026-12-15 · Mack + Codex · Filled both flashes with Turmeric and restored white outlines. Verified at 390 and 1280 px. Dan to review feat/single-bite-intro (PR #6).
- 2026-12-15 · Mack + Codex · Changed both intro flash outlines to Turmeric. Verified at 390 and 1280 px. Dan to review feat/single-bite-intro (PR #6).
- 2026-12-15 · Mack + Codex · Changed the intro to Curry Red with 8% white rays and checked playback at 390 and 1280 px. Dan to review feat/single-bite-intro (PR #6).
- 2026-12-15 · Mack + Codex · Exported Hero Section Option 2.html locally from PR #4 (4549c57) and PR #6 (f2d30a0). Verified offline intro and Home replay at 390 and 1280 px. Separate preview for review, no merge.
- 2026-12-15 · Mack + Codex · Exported the PR #6 homepage as Hero Section Option 1.html. Separate local preview; index.html unchanged.
- 2026-12-15 · Mack + Codex · Checked both local review files: Hero Section Option 1.html represents PR #6 and Hero Section Option 2.html represents PR #4; all referenced local images and the CCB font are present. index.html unchanged.
- 2026-12-15 · Mack + Codex · Made PR #6 Hero Section Option 1.html self-contained for all local images, SVGs and CCB font; PR #4 Option 2.html was already self-contained. Nine lower-page gallery images remain remote Squarespace assets because offline download was unavailable. index.html unchanged.
- 2026-12-15 · Mack + Codex · Created an execution plan from the Dec 15 check-in transcript: finalize the Crazy Curry hero and franchise paths, establish the QPro social template workflow, and formalize the AI-video approval process. Next: confirm owners, assets and links.
- 2026-12-15 · Mack + Codex · Verified the Home replay commit on feat/single-bite-intro and updated PR #6 with review instructions and screenshots. Dan to review. GitHub lists danalphasentinel as the PR author.
- 2026-12-15 · Mack + Codex · Made Home logos replay the intro on every click. Verified repeated clicks, refresh and reduced motion at 390 and 1280 px. Dan to review feat/single-bite-intro (PR #6).
- 2026-12-15 · Mack + Codex · Increased the crumb burst from 8 to 13 and spread it to both sides of the bite. Checked at 390 and 1280 px. Dan to review feat/single-bite-intro (PR #6).
- 2026-12-15 · Mack + Codex · Added slow clockwise rotation to the intro rays. Verified full coverage at 390 and 1280 px and automatic completion. Dan to review feat/single-bite-intro (PR #6).
- 2026-12-15 · Mack + Codex · Removed Skip intro, verified automatic completion on localhost and refreshed phone and laptop screenshots. Dan to review feat/single-bite-intro (PR #6).
- 2026-12-15 · Mack + Codex · Removed the play prompt, reduced the chicken size and flipped the vibrating flashes to the upper right and lower left. Checked 390 and 1280 px and audio with autoplay allowed and blocked. Dan to review feat/single-bite-intro (PR #6) via ?intro.
- 2026-12-15 · Mack + Codex · Tilted and reduced the drumstick, moved the bite to the left edge and added red flashes, crumbs and recorded audio. Chrome checked at 390 and 1280 px. Dan to review feat/single-bite-intro (PR #6) with ?intro&sound.
- 2026-12-15 · Mack + Codex · Verified localhost:3000 shows the new intro once even in tabs that saw the old version. Confirmed replay with ?intro. Dan to review feat/single-bite-intro in PR #6.
- 2026-12-15 · Mack + Codex · Replaced the homepage and preview intro with one cartoon drumstick bite and two comic flashes. Checked at 390 and 1280 px. Dan to review feat/single-bite-intro via intro-preview.html. Older video clips show the previous intro.
- 2026-12-15 · Dan + Claude · Handoff brief added. Live: home page with intro, Pick a branch, 14 branch pages (PR #2). **Next: Mack → Job 1 (hero proposal), then Job 2 (About Us).**
- 2026-12-16 · Mack + Codex · Updated Hero Section Option 2 so the existing crunch bolt uses the intro’s quick recoil/vibration movement; verified the `hero-crunch` animation loads locally. No branch/PR yet; next: review the motion at phone and laptop widths.
- 2026-12-16 · Mack + Codex · Changed the Hero Section Option 2 crunch bolt to a continuous gentle left-to-right tilt with slight drift; verified the animation remains infinite. No branch/PR yet.
- 2026-12-16 · Mack + Codex · Sped up the continuous Hero Section Option 2 crunch-bolt tilt from 2.2s to 1.7s while keeping the same movement. No branch/PR yet.
- 2026-12-16 · Mack + Codex · Re-phased the Hero Section Option 2 crunch-bolt cycle to match the intro movement: neutral → right tilt → neutral → left tilt. No branch/PR yet.
- 2026-12-16 · Mack + Codex · Removed the easing pause and sped the Hero Section Option 2 crunch-bolt cycle to 1.5s linear for steadier movement. No branch/PR yet.
- 2026-12-16 · Mack + Codex · Added the local Inigo Reveal MP4 to Hero Section Option 2; “See the collab” now opens and autoplays it in a closable modal. No branch/PR yet.
- 2026-12-16 · Mack + Codex · Added a local-preview fallback message and explicit media reload before autoplay for the Inigo Reveal video; file:// previews still require localhost serving for MP4 playback. No branch/PR yet.
- 2026-12-16 · Mack + Codex · Added “See our journey” to the story timeline, connected it to the local Milestone Video MP4, added a canplay autoplay retry, and balanced the button-to-timeline spacing. No branch/PR yet.
- 2026-12-16 · Mack + Codex · Matched the “See our journey” button to the larger hero button size. No branch/PR yet.
- 2026-12-16 · Mack + Codex · Extended the dark ambassador background vertically with additional bottom padding before the next section. No branch/PR yet.
- 2026-12-16 · Mack + Codex · Undid the dark ambassador extension and extended the yellow hero background downward with additional bottom padding. No branch/PR yet.
- 2026-12-16 · Mack + Codex · Extended the yellow background through the ambassador section to the bottom arrow boundary and adjusted its text contrast. No branch/PR yet.
- 2026-12-16 · Mack + Codex · Continued the hero’s yellow sunburst background through the ambassador section with matching ray intensity and positioning. No branch/PR yet.
- 2026-12-16 · Mack + Codex · Unified the hero and ambassador sections under one shared ray background so the sunburst continues from the top to the bottom without a seam. No branch/PR yet.
- 2026-12-16 · Mack + Codex · Restored the original hero ray origin while keeping the shared background continuous through the ambassador section at responsive sizes. No branch/PR yet.
- 2026-12-16 · Mack + Codex · Repositioned the continuous ray origin behind the bucket area, shifted right and slightly upward to match the preferred original placement. No branch/PR yet.
- 2026-12-16 · Mack + Codex · Changed the Brand Ambassador label to black with white text and changed “See the collab” to Curry Red. No branch/PR yet.
- 2026-12-16 · Mack + Codex · Added balanced spacing above “See our journey” to match the visual space below it before the timeline. No branch/PR yet.
- 2026-12-16 · Mack + Codex · Reduced the spacing above “See our journey” by 5px. No branch/PR yet.
- 2026-12-16 · Mack + Codex · Reduced the spacing above “See our journey” by another 5px. No branch/PR yet.
- 2026-12-16 · Mack + Codex · Added the shared save-progress workflow files and documented how contributors should save, commit and share project progress. Progress files are local until Mack approves the documentation commit and push.

### Open questions
- Hero gallery reference: Dan to send it (needed for Job 1).
- Branch count: 14 including the food truck, or 14 + a food truck? (needed for About Us)

## 9. Progress workflow

- The installed `save-progress` skill runs when a contributor explicitly asks to “save progress”; it does not run automatically on every commit or push.
- A save-progress run updates `PROGRESS.md`, `progress/TECH-NOTES.md`, `INDEX.md`, `NEXT.md` and relevant plan files, with screenshots and frozen preview links when applicable.
- Progress files must be committed and pushed for other repository contributors to read them.
- Never silently push progress changes. Ask Mack before pushing.
- Before starting a new build or version, ask Dan to confirm its title unless the title was already supplied.
