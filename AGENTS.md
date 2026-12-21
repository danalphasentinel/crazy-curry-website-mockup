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
- 2026-12-18 · Mack + Codex · Synced the workspace to `origin/main` at the latest Hero Option 2 Live build on `feat/homepage-latest-build`; preserved the prior About-page edits in Git stash. Next: make new changes from this updated baseline.
- 2026-12-18 · Mack + Codex · Pulled the exact deployed homepage build from `homepage-latest-build-12-17.vercel.app`, including its proposal hero, ambassador video card, About page, and missing image assets. Next: make edits from this deployed-build baseline.
- 2026-12-18 · Mack + Codex · Removed the opaque ambassador-section background so the hero sunburst continues uninterrupted through the full video background. Verified the local page renders the collab section over the shared ray layer. Next: review the updated visual at phone and laptop widths.
- 2026-12-18 · Mack + Codex · Fixed the remaining ray break by moving the shared `.hero-flow` wrapper below the entire ambassador/video section; the sunburst now covers the hero and video continuously without a cream/white gap. Verified the wrapper bounds locally. Next: review at phone and laptop widths.
- 2026-12-18 · Mack + Codex · Changed the four franchise step cards to black with yellow headings and white copy, removing their red outline and drop shadow. Verified the computed card styles locally.
- 2026-12-18 · Mack + Codex · Changed the four franchise step cards from black to Curry Red while keeping the outline and drop shadow removed.
- 2026-12-18 · Mack + Codex · Changed the franchise step numbers to Turmeric Yellow circles with dark numbers.
- 2026-12-18 · Mack + Codex · Reduced empty social/footer spacing and extended the footer divider across the viewport. Verified locally.
- 2026-12-18 · Mack + Codex · Standardized the reference footer style across index, About, and branch pages: dark background, three-column layout, compact spacing, and full-width divider. Verified locally.
- 2026-12-18 · Mack + Codex · Updated branch visuals: Pick a Branch now uses a yellow ray background, the franchise CTA is solid black without rays, and both corner star accents use the homepage bucket motion. Verified locally.
- 2026-12-18 · Mack + Codex · Matched the Pick a Branch hero colors to the marked reference: red count pill, dark description text, and white search field with Curry Red shadow. Verified locally.
- 2026-12-18 · Mack + Codex · Changed branch count badges to Curry Red, made directory cards Turmeric with no shadows, and added seamless opposing photo-card rows at 22s and 26s. Verified filtering and computed styles locally.
- 2026-12-18 · Mack + Codex · Downloaded the deployed branch data, all 14 branch photos, and shared branch assets into the local workspace; restored the local franchise CTA fields and verified branch photos render locally.
- 2026-12-18 · Mack + Codex · Removed both animated star accents from the branch franchise CTA and verified the local branch directory still renders correctly.
- 2026-12-18 · Mack + Codex · Replaced the removed CTA stars with two animated red-and-white lightning-bolt accents matching the homepage crunch effect. Verified locally.
- 2026-12-18 · Mack + Codex · Removed the visible gap in the lower photo row by adding a third seamless repeat and matched both opposing rows to the same 22-second speed. Verified track widths locally.
- 2026-12-18 · Mack + Codex · Moved both CTA lightning effects farther outside the yellow card and horizontally flipped the lower-left effect to match the reference. Verified positions locally.
- 2026-12-18 · Mack + Codex · Repositioned the CTA lightning effects to the reference layout: upper-right and lower-left, sitting on the card-edge positions outside the yellow card. Verified locally.
- 2026-12-18 · Mack + Codex · Matched the CTA lightning effects to the reference line endpoints: upper-right and lower-left, straddling the card edges while keeping the guide marks out of the rendered page. Verified locally.
- 2026-12-18 · Mack + Codex · Moved the CTA lightning effects to the full guide-line endpoints: fully outside the card at the upper-right and lower-left, with the lower effect flipped. Verified locally.
- 2026-12-18 · Mack + Codex · Shifted the upper-right lightning effect 5px farther right and tilted it left, keeping its motion unchanged. Verified locally.
- 2026-12-18 · Mack + Codex · Reduced the upper-right lightning effect tilt to a subtle 6° left while preserving the 5px right shift and animation. Verified locally.
- 2026-12-18 · Mack + Codex · Reduced the lower-left lightning effect to a subtle 6° left tilt while preserving its horizontal flip, position, and animation. Verified locally.
- 2026-12-18 · Mack + Codex · Increased the lower-left lightning effect tilt to 12° left while preserving its horizontal flip, position, and animation. Verified locally.
- 2026-12-18 · Mack + Codex · Set the lower-left lightning effect to a 45° left tilt while preserving its horizontal flip, position, and animation. Verified locally.
- 2026-12-18 · Mack + Codex · Increased the lower-left lightning effect tilt by 15° to 60° left while preserving its horizontal flip, position, and animation. Verified locally.
- 2026-12-18 · Mack + Codex · Increased the lower-left lightning effect tilt by another 15° to 75° left while preserving its horizontal flip, position, and animation. Verified locally.
- 2026-12-18 · Mack + Codex · Moved the lower-left lightning effect 7px farther left while preserving its 75° tilt, horizontal flip, and animation. Verified locally.
- 2026-12-18 · Mack + Codex · Moved the lower-left lightning effect 4px up and 5px farther left while preserving its 75° tilt, horizontal flip, and animation. Verified locally.
- 2026-12-18 · Mack + Codex · Moved the lower-left lightning effect another 5px up while preserving its horizontal position, 75° tilt, flip, and animation. Verified locally.
- 2026-12-18 · Mack + Codex · Moved the lower-left lightning effect 10px down while preserving its horizontal position, 75° tilt, flip, and animation. Verified locally.
- 2026-12-18 · Mack + Codex · Straightened all branch cards and changed their photo frames to square 1:1 crops while preserving the drifting card rows. Verified locally.
- 2026-12-18 · Mack + Codex · Changed every branch-detail hero background from red rays to the same Turmeric yellow ray treatment used across the site, with dark back-link text and red branch titles. Verified locally.
- 2026-12-18 · Mack + Codex · Matched the live branch-detail structure: yellow branch hero, in-page “More Crazy Curry branches” section, shared franchise CTA, and the standardized three-column footer. Verified locally against the live SM Nagtahan page.
- 2026-12-18 · Mack + Codex · Added the live branch-page scroll effect: the opening photo starts edge-to-edge and shrinks into a rounded branch card as the page scrolls, with responsive mobile behavior while retaining the yellow background and standardized footer. Verified locally.
- 2026-12-18 · Mack + Codex · Matched the branch detail lower sections to the supplied references: simplified the yellow “More Crazy Curry branches” list and replaced the yellow “Own a piece” card with the dark “Yours could be next!” CTA while keeping the approved footer. Verified locally.
- 2026-12-18 · Mack + Codex · Added the reference hover interaction to branch links: the yellow branch list now fades neighboring rows and shows the hovered branch photo in a floating preview. Verified locally.
- 2026-12-18 · Mack + Codex · Kept the “More Crazy Curry branches” and “Yours could be next!” reference headings on one line with responsive sizing. Verified locally.
- 2026-12-18 · Mack + Codex · Locked each branch-list row to one line, keeping the branch name left-aligned and city right-aligned to match the supplied reference. Verified locally.
- 2026-12-18 · Mack + Codex · Corrected the branch-list CSS cascade so the reference section renders as a clean single-column list with one branch per divider row instead of a grid/card layout. Verified locally.
- 2026-12-18 · Mack + Codex · Enlarged the “More Crazy Curry branches” heading while keeping it on one line. Verified locally.
- 2026-12-18 · Mack + Codex · Fixed the branch-page sunburst visibility by placing the ray layer above the yellow background and the page content above the rays. This applies to the directory and every branch detail page. Verified locally.
- 2026-12-18 · Mack + Codex · Replaced the non-rendering branch SVG mask with a CSS repeating-conic-gradient sunburst so the rays display reliably in browsers on the directory and every branch detail page. Verified locally.
- 2026-12-18 · Mack + Codex · Restored the approved “Own a piece of the craziness” CTA on the main branch directory while keeping “Yours could be next!” on individual branch pages. Verified locally.
- 2026-12-18 · Mack + Codex · Removed the individual branch-page “Now open!” animation and added matching animated red-and-white lightning effects to each branch hero photo. Verified locally.
- 2026-12-18 · Mack + Codex · Matched the lower branch-photo lightning effect to the previously approved flipped 75° left angle. Verified locally.
- 2026-12-18 · Mack + Codex · Moved the bottom branch-photo lightning effect 50px upward from the prior position while preserving its flipped 75° angle and animation. Verified locally.
- 2026-12-18 · Mack + Codex · Moved the bottom branch-photo lightning effect another 20px upward while preserving its flipped 75° angle and animation. Verified locally.
- 2026-12-18 · Mack + Codex · Moved the bottom branch-photo lightning effect 10px upward and 10px right while preserving its flipped 75° angle and animation. Verified locally.
- 2026-12-18 · Mack + Codex · Moved the bottom branch-photo lightning effect another 10px right while preserving its vertical position, flipped 75° angle, and animation. Verified locally.
- 2026-12-18 · Mack + Codex · Moved the bottom branch-photo lightning effect 20px left while preserving its vertical position, flipped 75° angle, and animation. Verified locally.
- 2026-12-18 · Mack + Codex · Moved the upper branch-photo lightning effect 15px upward while preserving its angle and animation. Verified locally.
- 2026-12-18 · Mack + Codex · Matched both branch-photo bolt effects to the #CHICKITOUT pill’s 2.6-second eased nudge animation while preserving the lower bolt’s horizontal flip. Verified locally.
- 2026-12-18 · Mack + Codex · Undid the #CHICKITOUT pill animation change on the branch-photo bolts and restored their prior 1.5-second crunch motion, keeping all positions unchanged. Verified locally.
- 2026-12-18 · Mack + Codex · Applied the #CHICKITOUT pill’s eased nudge motion to both branch-photo bolts through alignment-safe keyframes, preserving their existing angles and positions. Verified locally.
- 2026-12-18 · Mack + Codex · Hid both branch-photo bolts until the hero photo fully completes its scroll transition, then reveals them at the completed state. Verified locally.
- 2026-12-18 · Mack + Codex · Added an About-page “Play with sound” button that unmutes and resumes the milestone video on demand. Verified locally.
- 2026-12-18 · Mack + Codex · Standardized the homepage rolling-label button effect across every button on the branch directory, branch details, and About page. Verified locally.
- 2026-12-18 · Mack + Codex · Fixed the dynamically generated “Franchise with us” button so it receives the same rolling-label effect after the branch CTA renders. Verified locally.
- 2026-12-18 · Mack + Codex · Removed rotation from the Franchise and #ChickItOut hover treatments, keeping only level lift and scale. Verified locally.
- 2026-12-18 · Mack + Codex · Removed the remaining CTA wiggle animation from Franchise with us buttons, keeping the hover treatment level. Verified locally.
- 2026-12-18 · Mack + Codex · Fixed the About video sound button to retain the shared rolling-label animation after activation. Verified locally.
- 2026-12-18 · Mack + Codex · Matched the About video sound button to the homepage video’s expanding play-pill interaction. Verified locally.
- 2026-12-18 · Mack + Codex · Changed the inline Inigo video control to play sound in place and toggle to Mute without opening a second video modal. Verified locally.
- 2026-12-18 · Mack + Codex · Updated homepage and About video controls with red circular volume icons that expand on hover to show Play with sound or Mute. Verified locally.
- 2026-12-18 · Mack + Codex · Set both video controls to use the muted icon by default, switch to the volume icon while audible, and toggle their expanded labels between Play with sound and Mute. Verified locally.
- 2026-12-18 · Mack + Codex · Kept both video controls Curry Red on hover so only the white icon and label interaction changes. Verified locally.
- 2026-12-18 · Mack + Codex · Removed the homepage video card’s forced-open label so both video controls stay circular until hovered, including after full scroll. Verified locally.
- 2026-12-18 · Mack + Codex · Aligned homepage accent colors with the supplied black, turmeric, cream, Curry Red, and white reference palette without changing layout or interactions. Verified locally.
- 2026-12-21 · Mack + Codex · Applied the supplied consistency reference across active pages: black header/footer, transparent yellow logo treatment, yellow navigation, and Curry Red/Turmeric CTA styling in index.html, branch.html, and about.html. No push or PR yet; next: review at phone and laptop widths.
- 2026-12-21 · Mack + Codex · Undid the consistency-pass changes limited to the shared footer logo and footer link styling; header, navigation, CTA, and page content remain unchanged. No push or PR yet; next: review the footer.
- 2026-12-21 · Mack + Codex · Replaced the active-page header logo presentation with the supplied Crazy Curry wordmark asset; footer logo remains unchanged. No push or PR yet; next: review the header at phone and laptop widths.
- 2026-12-21 · Mack + Codex · Blended the supplied header wordmark into the dark navigation with screen blending and removed its source-image guide line. No push or PR yet; next: review the header at phone and laptop widths.
- 2026-12-21 · Mack + Codex · Swapped the blended header wordmark to the newer supplied Crazy Curry image; footer and layout unchanged. No push or PR yet; next: review the header at phone and laptop widths.
- 2026-12-21 · Mack + Codex · Shrunk the blended header wordmark from 330px to a responsive maximum of 240px across the active pages; footer unchanged. No push or PR yet; next: review the header at phone and laptop widths.
- 2026-12-21 · Mack + Codex · Reduced the blended header wordmark again to a responsive maximum of 180px across the active pages; footer unchanged. No push or PR yet; next: review the header at phone and laptop widths.
- 2026-12-21 · Mack + Codex · Applied the same blended Crazy Curry wordmark and responsive 180px sizing to the footer across the active pages; footer pill styling removed. No push or PR yet; next: review header and footer at phone and laptop widths.
- 2026-12-21 · Mack + Codex · Renamed the active-page navigation labels Menu to Home and About to Story in headers and footers; links unchanged. No push or PR yet; next: review navigation wording at phone and laptop widths.
- 2026-12-21 · Mack + Codex · Replaced the homepage hero copy with the supplied “The first and original CURRY-FRIED chicken.” treatment while preserving both hero buttons. No push or PR yet; next: review hero copy at phone and laptop widths.
- 2026-12-21 · Mack + Codex · Restyled the homepage hero to match the supplied reference with a rounded black panel, Crazy Curry wordmark, left-aligned copy/buttons, and bucket artwork on the right. No push or PR yet; next: review the hero at phone and laptop widths.
- 2026-12-21 · Mack + Codex · Changed the full homepage hero background from yellow rays to solid black to match the supplied reference; hero panel and buttons remain unchanged. No push or PR yet; next: review the black hero at phone and laptop widths.
- 2026-12-21 · Mack + Codex · Set the Inigo section to a yellow background with the existing ray treatment while keeping the hero black. No push or PR yet; next: review the Inigo section at phone and laptop widths.
- 2026-12-21 · Mack + Codex · Compressed the homepage hero headline to two lines by keeping “CURRY-FRIED chicken.” together on the second line. No push or PR yet; next: review headline wrapping at phone and laptop widths.
- 2026-12-21 · Mack + Codex · Locked the homepage hero headline into two explicit rows and reduced the second-row font size so “CURRY-FRIED chicken.” stays together. No push or PR yet; next: review headline wrapping at phone and laptop widths.
- 2026-12-21 · Mack + Codex · Enlarged the homepage hero chicken-and-bucket artwork so it stays prominent after the headline changes, with a contained mobile size. No push or PR yet; next: review the artwork at phone and laptop widths.
- 2026-12-21 · Mack + Codex · Reverted the homepage chicken-and-bucket artwork to its prior sizing before the enlargement; headline and other hero styling unchanged. No push or PR yet; next: review the artwork at phone and laptop widths.
- 2026-12-21 · Mack + Codex · Kept the larger homepage chicken-and-bucket artwork and reduced the hero headline sizing so the artwork remains prominent while the two-line copy fits. No push or PR yet; next: review the hero at phone and laptop widths.
- 2026-12-21 · Mack + Codex · Matched the hero headline and kicker to the Crazy Curry Bounce hand-drawn font used in the supplied reference while preserving the two-row layout and artwork sizing. No push or PR yet; next: review the hero typography.
- 2026-12-21 · Mack + Codex · Straightened the homepage hero kicker and headline by removing the typography tilt; artwork and buttons remain unchanged. No push or PR yet; next: review the level hero text.
- 2026-12-21 · Mack + Codex · Removed the remaining desktop skew override so the homepage hero typography is level at all viewport sizes. No push or PR yet; next: review the level hero text.
- 2026-12-21 · Mack + Codex · Increased the homepage hero “The first and original” kicker to reach the supplied guide length while keeping the main headline and artwork unchanged. No push or PR yet; next: review the kicker scale.
- 2026-12-21 · Mack + Codex · Extended the homepage hero kicker again so “The first and original” aligns with the full supplied guide line. No push or PR yet; next: review the kicker scale.
- 2026-12-21 · Mack + Codex · Tightened the vertical spacing between the enlarged hero kicker and the main headline. No push or PR yet; next: review the headline spacing.
- 2026-12-21 · Mack + Codex · Reduced only the homepage hero “The first and original” kicker while keeping the main “CURRY-FRIED chicken.” headline at its approved size. No push or PR yet; next: review the type hierarchy.
- 2026-12-21 · Mack + Codex · Extended the reduced hero kicker toward the supplied line endpoint while keeping it smaller than the main headline. No push or PR yet; next: review the kicker alignment.
- 2026-12-21 · Mack + Codex · Reduced the hero kicker to the smaller size indicated by the latest annotation while leaving the main headline unchanged. No push or PR yet; next: review the kicker endpoint.
- 2026-12-21 · Mack + Codex · Increased the hero kicker slightly from the latest smaller setting while leaving the main headline unchanged. No push or PR yet; next: review the kicker scale.
- 2026-12-21 · Mack + Codex · Set the hero kicker to reach the exact right endpoint shown in the latest annotation while leaving the main headline unchanged. No push or PR yet; next: review the kicker endpoint.
- 2026-12-21 · Mack + Codex · Increased the hero kicker again per the latest request, leaving the main headline and artwork untouched. No push or PR yet; next: review the kicker scale.
- 2026-12-21 · Mack + Codex · Set the hero kicker back to the annotated endpoint so it stops at the requested line instead of extending beyond it. No push or PR yet; next: review the endpoint.
- 2026-12-21 · Mack + Codex · Reduced the homepage hero top line by exactly 2px, leaving the main headline and artwork unchanged. No push or PR yet; next: review the final kicker size.
- 2026-12-21 · Mack + Codex · Reduced the homepage hero top line by another 2px, leaving the main headline and artwork unchanged. No push or PR yet; next: review the kicker size.
- 2026-12-21 · Mack + Codex · Set the homepage hero top-line reduction to 1px from the prior size, leaving the main headline and artwork unchanged. No push or PR yet; next: review the kicker size.
- 2026-12-21 · Mack + Codex · Added 1px back to the homepage hero top line, leaving the main headline and artwork unchanged. No push or PR yet; next: review the kicker size.
- 2026-12-21 · Mack + Codex · Reduced the homepage hero top line by 1px, leaving the main headline and artwork unchanged. No push or PR yet; next: review the kicker size.
- 2026-12-21 · Mack + Codex · Centered only the Crazy Curry logo within the hero copy area; all other hero styling remains unchanged. No push or PR yet; next: review the logo alignment.
- 2026-12-21 · Mack + Codex · Reduced the homepage hero top line by 1px while keeping the centered logo and all other hero styling unchanged. No push or PR yet; next: review the final top-line size.
- 2026-12-21 · Mack + Codex · Reduced the homepage hero top line by another 1px while keeping the centered logo and all other hero styling unchanged. No push or PR yet; next: review the top-line size.
- 2026-12-21 · Mack + Codex · Balanced the desktop hero’s top and bottom spacing by shifting only the left logo, headline, and buttons downward; artwork and sizing remain unchanged. No push or PR yet; next: review the hero balance.
- 2026-12-21 · Mack + Codex · Blended the hero logo into the dark background and sharpened its color contrast without changing the rest of the hero. No push or PR yet; next: review the logo treatment.
- 2026-12-21 · Mack + Codex · Replaced the hero logo’s opaque black-background asset with a transparent cutout so the rectangle is removed completely; sharpening remains applied. No push or PR yet; next: review the clean logo edges.
- 2026-12-21 · Mack + Codex · Removed the marked header “Find a branch” button and moved the remaining navigation links to the right while keeping the Crazy Curry logo separate. No push or PR yet; next: review the header alignment.
- 2026-12-21 · Mack + Codex · Changed only the hero “Franchise with us” button to a Turmeric Yellow background with Curry Red text. No push or PR yet; next: review the button styling.
- 2026-12-21 · Mack + Codex · Repositioned the Inigo section sunburst origin to the center behind the video card. No push or PR yet; next: review the ray origin.
- 2026-12-21 · Mack + Codex · Anchored the Inigo sunburst origin to the video card’s measured center so it appears behind the video during the initial sticky view instead of only at the end of the scroll. No push or PR yet; next: review the scroll behavior.
- 2026-12-21 · Mack + Codex · Restored the Inigo sticky scroll effect and fixed the ray-position update so the sunburst remains anchored behind the video’s initial card state. No push or PR yet; next: review the scroll behavior.
- 2026-12-21 · Mack + Codex · Changed the homepage “Franchise with us” button label to black while keeping its yellow background. No push or PR yet; next: review the hero CTA.
- 2026-12-21 · Mack + Codex · Linked the homepage header and footer Careers navigation items to the supplied Vercel Careers URL. No push or PR yet; next: review the external Careers link.
- 2026-12-21 · Mack + Codex · Reduced the homepage hero top line by another 1px while keeping the centered logo and all other hero styling unchanged. No push or PR yet; next: review the top-line size.

### Open questions
- Hero gallery reference: Dan to send it (needed for Job 1).
- Branch count: 14 including the food truck, or 14 + a food truck? (needed for About Us)

## 9. Progress workflow

- The installed `save-progress` skill runs when a contributor explicitly asks to “save progress”; it does not run automatically on every commit or push.
- A save-progress run updates `PROGRESS.md`, `progress/TECH-NOTES.md`, `INDEX.md`, `NEXT.md` and relevant plan files, with screenshots and frozen preview links when applicable.
- Progress files must be committed and pushed for other repository contributors to read them.
- Never silently push progress changes. Ask Mack before pushing.
- Before starting a new build or version, ask Dan to confirm its title unless the title was already supplied.
