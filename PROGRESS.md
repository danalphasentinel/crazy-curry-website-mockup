# Crazy Curry · Progress

⚪ Planned · 🟡 Working · 🟢 Done · 🔴 Blocked

Shared by Dan and Mack. Newest entry on top. Say **"save progress"** in Claude Code to add one (skill: [.claude/skills/save-progress](.claude/skills/save-progress/SKILL.md)). Always `git pull` first.

## 2026-12-18 · Branch pages: Figma notes (branch feat/branch-figma-notes)

- 🟢 Done · **AI/team** · The franchise headline now pops one word: "NEXT!" on each branch page, "CRAZINESS" on Pick a branch. The word grows while the rest dims.
- 🟢 Done · **AI/team** · The "Own a piece" card on Pick a branch lost its red shadow and got wider with a bigger headline.
- Rolling buttons were already done by Mack (ec3c4f2), so they stay as he built them.
- Before/after: [branch before](progress/2026-12-18/figma-notes-before-branch-cta.jpg) → [after](progress/2026-12-18/figma-notes-after-branch-cta.jpg) · [card before](progress/2026-12-18/figma-notes-before-directory-card.jpg) → [after](progress/2026-12-18/figma-notes-after-directory-card.jpg) · [phone](progress/2026-12-18/figma-notes-after-directory-phone.jpg)
- Plan (on Dan's PC): `Crazy Curry/plans/2026-12-18-branch-page-figma-notes.md`

## 2026-12-16 · 16:55 · Hero Option 2 Live

> **Quick update from Dan 💬**
>
> The new Crazy Curry home page is up on our preview link ✅
> It opens with a quick chicken bite, then a bright yellow page with big red letters: "Curry fried chicken" 🍗
> Inigo's part is on the same yellow now.
> Press "See the collab" for Inigo's video. Press "See our journey" for our story.
> We checked it on laptop and phone sizes. Both videos play.
> 😅 The two videos were very big, so the page uses small copies that load faster.
> 😅 The story video says 15 branches but the page says 14. I need to confirm which is right.
> Mack made more hero changes after this went up. Those are not on the link yet.
> ⏭️ Next: look at Mack's newer version and choose.

**See it:** https://crazy-curry-website-mockup.vercel.app (our preview link, not the client's own website)

| Time | What happened | How long | Why |
| --- | --- | --- | --- |
| 10:24 | Mack put Hero Section Option 2 on GitHub | | So it could be reviewed |
| ~11:00 | Brought Mack's work onto Dan's PC and tested both video buttons | | To review it before changing the link |
| 11:13 | Built it into the home page with small video copies | | The originals are 273 MB and 265 MB, too big for a web page |
| 11:14 | Merged into `main` | | Dan asked for it to go live |
| ~11:20 | Put it online and tested it on laptop and phone sizes | | Proof that it works online |
| 12:24 | Mack pushed a newer hero version | | Not on the link yet |
| 16:53 | Made and tested a saved copy of the page | | So this version can still be opened later |

- 🟢 Done · **AI/team** · The home page is [index.html](index.html). Merged in [PR #7](https://github.com/danalphasentinel/crazy-curry-website-mockup/pull/7), which also brought in the shorter intro from [PR #6](https://github.com/danalphasentinel/crazy-curry-website-mockup/pull/6).
- 🟢 Done · **AI/team** · Saved copy and one-file email version (on Dan's PC: `Crazy Curry/outputs-links/snapshots/2026-12-16-hero-option-2-live/`). The email version is a frozen view: its buttons and videos do not work.
- 🟡 Working · **Mack** · Newer hero version on [feat/hero-option-2-review](https://github.com/danalphasentinel/crazy-curry-website-mockup/tree/feat/hero-option-2-review) ([44a8266](https://github.com/danalphasentinel/crazy-curry-website-mockup/commit/44a8266)): chicken-and-bucket cutout, no rooster, yellow franchise section. Not merged, not live.
- 🟡 Working · **AI/team** · The branch page demo is on GitHub at [feat/branch-page-motion](https://github.com/danalphasentinel/crazy-curry-website-mockup/tree/feat/branch-page-motion). Not merged.
- Plan (on Dan's PC: `Crazy Curry/plans/2026-12-16-hero-option-2-live.md`) · Tech details: [TECH-NOTES](progress/TECH-NOTES.md)

**Waiting on (Dan):** 14 or 15 branches · whether Mack's newer hero replaces this one · whether [PR #4](https://github.com/danalphasentinel/crazy-curry-website-mockup/pull/4) can be closed · review of About Us, [PR #5](https://github.com/danalphasentinel/crazy-curry-website-mockup/pull/5).

**Next**
1. Dan compares Mack's newer hero with the live page.
2. Dan confirms the branch count, then the page or the video gets fixed.
3. Dan reviews About Us.

**Before → after**

| | Before | After |
| --- | --- | --- |
| Laptop | ![Red hero on a laptop](progress/2026-12-16/index-before-laptop-top.webp) | ![Yellow hero on a laptop](progress/2026-12-16/index-after-laptop-top.webp) |
| Inigo section | ![Dark Inigo section](progress/2026-12-16/index-before-ambassador.webp) | ![Yellow Inigo section](progress/2026-12-16/index-after-ambassador.webp) |
| Phone | ![Red hero on a phone](progress/2026-12-16/index-before-phone-top.webp) | ![Yellow hero on a phone](progress/2026-12-16/index-after-phone-top.webp) |

Before: [e553ba0](https://github.com/danalphasentinel/crazy-curry-website-mockup/commit/e553ba0) · After: [55314ca](https://github.com/danalphasentinel/crazy-curry-website-mockup/commit/55314ca)

## 2026-12-16 · 11:20 · Hero Option 2 becomes the home page

> **Quick update from Dan 💬**
>
> The home page has a new first screen 🍗
> It is bright yellow now, with big red letters that say "Curry fried chicken".
> Press "See the collab" to watch Inigo's video. Press "See our journey" to watch our story.
> "Find a branch" still opens the branch page.

- 🟢 Done · **AI/team** · Mack's Hero Section Option 2 moved into [index.html](index.html), with the single-bite intro in yellow.
- 🟢 Done · **AI/team** · Web-size videos (6 MB and 19 MB) in [media/web/](media/web/). The full-size originals stay on the branch `feat/hero-option-2-review`.
- 🟡 Working · **You** · The "our journey" video says 15 branches. The page says 14. Which one is right?
- Previous version: commit [e553ba0](https://github.com/danalphasentinel/crazy-curry-website-mockup/commit/e553ba0)

## 2026-12-16 · 10:42 · Hero Section Option 2

> **Quick update from Dan 💬**
> - I now have a shared progress trail for this Crazy Curry work ✅
> - The Hero Section Option 2 review files are on Dan’s GitHub branch.
> - The page has the continuous yellow ray background and the updated ambassador section.
> - The crunch bolt keeps moving in a faster, steady tilt.
> - The collab and journey buttons open their local videos.
> - The videos are stored with Git LFS so GitHub can handle them.
> - The current branch is ready for review, not merged into `main`.
> - Screenshots and a frozen email preview were not created in this baseline.
> - Next ⏭️ Dan reviews the branch and confirms the preferred hero direction.

### Steps done

| Time | What happened | How long | Why |
|---|---|---:|---|
| 10:42 | Created the shared progress structure |  | So future contributors have one place to look. |
| 10:42 | Recorded the current Hero Section Option 2 checkpoint |  | So Dan can review the branch with context. |
| 10:42 | Linked the pushed branch and commit |  | So the review location is easy to find. |

### What changed

- Added the review files in [Hero Section Option 1.html](<Hero Section Option 1.html>) and [Hero Section Option 2.html](<Hero Section Option 2.html>).
- Added the local review videos under [media/](https://github.com/danalphasentinel/crazy-curry-website-mockup/tree/feat/hero-option-2-review/media).
- Added Git LFS rules in [.gitattributes](<.gitattributes>) for the MP4 files.
- Recorded the current handoff history in [AGENTS.md](<AGENTS.md>).

### Owner to confirm / Waiting on

- Dan: confirm the hero direction and whether this review branch should become a pull request.
- Dan: send the missing hero gallery reference required by the handoff brief.

### Next

1. Review the branch at the GitHub link above.
2. If approved, open a pull request into `main`; do not merge it from this workflow.
3. On the next “save progress” request, create the full frozen preview, screenshots, technical notes and handoff files.

### Before → after

Screenshots were skipped for this baseline because no durable project screenshot files were available during setup. They will be captured by the next full save-progress run.

### Where to see it

- Local preview: [Hero Section Option 2.html](<Hero Section Option 2.html>).
- GitHub branch: [feat/hero-option-2-review](https://github.com/danalphasentinel/crazy-curry-website-mockup/tree/feat/hero-option-2-review).
- Commit: [24525fd](https://github.com/danalphasentinel/crazy-curry-website-mockup/commit/24525fd).

## 2026-12-15 · Handoff brief for Mack

> **Quick update from Dan 💬**
>
> Mack can now pick up the site on his own ✅
> I put one "Handoff brief" in the repo that his Claude or Codex reads by itself.
> It says what's built, what to do next (new hero section, then the About Us page) and the rules.
> He just pulls the latest and says "Read AGENTS.md and continue".
> 😅 Still needed from me: the hero reference and the right branch count.
> ⏭️ Next: Mack builds the hero proposal.

- 🟢 Done · **AI/team** · Handoff brief: [AGENTS.md](AGENTS.md) · live: https://crazy-curry-website-mockup.vercel.app/handoff.html · [PR #3](https://github.com/danalphasentinel/crazy-curry-website-mockup/pull/3) · Plan (on Dan's PC: `Crazy Curry/plans/2026-12-15-crazy-curry-handoff-brief.md`) · [screenshot](progress/2026-12-15/handoff-brief-page.webp)
- 🟢 Done · A fresh Claude with no background read the brief and named the right jobs and files. It also found 6 gaps, which were fixed before the push.
- 🔴 Blocked · **You** · Hero gallery reference for Mack. Is it 14 branches plus a food truck, or 14 including it?

## 2026-12-15 · 11:10 · Live preview link for Mack

> **Quick update from Dan 💬**
>
> The new Crazy Curry site has a link now ✅ https://crazy-curry-website-mockup.vercel.app
> It opens with the chicken-bite intro, then the new home page 🍗
> "Branches" and "Find a branch" open the new branch list, and each card opens that branch's page.
> The intro plays once per visit, so going back home doesn't replay it.
> Mack can open it with no login.
> 😅 Pushes don't update the link by themselves yet. That needs one GitHub connection in Vercel.
> ⏭️ Next: connect GitHub in Vercel, then Mack builds the other pages.

| Time | What happened | How long | Why |
| --- | --- | --- | --- |
| 10:20 | Moved the intro onto the home page and pointed the branch buttons at the new page | ~20 min | Dan wanted the three outputs to work together |
| 10:40 | Clicked through it in Chrome on this PC: 0 broken links | ~5 min | Prove it works before pushing |
| 10:50 | Pushed and merged into main (PR #2) | ~2 min | Dan said "push it" |
| 11:05 | Dan approved the Vercel login. Created the project, deployed and turned off the login wall | ~10 min | So Mack can open it |
| 11:10 | Tested the live link the same way: 0 broken links | ~3 min | Proof it works online |

- 🟢 Done · **AI/team** · Live link: https://crazy-curry-website-mockup.vercel.app · Plan (on Dan's PC: `Crazy Curry/plans/2026-12-15-crazy-curry-vercel-link-intro-home-branches.md`) · [PR #2](https://github.com/danalphasentinel/crazy-curry-website-mockup/pull/2)
- 🔴 Blocked · **You** · Connect GitHub in Vercel so pushes update the link by themselves.

| Live intro | Live home | Pick a branch | Branch page |
| --- | --- | --- | --- |
| ![](progress/2026-12-15/live-intro.webp) | ![](progress/2026-12-15/live-home.webp) | ![](progress/2026-12-15/live-pick-a-branch.webp) | ![](progress/2026-12-15/live-branch-page.webp) |

Previous version: [debc8a8](https://github.com/danalphasentinel/crazy-curry-website-mockup/commit/debc8a8) · This version: [f895e8e](https://github.com/danalphasentinel/crazy-curry-website-mockup/commit/f895e8e)

## 2026-12-15 · 10:47 · Weekly board is live

**Quick update from Dan 💬**
> I put our Tuesday–Saturday plan on its own [Crazy Curry board](https://crazy-curry-weekly-board.vercel.app). Managers can open it without signing in. The restaurant site is unchanged. Card moves stay in each person's browser.

🟢 Done: [Six-card weekly plan](plans/2026-12-15-weekly-board.md) · [Local board](outputs/weekly-board.html) · [Board screenshot](progress/2026-12-15/weekly-board-after.png).
No earlier board screenshot exists. No Git commit: the board sits outside the restaurant website repository.

**Next — AI/team:** verify moving a card by dragging it. No action needed from Dan.
[Checks and limits](progress/TECH-NOTES.md)

Earlier notes from that morning:

- 2026-12-15: One-week game plan (on Dan's PC: `Crazy Curry/plans/2026-12-15-weekly-board.md`) — text draft ready for review.

- Weekly board schedule shortened to Dec 15–19. Saturday now includes the final walkthrough: updated plan (on Dan's PC: `Crazy Curry/plans/2026-12-15-weekly-board.md`).

- Built [weekly HTML board](outputs/weekly-board.html) locally; not published.
- Weekly board deployed and verified: https://crazy-curry-weekly-board.vercel.app

## 2026-12-15 · 10:05 · Branch pages, intro preview and the "Pick a branch" page

> **Quick update from Dan 💬**
>
> The website mockup is on GitHub now ✅
> Every one of the 14 branches has its own page 🍗
> There's also a "Pick a branch" page with a search box and the branches grouped by region.
> I built a fun chicken-bite intro too. It's only a preview for now and not on the home page yet.
> I also took out the white outlines on the home page, so it looks cleaner.
> 😅 Still stuck: no real branch photos yet, so the cards show the rooster and say "Photo soon".
> The menu, opening hours and TikTok handle are still missing too.
> ⏭️ Next: decide if the "Pick a branch" page goes into the main version.

| Time | What happened | How long | Why |
| --- | --- | --- | --- |
| 14 Dec 13:25 | Put the mockup (v1 to v3, hero and gradient options) on GitHub | — | So the work is saved and the Grok bot can read it |
| 14 Dec 16:14 | Added 14 branch pages, the intro preview and removed the white outlines | ~49 min | Follow the branch wireframe and Dan's notes |
| 14 Dec 16:26 | Merged that work into the main version (pull request #1) | ~12 min | Approved, so it became the main version |
| 14 Dec 16:44 | Built the "Pick a branch" page on the redesign branch | ~18 min | Before, the page showed only a bare list of names |
| 15 Dec 10:00 | Ran the preview again and took before/after screenshots | ~5 min | For this save |

What changed:

- 🟢 Done · **AI/team** · One page per branch: opening photo, name, location, story and the franchise button. [branch.html](branch.html)
- 🟢 Done · **AI/team** · Chicken-bite intro, for approval only. [intro-preview.html](intro-preview.html) · clips and storyboard in [previews/](previews/)
- 🟢 Done · **AI/team** · Home page: white text outlines, photo rings and outline buttons swapped for plain color contrast. [index.html](index.html)
- 🟡 Working · **AI/team** · "Pick a branch" page. It is on the redesign branch on GitHub and is not in the main version yet. [Compare](https://github.com/danalphasentinel/crazy-curry-website-mockup/compare/main...redesign/branch-pages-and-intro)

**Waiting on:**

- 🔴 Blocked · **You** · Your OK to merge the "Pick a branch" page into main.
- 🔴 Blocked · **You** · Branch photos, opening hours, menu and prices, TikTok handle. See BLOCKERS.md (on Dan's PC: `Crazy Curry/BLOCKERS.md`).
- 🔴 Blocked · **You** · Approve the intro before it goes on the home page.

**Next:**

1. Merge the "Pick a branch" page once you say yes.
2. Swap in real branch photos when they arrive.
3. Apply the three-color rule (branding v0.8) to the website.

**Before → after** (1200 px wide):

| | Before | After |
| --- | --- | --- |
| Home, top | ![](progress/2026-12-15/index-before-top.webp) | ![](progress/2026-12-15/index-after-top.webp) |
| Home, middle | ![](progress/2026-12-15/index-before-mid.webp) | ![](progress/2026-12-15/index-after-mid.webp) |
| Branch list | ![](progress/2026-12-15/branch-directory-before-top.webp) | ![](progress/2026-12-15/branch-directory-after-top.webp) |
| One branch (new) | none, the page did not exist | ![](progress/2026-12-15/branch-page-after-top.webp) |
| Intro (new) | none, the page did not exist | ![](progress/2026-12-15/intro-preview-after-top.webp) |

**Where to see it:**

- Local preview (only while the preview is running): http://localhost:5050/ · http://localhost:5050/branch · http://localhost:5050/intro-preview
- Live URL: none yet. The mockup is on GitHub only and not hosted.
- Repo: [crazy-curry-website-mockup](https://github.com/danalphasentinel/crazy-curry-website-mockup) · Before: [debc8a8](https://github.com/danalphasentinel/crazy-curry-website-mockup/commit/debc8a8) · After: [e251246](https://github.com/danalphasentinel/crazy-curry-website-mockup/commit/e251246) (merged in [PR #1](https://github.com/danalphasentinel/crazy-curry-website-mockup/pull/1)) and [22bf8a7](https://github.com/danalphasentinel/crazy-curry-website-mockup/commit/22bf8a7) (branch only)
- Previous version: [Mockup v3](index.html) at commit debc8a8.

Skipped: there's no plan file for this work, because none was saved on 14 Dec. No commit for this entry either: the main Crazy Curry folder is not a git repo. The website code was already committed and pushed.

## 2026-12-12 · 13:50 · Branding draft v0.8: three colors only

> **Quick update from Dan 💬**
>
> Crazy Curry now has a simple color rule: red, yellow and white. Nothing else.
> The whole brand guide follows it, with a page that shows which pairs are allowed.

- 🟢 Done · **AI/team** cut the guide from about 16 colors to 3: Curry Red #CC3727, Turmeric #FAD108, White #FFFFFF. Branding draft v0.8 (on Dan's PC: `Crazy Curry/outputs/branding/2026-12-12-crazy-curry-branding-draft-v0.8.pdf`) · Plan (on Dan's PC: `Crazy Curry/plans/2026-12-12-crazy-curry-branding-v08-three-colors.md`)
- ⚪ Planned · Apply the same 3-color rule to the website mockup.

| Time | What happened | How long | Why |
| --- | --- | --- | --- |
| 13:50 | Built v0.8 with three colors only | ~15 min | One strict palette everywhere |

Previous version: Branding draft v0.7 (on Dan's PC: `Crazy Curry/outputs/branding/2026-12-12-crazy-curry-branding-draft-v0.7.pdf`)

## 2026-12-12 · 13:30 · Branding draft v0.7: one type system

> **Quick update from Dan 💬**
>
> The brand guide was using 13 different text sizes. Now every page reads the same way.
> Small label on top, big heading on the left, then just two text sizes under it.

- 🟢 Done · **AI/team** set 3 sizes for all reading text (32 / 12 / 9 pt) with strong contrast, the same on every page. Branding draft v0.7 (on Dan's PC: `Crazy Curry/outputs/branding/2026-12-12-crazy-curry-branding-draft-v0.7.pdf`) · Plan (on Dan's PC: `Crazy Curry/plans/2026-12-12-crazy-curry-branding-v07-type-system.md`)
- 🟢 Done · Colors marked "Draft", stand-in fonts marked "To confirm", and the Chili Deep color code fixed.

| Time | What happened | How long | Why |
| --- | --- | --- | --- |
| 13:30 | Built v0.7 with one type system | ~10 min | Clear, consistent hierarchy on every page |

Previous version: Branding draft v0.6 (on Dan's PC: `Crazy Curry/outputs/branding/2026-12-12-crazy-curry-branding-draft-v0.6.pdf`)

## 2026-12-12 · Mockup v3 on branding draft v0.6

> **Quick update from Dan 💬**
>
> The website now follows our own branding draft.
> Big bubble headline, crispy chicken in a yellow ring, and the rooster on the first screen.
> On a phone you see the headline, the chicken and the button without scrolling.

- 🟢 Done · **AI/team** rebuilt the home page with the v0.6 colors, fonts, #ChickItOut logo, rooster sticker and the page-9 layout, plus the Inigo strip under the hero. [Open v3](index.html) · Plan (on Dan's PC: `Crazy Curry/plans/2026-12-12-crazy-curry-mockup-v3-branding-v06.md`) · Branding draft v0.6 (on Dan's PC: `Crazy Curry/outputs/branding/2026-12-12-crazy-curry-branding-draft-v0.6.pdf`)
- 🔴 Blocked · Rooster is still cropped from the shirt; original mascot and vector logo files needed (same as draft page 6).
- Previous version: [v2](v2.html). Not in git yet.

## 2026-12-12 · Three gradient options for the hero section

> **Quick update from Dan 💬**
>
> I wanted options for just the top of the home page.
> Now there are three: the food, the Inigo campaign, or the crew as the star.

- 🟢 Done · **AI/team** built one compare page with three hero options: A · Sunset split (bucket photo), B · Neon night (Inigo photo), C · Golden crew (opening-day team photo). [Open the compare page](heroes.html) · Plan (on Dan's PC: `Crazy Curry/plans/2026-12-12-crazy-curry-hero-gradient-options.md`)

## 2026-12-12 · 13:12 · Branding draft v0.6: our own font

> **Quick update from Dan 💬**
>
> The brand guide now uses our own Crazy Curry Bounce font for every headline.

- 🟢 Done · **AI/team** swapped Chewy for Crazy Curry Bounce across all 11 pages. Branding draft v0.6 (on Dan's PC: `Crazy Curry/outputs/branding/2026-12-12-crazy-curry-branding-draft-v0.6.pdf`) · Plan (on Dan's PC: `Crazy Curry/plans/2026-12-12-crazy-curry-branding-v06-own-font.md`)

| Time | What happened | How long | Why |
| --- | --- | --- | --- |
| 13:12 | Built v0.6 with our font | ~3 min | Use the brand's own headline font |

Previous version: Branding draft v0.5 (on Dan's PC: `Crazy Curry/outputs/branding/2026-12-12-crazy-curry-branding-draft-v0.5.pdf`)

## 2026-12-12 · Two gradient versions of the home page

> **Quick update from Dan 💬**
>
> We now have three looks for the same home page to choose from.
> Rays, a warm sunset gradient, and a dark neon gradient like the Inigo photo.

- 🟢 Done · **AI/team** built [A · Sunset](gradient-a-sunset.html) and [B · Neon night](gradient-b-neon.html). Same words and photos as v2. A bar at the top switches between all three. Plan (on Dan's PC: `Crazy Curry/plans/2026-12-12-crazy-curry-gradient-versions.md`)

## 2026-12-12 · 13:05 · Our own font: Crazy Curry Bounce

> **Quick update from Dan 💬**
>
> We built Crazy Curry its own headline font from scratch.
> It's chunky, round and a little bouncy, and the brand owns it.

- 🟢 Done · **AI/team** drew capitals, numbers and punctuation, and exported font files for Canva, print and the web. Font folder (on Dan's PC: `Crazy Curry/outputs/font/`) · Sample (on Dan's PC: `Crazy Curry/outputs/font/2026-12-12-font-specimen.png`) · Plan (on Dan's PC: `Crazy Curry/plans/2026-12-12-crazy-curry-custom-font.md`)
- ⚪ Planned · Lowercase letters, more symbols and spacing fine-tuning.

| Time | What happened | How long | Why |
| --- | --- | --- | --- |
| 13:05 | Built and refined Crazy Curry Bounce v0.1 | ~25 min | Own the headline font instead of licensing one |

Previous version: Branding draft v0.5 (on Dan's PC: `Crazy Curry/outputs/branding/2026-12-12-crazy-curry-branding-draft-v0.5.pdf`)

## 2026-12-12 · 12:30 · Branding draft v0.5: Chewy headlines

> **Quick update from Dan 💬**
>
> We tried six fonts to match the soft-opening post, and Chewy won.
> Every headline in the brand guide now uses it.

- 🟢 Done · **AI/team** compared 6 free fonts against the original post. Batch 1 (on Dan's PC: `Crazy Curry/outputs/branding/2026-12-12-font-compare.png`) · Batch 2 (on Dan's PC: `Crazy Curry/outputs/branding/2026-12-12-font-compare-2.png`)
- 🟢 Done · **AI/team** switched all headlines to Chewy. Branding draft v0.5 (on Dan's PC: `Crazy Curry/outputs/branding/2026-12-12-crazy-curry-branding-draft-v0.5.pdf`) · Plan (on Dan's PC: `Crazy Curry/plans/2026-12-12-crazy-curry-branding-v05-chewy.md`)

| Time | What happened | How long | Why |
| --- | --- | --- | --- |
| 12:30 | Built v0.5 with Chewy | ~3 min | Dan picked Chewy as the headline font |

Previous version: Branding draft v0.4 (on Dan's PC: `Crazy Curry/outputs/branding/2026-12-12-crazy-curry-branding-draft-v0.4.pdf`)

## 2026-12-12 · Branding draft v0.4: moodboard removed

> **Quick update from Dan 💬**
>
> Took the generic food-ad moodboard out of the brand guide.
> That spot now shows Crazy Curry's own soft-opening post as the example.

- 🟢 Done · **AI/team** removed the template moodboard from page 8 and replaced it with the brand's own post. Branding draft v0.4 (on Dan's PC: `Crazy Curry/outputs/branding/2026-12-12-crazy-curry-branding-draft-v0.4.pdf`)

Previous version: Branding draft v0.3 (on Dan's PC: `Crazy Curry/outputs/branding/2026-12-12-crazy-curry-branding-draft-v0.3.pdf`)

## 2026-12-12 · 12:10 · Branding draft v0.3: real logo

> **Quick update from Dan 💬**
>
> Swapped in the real Crazy Curry logo, the "#Chick It Out!" one with the rooster.
> The red and yellow now match the logo exactly.

- 🟢 Done · **AI/team** put the logo on the cover, the logo page and the homepage mockups, and took the colors from it. Branding draft v0.3 (on Dan's PC: `Crazy Curry/outputs/branding/2026-12-12-crazy-curry-branding-draft-v0.3.pdf`) · Plan (on Dan's PC: `Crazy Curry/plans/2026-12-12-crazy-curry-branding-v03-real-logo.md`)
- 🔴 Blocked · Still need the mascot's original file and a vector logo for print.

| Time | What happened | How long | Why |
| --- | --- | --- | --- |
| 12:10 | Built v0.3 with the supplied logo | ~5 min | Replace the blurry crop with the real logo |

Previous version: Branding draft v0.2 (on Dan's PC: `Crazy Curry/outputs/branding/2026-12-12-crazy-curry-branding-draft-v0.2.pdf`)
- 🟢 Done · **AI/team** redrew the rays as a vector image so they're straight, unbroken and sharp at any screen size. [rays.svg](img/rays.svg)

## 2026-12-12 · Sunburst background

- 🟢 Done · **AI/team** added the soft sunburst rays from the branding draft behind the hero, food, franchise, careers and social sections. [Open v2](index.html)

## 2026-12-12 · Mockup v2: better than their current site

> **Quick update from Dan 💬**
>
> Crazy Curry already has a website, so the new one has to be clearly better.
> I rebuilt the mockup with their real photos, branches and franchise info.
> Now eaters and future franchise partners each get a clear path from the top.

- 🟢 Done · **AI/team** rebuilt the page: real logo, food with real customer quotes, story timeline, searchable list of all 14 branches, 5 franchise formats, 4-step process, careers. [Open v2](index.html) · Plan (on Dan's PC: `Crazy Curry/plans/2026-12-12-crazy-curry-mockup-v2-beat-current-site.md`)
- 🟢 Done · **AI/team** fixed what's broken on their site today: email links that don't open, TikTok link.
- 🔴 Blocked · Menu, prices and branch hours still to confirm. Blockers (on Dan's PC: `Crazy Curry/BLOCKERS.md`)
- Previous version: [v1](v1.html). Not in git yet.

## 2026-12-12 · 12:05 · Branding draft v0.2: beat the current homepage

> **Quick update from Dan 💬**
>
> Crazy Curry already has a homepage, so the new look has to clearly beat it.
> I added an honest "where we are today" page, a new homepage idea, and a side-by-side comparison.

- 🟢 Done · **AI/team** checked the live homepage and the Inigo Pascual neon banner, and listed what works and what holds them back.
- 🟢 Done · **AI/team** added a new homepage concept (desktop + phone) and a before → after scorecard. Branding draft v0.2 (on Dan's PC: `Crazy Curry/outputs/branding/2026-12-12-crazy-curry-branding-draft-v0.2.pdf`) · Plan (on Dan's PC: `Crazy Curry/plans/2026-12-12-crazy-curry-branding-v02-beat-homepage.md`)
- 🔴 Blocked · Still need the original logo and mascot files, plus proper food photos, for the real build.

| Time | What happened | How long | Why |
| --- | --- | --- | --- |
| 12:05 | Built v0.2 with homepage comparison | ~8 min | The new brand has to beat what's already live |

Previous version: Branding draft v0.1 (on Dan's PC: `Crazy Curry/outputs/branding/2026-12-12-crazy-curry-branding-draft.pdf`)

## 2026-12-12 · 11:58 · Branding draft PDF

> **Quick update from Dan 💬**
>
> I put together a first branding draft for Crazy Curry.
> It's built from their own posts: colors, fonts, mascot, and how a post should look.

- 🟢 Done · **AI/team** made an 8-page branding draft for Miss Pau and Sir JC to review. Branding draft PDF (on Dan's PC: `Crazy Curry/outputs/branding/2026-12-12-crazy-curry-branding-draft.pdf`) · Plan (on Dan's PC: `Crazy Curry/plans/2026-12-12-crazy-curry-branding-draft-pdf.md`)
- 🔴 Blocked · The final version needs the original logo and mascot files, plus official colors and fonts.

| Time | What happened | How long | Why |
| --- | --- | --- | --- |
| 11:58 | Built and checked the branding draft PDF | ~5 min | Give the team one brand guide to react to |

Previous version: [Session 8 checklist entry](#2026-12-12--1142--website-launch-and-handoff-checklist)

## 2026-12-12 · Website look-and-feel mockup

> **Quick update from Dan 💬**
>
> We now have a first look at the Crazy Curry website.
> It uses their own neon campaign photo and their red and yellow.
> The menu and branch details wait for the client.

- 🟢 Done · **AI/team** built a one-page mockup: big campaign photo, headline, menu board, N. Domingo branch, Curry Revolution section. [Open the mockup](index.html) · Plan (on Dan's PC: `Crazy Curry/plans/2026-12-12-crazy-curry-html-mockup.md`)
- 🔴 Blocked · Menu, prices, address, hours, logo file and Facebook link are marked "to confirm". Blockers (on Dan's PC: `Crazy Curry/BLOCKERS.md`)
- Previous version: none (first build). Not in git yet.

## 2026-12-12 · 11:42 · Website launch and handoff checklist

> **Quick update from Dan 💬**
>
> The checklist for launch day and handing over the site is ready to review.
> I still need to confirm when we’ll launch, who’ll publish, and who’ll look after the site.

- 🟢 Done · **AI/team** saved the checklist for approval, publishing, live checks, and handoff. Session 8 checklist (on Dan's PC: `Crazy Curry/plans/2026-12-12-crazy-curry-launch-and-handoff.md`)
- 🔴 Blocked · The release needs a preview link, confirmed scope, and final sign-off. Project next steps (on Dan's PC: `Crazy Curry/NEXT.md`)

| Time | What happened | How long | Why |
| --- | --- | --- | --- |
| 11:42 | Saved Session 8 locally | | Give the team a checklist to use once the site is ready |

## 2026-12-12 · 11:41 · Website kickoff and save workflow

> **Quick update from Dan 💬**
>
> I’ve mapped out eight website planning sessions for Crazy Curry.  
> I’m starting with what we promised, when it’s due, and who reviews it.  
> I also want Claude and Codex to save work the same way on this PC.

- 🟢 Done · **AI/team** checked the local folder and LunarCore’s project and offer records. They list Pau as the owner of the related brand film and campaign video project.
- 🟢 Done · **AI/team** drafted the one-page website brief and setup checklist. The promise, dates, and approval roles are awaiting confirmation. Session 1 kickoff brief (on Dan's PC: `Crazy Curry/plans/2026-12-12-crazy-curry-kickoff-and-approvals.md`)
- 🔴 Blocked · This folder has no Git repo connected. The PC-wide change to authorize future pushes across projects was blocked by automatic approval review.

| Time | What happened | How long | Why |
| --- | --- | --- | --- |
| | Checked the project records and both save skills | | Confirm the kickoff facts and current save behavior |
| 11:41 | Saved this local checkpoint | | Keep the decisions and open items available to both apps |

Next steps (on Dan's PC: `Crazy Curry/NEXT.md`) · Technical notes (on Dan's PC: `Crazy Curry/progress/TECH-NOTES.md`)
