# Design review — implementation backlog

Status: **pass 2 implemented 2026-12-05 (build + lint clean).**
Remaining: PROJECTS description polish, full token sweep of hardcoded colors, CV file.

Source: `/impeccable critique` run on 2026-11-25 against `src/app/page.tsx` (whole site),
plus a detector scan and CDP screenshots at 1440×900 and 390×844, dark and light.
Archived snapshot: `.impeccable/critique/2026-11-25T11-35-55Z__src-app-page-tsx.md`.

**Decision recorded:** the Vercel/Next.js-derived visual language is intentional and stays.
Do not restyle the site toward a new visual world as part of this backlog. Fixes below are
copy, structure, evidence, and accessibility only — keep the tokens, Geist type, hairline
borders, grid/glow, and the restrained blue accent.

**Score:** 22/36 (Acceptable, 61%) — Nielsen heuristics, #10 n/a.
The floor is copy and proof, not craft.

---

## Measured baseline (re-verify after changes)

| Metric | Current |
|---|---|
| Homepage height, 1440×900 | 5,336px |
| Homepage height, 390×844 | 9,304px (≈11 screens) |
| Skills section height | 830px desktop / 1,882px mobile |
| Skills content | 9 cards, 44 chips, 12+ brand hues |
| Final CTA position, mobile | y ≈ 7,942 (9.4 screens down) |
| Article prose measure | 768px box, 16px/1.8 → 105–115 chars/line |
| `--faint` contrast | 4.43:1 on `#000`, 4.17:1 on `#0a0a0a`, 4.35:1 on light `#f5f5f5` |
| "40+" mentions in `messages/en.json` | 9 |
| Detector findings | 0 (43 hardcoded color literals present, unflagged) |
| Horizontal overflow at 390px | none (`scrollWidth === clientWidth === 390`) |

---

## P0 — Hero copy

**File:** `messages/en.json → home.hero`

- [ ] Replace `description`, currently:
      *"Hi, I'm Salar — a Senior Front-End Developer. I used to write code; now I mostly tell
      Claude what to write and review its work — patiently waiting for the day it stops needing
      me to do even that."*
      It is the first prose on the site, contradicts the "craft" headline, and plants
      "does he still do the work?" at the trust moment.
      Target shape: evidence, not attitude — *"I build fast, accessible interfaces for
      data-heavy products: 40+ shipped, including a national BI dashboard that loads in under 2s."*
- [ ] Move the Claude line to a blog post or a footnote; do not delete the voice, just re-site it.
- [ ] Re-evaluate `tagline-1/2` ("Crafting code / with a taste of experience"): not idiomatic
      English and says nothing about level, stack, or domain. Consider promoting the /about line
      ("Front-end systems for products that can't afford to feel slow") to the homepage hero.
- [ ] Resolve the availability contradiction: hero says "Available for select projects" (freelance)
      while `home.about.cyberno` says "Senior Front-End Developer, Aug 2026 – Present" (full-time).
      Pick one positioning and make both places agree.

---

## P1 — Proof

**Files:** `src/core/data/PROJECTS.ts`, `src/components/sections/projects/ProjectCard.tsx`,
`src/components/sections/home/FeaturedWork.tsx`, `src/components/ui/ProjectCover.tsx`

- [ ] ~~Use `project.gallery[0]` as the card cover wherever a gallery exists; keep the generated
      motif only as the fallback for projects without screenshots.~~ **Dropped 2026-12-05:**
      7/10 projects have `gallery: []` (mostly NDA/internal BI), so photo covers would make
      3 photo cards + 7 motif cards inconsistent. Decision: keep `ProjectCover` motif for all
      cards; surface galleries only inside `/projects/[slug]` detail pages.
- [ ] Give each project one evidence line: role, stack, and one outcome
      (e.g. "Membership renewals + ticket checkout · Next.js · ~1.2s LCP").
- [ ] Rewrite `PROJECTS.ts` descriptions from process ("Built X", "Frontend work on Y") to
      outcome + scope. All six are currently process-only.
- [ ] Add three case-study routes (`/projects/[slug]`): role, stack, two numbered outcomes,
      two screenshots, one link to the live site.
- [ ] Add a CV/PDF download — none exists anywhere on the site despite "40+" appearing 9 times.
- [ ] Fix `metadata.pages.projects` copy: it promises "Six public case studies" and none exist.

**Consistency follow-on:** the same visual card links the whole surface to the external site on
`/` (FeaturedWork) but opens a gallery on `/projects` (ProjectCard). Pick one card contract.

---

## P1 — Homepage order and length

**Files:** `src/templates/HomeTemplate/HomeTemplate.tsx`,
`src/components/sections/home/TechStack.tsx`, `messages/en.json → home.techStack`

- [ ] Move `TechStack` after `About` (or into `/about`), so the order is
      Hero → Projects → Articles → About → Contact.
- [ ] Cut 9 categories / 44 chips to ~8 practices in the existing monochrome chip style
      (Design systems, Core Web Vitals, Data viz, i18n & RTL, Accessibility, SSR/SSG,
      Component libraries, Mentoring).
- [ ] Drop brand icon colors to `currentColor`; the chip wall is the only saturated block on an
      otherwise monochrome page.
- [ ] Abbreviate the homepage `About` block: the same `<About>` component renders in full
      on `/` (1,399px) and on `/about` — the CV is duplicated verbatim.
- [ ] Target: homepage ≤ 5–6 screens at 390px with the CTA reachable in one thumb-scroll
      from the last content section.
