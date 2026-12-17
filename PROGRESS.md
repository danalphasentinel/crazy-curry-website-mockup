# Crazy Curry · progress

⚪ Planned · 🟡 Working · 🟢 Done · 🔴 Blocked

## 2026-12-17 · 22:05 · HOMEPAGE latest build 12-17

> **Quick update from Dan 💬**
>
> The latest Crazy Curry website is online for review 🍗
> Open it here: https://homepage-latest-build-12-17.vercel.app
> The bucket of chicken now fills the whole first screen ✅
> Scroll down and the Inigo video opens up and plays ✅
> Every branch page starts with its own big picture ✅
> Below that, you can look through the other 13 branches ✅
> Then a black section says "Yours could be next!" ✅
> Mack's new About Us page is in too ✅
> 😅 Four branch pictures still look like 3D drawings. We need real photos.
> 😅 We still need to know: 14 or 15 branches?
> ⏭️ Next: check the link and confirm the branch count.

**Open it (saved copies are on Dan's PC)**
- 🖥️ **Saved preview, works any day:** [START-PREVIEW.cmd](../../outputs-links/snapshots/2026-12-17-homepage-latest-build-12-17/START-PREVIEW.cmd) (opens http://localhost:3106/ while it runs)
  `C:\Users\User\Desktop\LCS\Crazy Curry\outputs-links\snapshots\2026-12-17-homepage-latest-build-12-17\START-PREVIEW.cmd`
- ✉️ **Gmail HTML (one file, frozen home page, best on a computer):** [homepage-latest-build-12-17-email.html](../../outputs-links/snapshots/2026-12-17-homepage-latest-build-12-17/homepage-latest-build-12-17-email.html)
  `C:\Users\User\Desktop\LCS\Crazy Curry\outputs-links\snapshots\2026-12-17-homepage-latest-build-12-17\homepage-latest-build-12-17-email.html`
- 📦 **Zip for the team (46 MB):** [2026-12-17-homepage-latest-build-12-17.zip](../../outputs-links/snapshots/2026-12-17-homepage-latest-build-12-17.zip)
  `C:\Users\User\Desktop\LCS\Crazy Curry\outputs-links\snapshots\2026-12-17-homepage-latest-build-12-17.zip`
- 🌐 **Public link:** https://homepage-latest-build-12-17.vercel.app

First plan: one full screen of chicken, then Inigo, then branch pages that show the real places.

| Time | What happened | How long | Why |
|---|---|---|---|
| 15:31 | The hero fills the screen and the Inigo video opens on scroll | | So each one gets its own moment |
| 15:45 | All 14 branches got their own picture | | Most said "Photo soon" |
| 16:59 | Branch photo shrinks into a card, list of other branches, rolling buttons | | From Dan's three reference pictures |
| 17:04 | Moved the branch name below the photo | | Dan: it should not cover the picture |
| 17:28 | "Get directions" button opens Google Maps | | It replaced the city label |
| 17:48 | Black "Yours could be next!" section | | Dan's new design for the last section |
| 17:51 | Removed the "Find us at" section | | Dan asked to remove it |
| 17:54 | Joined up the links: logo, home, branches | | Some still opened the old pages |
| 17:59 | Put it online | | Dan asked for a link with this name |
| 18:09 | Added Mack's About Us page and updated the link | | Dan asked for Mack's latest |
| 22:05 | Made the saved copy, email file and this entry | | So this version can be opened later |

- 🟢 Done · **AI/team** · [Home page](<Hero Section Option 2.html>): full-screen hero, Inigo video. The logo plays the chicken loading screen.
- 🟢 Done · **AI/team** · [Branch pages](branch.html): big photo, Google Maps button, other branches, black franchise section.
- 🟢 Done · **AI/team** · [About page](about.html): Mack's design and words. We fixed its links and used the smaller video.
- 🟡 Working · **AI/team** · Saved on the branch `feat/newer-hero-build`. Not pushed, not merged. The older link, crazy-curry-website-mockup.vercel.app, is unchanged.
- Plans: [full-screen hero](../../plans/2026-12-17-fullscreen-hero-inigo-video.md) · [branch page effects](../../plans/2026-12-17-branch-page-effects.md) · Previous version: Newer Hero Build (15:10, below) · [Tech notes](progress/TECH-NOTES.md)

**Waiting on (Dan):** 14 or 15 branches · exact Google Maps link for the Food Truck · real photos for SM City Fairview, SM Center Imus, SM City Rosario and SM San Pedro · a sharper Alimall Cubao photo · is Inigo the "first-ever celebrity brand ambassador"?

**Next**
1. Dan checks the link and confirms the branch count.
2. Dan says if this branch can go to GitHub.
3. Before the real launch: remove the "Proposal" bar and test on a real phone and Safari.

**Before → after**

| | Before | After |
|---|---|---|
| Home | ![Home before](progress/2026-12-17/hero-after-laptop-top.webp) | ![Home after](progress/2026-12-17/home-after-full-screen.webp) |
| Branch page (before: SM Nagtahan, after: Legarda Place) | ![Branch page before](progress/2026-12-17/branch-before-page.webp) | ![Branch page after](progress/2026-12-17/branch-after-page.webp) |
| Inigo | Seen in the home picture above | ![Inigo after](progress/2026-12-17/home-after-inigo.webp) |
| Other branches | Small links in the footer | ![Branch list after](progress/2026-12-17/branch-after-list.webp) |
| Franchise section | No picture saved here | ![Franchise after](progress/2026-12-17/branch-after-franchise.webp) |
| About | Not in this build before | ![About after](progress/2026-12-17/about-after.webp) |

Before: 55040d2 · After: the newest commit on `feat/newer-hero-build` (both on this PC until the push)

## 2026-12-17 · 15:45 · Every branch has its own picture

*Update 22:05: this is now saved and online in "HOMEPAGE latest build 12-17".*

Most branches used to say "Photo soon". Now all 14 show a picture of the branch. N. Domingo shows its building instead of the opening poster.

- 🟢 Done · **AI/team** · [Pick a branch page](branch.html) · [photos](img/branches/) · [before](../../progress/2026-12-17/branch-photos-before-list.webp) → [after](../../progress/2026-12-17/branch-photos-after-list.webp) · [phone](../../progress/2026-12-17/branch-photos-after-phone.webp)
- 🟢 Done · **AI/team** · Branch links on the home page now open this build's own pages, not the live site.
- 🔴 Blocked · **You** · Real photos for SM City Fairview, SM Center Imus, SM City Rosario and SM San Pedro. Theirs look like 3D drawings.
- Plan: [Branch photos in the build](../../plans/2026-12-17-branch-photos-in-build.md) · not committed, not online

## 2026-12-17 · 15:41 · Branch images, all one shape

The 14 branch pictures on the Crazy Curry website were different shapes. Now they are all the same wide shape (4:3), and each is named after its branch.

- 🟢 Done · **AI/team** · [14 images](../branch-photos-4x3/) · [see them all](../../progress/2026-12-17/branch-photos-4x3-sheet.jpg) · [before: originals](../branch-photos-4x3/originals/)
- 🔴 Blocked · **You** · Drag them into Figma. The automatic way hit the Figma plan limit.
- Plan: [Branch photos to Figma](../../plans/2026-12-17-branch-photos-figma-4x3.md)

## 2026-12-17 · 15:10 · Newer Hero Build

> **Quick update from Dan 💬**
>
> The newer Crazy Curry first screen is on my computer now 🍗
> Mack made it: a big bucket of chicken on bright yellow.
> I asked for the big words to fit on two lines. Now they do: "Curry Fried" and "Chicken" ✅
> It works on laptop and phone sizes.
> The buttons moved up a little, so there is no big empty space.
> 😅 On very tiny phones the page slides sideways a bit. It did that before this change too.
> 😅 The page says 14 branches but the story video says 15. I still need to confirm.
> This version is not online yet.
> ⏭️ Next: keep building on this version.

**Open it (on Dan's PC)**
- 🖥️ Saved preview: [START-PREVIEW.cmd](../../outputs-links/snapshots/2026-12-17-newer-hero-build/START-PREVIEW.cmd)
  `C:\Users\User\Desktop\LCS\Crazy Curry\outputs-links\snapshots\2026-12-17-newer-hero-build\START-PREVIEW.cmd`
- ✉️ Gmail HTML, frozen view: [newer-hero-build-email.html](../../outputs-links/snapshots/2026-12-17-newer-hero-build/newer-hero-build-email.html)
  `C:\Users\User\Desktop\LCS\Crazy Curry\outputs-links\snapshots\2026-12-17-newer-hero-build\newer-hero-build-email.html`
- 🌐 Public link: not online, waiting for Dan's OK

| Time | What happened | How long | Why |
|---|---|---|---|
| 14:32 | Brought Mack's newer hero onto Dan's PC | | It was only on GitHub |
| 14:33 | Compared it with the live page | | To see what is different |
| 14:40 | Put the headline on two lines | ~1 min | Dan asked for two lines only |
| 14:41 | Moved the buttons up and measured 11 screen widths | | The shorter headline left a gap |
| 15:09 | Took before and after pictures and made the saved copy | | So this version can be opened later |

- 🟢 Done · **AI/team** · Two-line headline in [Hero Section Option 2.html](<Hero Section Option 2.html>), titled "Newer Hero Build".
- 🟡 Working · **AI/team** · Building on the branch `feat/newer-hero-build`. Not pushed, not merged, not live.
- Plan (on Dan's PC: `Crazy Curry/plans/2026-12-17-hero-headline-two-lines.md`) · [Tech notes](progress/TECH-NOTES.md)

**Waiting on (Dan):** 14 or 15 branches · whether this version goes live.

**Next**
1. Dan gives the next change.
2. Before going live: remove the "Proposal" bar, use the small video copies, fix the sideways slide on tiny phones.
3. Dan decides if it goes live.

**Before → after**

| | Before | After |
|---|---|---|
| Laptop | ![Headline on three lines, laptop](progress/2026-12-17/hero-before-laptop-top.webp) | ![Headline on two lines, laptop](progress/2026-12-17/hero-after-laptop-top.webp) |
| Phone | ![Hero before, phone](progress/2026-12-17/hero-before-phone-top.webp) | ![Hero after, phone](progress/2026-12-17/hero-after-phone-top.webp) |

Before: [44a8266](https://github.com/danalphasentinel/crazy-curry-website-mockup/commit/44a8266) · After: the newest commit on `feat/newer-hero-build` (link works after the push)

---

## Open it

- 🖥️ Local review: [Hero Section Option 2.html](<Hero Section Option 2.html>) — open locally while reviewing the build.
- 🌐 Public branch: [feat/hero-option-2-review on GitHub](https://github.com/danalphasentinel/crazy-curry-website-mockup/tree/feat/hero-option-2-review)
- 📦 Commit: [24525fd](https://github.com/danalphasentinel/crazy-curry-website-mockup/commit/24525fd)
- ✉️ Gmail HTML: not created for this baseline; the frozen preview workflow starts on the next save-progress run.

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
- Added the local review videos under [media/](<media/>).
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

