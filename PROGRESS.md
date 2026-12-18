# Crazy Curry · Website V2 · Progress

⚪ Planned · 🟡 Working · 🟢 Done · 🔴 Blocked

Newest on top.

## 2026-12-18 · Style reference board

🟢 Done (local only, branch `feat/v2-style-reference`, not pushed)

**First plan:** Dan sent 3 things:
- his logo lockups;
- a page sketch with rounded section cards and a red final call to action;
- a sharper team photo.

He wanted one style board to follow, with the big logo over faded Crazy Curry photos in the hero. [Plan](../../plans/2026-12-18-v2-style-reference.md)

**What changed:**
- Before: the home page uses full-width colour blocks and a floating menu pill. [V2 hero](../../progress/2026-12-18/v2-hero-1440.webp)
- After: a new board page, [style-reference.html](style-reference.html), shows the new direction.
  - A solid black header bar.
  - A hero card with the big logo over 8 faded photos.
  - Every section is a rounded card with white gaps between them.
  - A red closing card with a big yellow "CRAZY".
  - The 3 logo lockups, the colours (draft), the type (Inter, to confirm), the buttons and 8 layout rules.
- All words come from the V2 page. Nothing is invented.

**Pictures:** [desktop](../../progress/2026-12-18/v2-style-reference-1440.png) · [phone](../../progress/2026-12-18/v2-style-reference-phone.png)

**Next:** Dan reviews the board. Then the home page is rebuilt to match it.

## 2026-12-18 · V2 home page, built from scratch

🟢 Done · Online at **https://crazy-curry-v2.vercel.app** · pushed to GitHub branch [`feat/v2-from-scratch`](https://github.com/danalphasentinel/crazy-curry-website-mockup/tree/feat/v2-from-scratch) (commit [267a888](https://github.com/danalphasentinel/crazy-curry-website-mockup/commit/267a888)).

The link does not update by itself on a push yet. Vercel could not connect to the GitHub repo, so each update needs a manual redeploy.

**First plan:** Dan sent 9 style frames (a zip). He wanted a fresh home page that follows them. [Plan](../../plans/2026-12-18-website-v2-from-scratch.md)

**What changed:**
- Before: the V1 home page had wobbly letters, sunbursts and many effects stacked together. [V1 screenshot](../../progress/2026-12-17/vercel-homepage-latest-1280.webp)
- After: a clean, bold page in the new style.
  - Black, yellow and cream color blocks.
  - Big plain headings.
  - Rounded photo cards. Some are tilted, with lightning bolts.
- The hero copies frame 32: big logo, flying bucket, red bolts, "The first and original CURRY-FRIED chicken."
- All words come from V1. Nothing new is invented.

**Sections, in order:**
1. Hero (black)
2. Food (yellow)
3. Inigo Pascual (black, with a video button)
4. Our story (cream)
5. Branches (yellow, 14 photo cards with search)
6. Franchise (black, with the mascot)
7. Careers (cream)
8. Footer (#ChickItOut)

**Screenshots:** [hero](../../progress/2026-12-18/v2-hero-1440.webp) · [food](../../progress/2026-12-18/v2-food-1440.webp) · [Inigo](../../progress/2026-12-18/v2-inigo-1440.webp) · [story](../../progress/2026-12-18/v2-story-1440.webp) · [branches](../../progress/2026-12-18/v2-branches-1440.webp) · [franchise](../../progress/2026-12-18/v2-franchise-1440.webp) · [careers](../../progress/2026-12-18/v2-careers-1440.webp) · [footer](../../progress/2026-12-18/v2-footer-1440.webp) · [phone branches](../../progress/2026-12-18/v2-branches-phone.webp) · [phone menu](../../progress/2026-12-18/v2-menu-phone.webp)

**Where the files are:** `outputs/website-v2/`. The page is `index.html`. The look is in `styles.css`. The small scripts are in `main.js`.

**Still to confirm:**
- The heading font (Inter, taken from the frames).
- The colors (draft).
- The branch count (14 or 15).
- The menu and prices.
- The opening hours.
- The TikTok handle.

Tech notes:
- Inter loads from Google Fonts for now. Host it ourselves before launch.
- The logo colors are recolors of our traced SVG.
- The bolts are our red-bolt SVG.