- [ ] Reconsider the ~160px empty band under the `/projects`, `/blog`, and `/contact` intro
      sections (`py-16 lg:py-24` with left-only content at 1440).

---

## P1 — Article reading experience

**Files:** `src/templates/BlogDetailsTemplate/BlogDetailsTemplate.tsx`,
`src/styles/globals.css` (`.prose-vercel`)

- [ ] Cap the prose measure at ~68ch (`max-w-[68ch]` inside the existing `max-w-3xl`);
      currently 105–115 chars/line at 1440.
- [ ] Add a byline + reading-time row under the H1 (author is not shown anywhere today).
- [ ] End articles with the contact block, not a bare "Back to all articles".
- [ ] Consider a compact TOC for long posts; the 768px column has empty side space at ≥1024.

---

## P2 — Accessibility floor

**Files:** `src/styles/variables.css`, `src/styles/globals.css`,
`src/components/layout/Header.tsx`, `src/components/layout/Footer.tsx`,
`src/components/ui/Badge.tsx`, `src/components/sections/about/AboutHero.tsx`

- [ ] `--faint` → `#8a8a8a` (dark) / `#666` (light) ≈ 6:1. It currently fails AA 4.5:1 on black
      and on the card surface, and it carries every eyebrow, date, tag, availability line, and
      the nine 11px skill-card `<h3>`s.
- [ ] Eyebrow 11px → 12px; 9px mono labels → 10px minimum.
- [ ] Footer links: 20px line boxes → ≥44px tall tap targets.
- [ ] Social 32×32, project arrow 28×28, copy 24×24: give each a ≥40×40 hit area.
- [ ] `/projects`: six links share the accessible name "Live Website" — include the project name
      in each `aria-label`.
- [ ] Mobile sheet is `role="dialog" aria-modal="true"` with no focus move, trap, or restore, and
      the header stays focusable behind it. Add focus management (or drop `aria-modal` and treat
      it as a disclosure).
- [ ] Code-copy button is hover-only (`visibility: "hover"` in `velite.config.ts:19`); add a
      `:focus-visible` reveal so keyboard users don't focus an invisible control.
- [ ] `About` tablist: add ArrowLeft/ArrowRight roving focus.
- [ ] `AboutHero.tsx:108-111`: `<dd>` is rendered before its `<dt>`; swap.
- [ ] `Hero.tsx:92`: remove `aria-label` from `<code>` (the role takes no author name).
- [ ] `::selection` is white on `#3291ff` (3.17:1); use a darker accent or dark text.
- [ ] Consider a `prefers-color-scheme` default in `ThemeScript.tsx` — it currently always
      defaults to dark, ignoring a light-OS visitor.

---

## P2 — Light theme is second class

- [ ] Shiki runs a single theme with `keepBackground: true` (`velite.config.ts:15-16`), and the
      README documents dark code blocks as intentional. Keep that decision, but at least give the
      slab a treatment that reads as deliberate on white (slightly rounded inset, `border-strong`,
      or a `--surface` frame) instead of a floating black rectangle.
- [x] ~~`README.md` says a project `cover` path or "the first gallery image" controls the card
      thumbnail; `ProjectCard`/`FeaturedWork` render `ProjectCover`'s generated motif instead and
      `Project` has no `cover` field. Either implement it (see P1 — Proof) or correct the README.~~
      **Fixed 2026-12-05:** corrected README to document motif-for-all; galleries render only
      on detail pages.
- [ ] The hero terminal collapses to `#fafafa` on `#fff` with a `#e5e5e5` border — the conceit
      disappears. Add `border-strong` + a faint inset shadow in light.
- [ ] `.site-glow` becomes a cyan smudge on white; halve it or drop it in light.
- [ ] Hardcoded colors bypass tokens in `ProjectCover.tsx` (6 gradient/accent pairs),
      `ProjectCard.tsx:37` (`bg-black/70 text-white`), `globals.css:117-118` (`#3fb950`,
      `rgba(63,185,80,…)`), `AboutHero.tsx:94-98`, `CursorTracker.tsx:126-130`,
      `app/opengraph-image.tsx`, `app/blog/[slug]/opengraph-image.tsx`.

---

## P3 — Content and semantics polish

- [ ] 28px company logos are unreadable in `About.tsx:123` (OverC dark-on-dark, Dornica
      near-blank in light). Use a 1:1 mark crop at 32px or drop the images.
- [ ] Filters that aren't filters: `/projects` focus badges and article tags use the same pill
      shape as controls but are `<span>`s. Either make them real filters or restyle as labels.
- [ ] "3 product areas" is filler beside 40+/4; consider replacing with a metric that matters.
- [ ] "front-end lead" (`about.hero`, `home.about`) vs "senior front-end developer" (hero,
      metadata) reads as résumé drift — pick one title.
- [ ] Recommendation #2's "the SWEETEST guy ever… even in the worst teams" undercuts a senior
      positioning; keep the sentiment, cut the sentence.
- [ ] Header "Let's talk" is a no-op on `/contact` (links to the current page).
- [ ] Blog rows on mobile drop the arrow onto its own line under the tags (`BlogTemplate.tsx:66-70`).
- [ ] No pagination/filter for 18 articles; no tag index despite every post carrying 3–4 tags.

---

## Suggested command order

1. `/impeccable clarify` — hero copy, availability contradiction, project evidence lines
2. `/impeccable shape` — case-study routes and the card contract
3. `/impeccable distill` — homepage order, skills wall, duplicated CV
4. `/impeccable typeset` — article measure, byline, reading time
5. `/impeccable audit` — contrast, targets, ARIA, focus management
6. `/impeccable polish` — final reconciliation pass
