# Vasundhara — "Warm House" redesign

**Date:** 2026-08-28
**Branch:** `redesign/warm-house`
**Status:** approved for build

## Problem

The client is not satisfied with the current UI. Its design system is built on
green — the two dark grounds (`#122c29`, `#153f3c`) are deep green, plus
green-inked crests, hands, court text and pattern family. It reads as "an ethnic
site" rather than a contemporary luxury house. Some homepage sections are
half-built, the nav carries a Heritage section and a Stories route the client
wants gone, and there is no "Experience" section.

## Direction (from the client)

- Redesign professionally. Full site, not just the homepage.
- Background colour from the parchment-collage and pink-palace references:
  **warm cream with reddish tones mixed in** — terracotta, rani-pink/rose,
  burgundy, antique gold.
- **No green anywhere. No blue anywhere.**
- Image treatment like reference 6 (gold saree portrait): warm, golden, rich,
  editorial.
- Heritage artwork stays but only at **section edges / corners** — never behind
  body copy, never full-bleed washes.
- Remove **Heritage** and **Stories** from the navbar and as sections.
- Add a new **Experience** section = the showroom & private-viewing story.

## Palette (replaces Tier-1 primitives in `globals.css`)

| Token | Hex | Job |
|---|---|---|
| `--color-brand-ivory` | `#F7F1E7` | the canvas — most of every page |
| `--color-brand-cream` | `#EFE3D2` | raised surface, alt bands, cards |
| `--color-brand-parchment` | `#E0CDB2` | torn-kraft ground for edge-art bands |
| `--color-brand-rose` | `#A63A54` | ornament, hairlines, linework, small accents (replaces "heritage-red") |
| `--color-brand-rose-ink` | `#8A2F46` | rose darkened to hold text on ivory/cream |
| `--color-brand-dusty-rose` | `#C48A81` | soft wash / halo motifs |
| `--color-brand-terracotta` | `#9E4A2B` | the mid-dark ground |
| `--color-brand-oxblood` | `#42171C` | the deepest ground — hero, archive, footer |
| `--color-brand-gold` | `#B78A4C` | linework, rules, borders, emblem |
| `--color-brand-gold-soft` | `#DAAB68` | gold's voice on dark grounds |
| `--color-brand-gold-ink` | `#7A5B34` | gold darkened to hold text on light |
| `--color-brand-gold-leaf` | `#D8BC8A` | gold lifted to hold text on dark |
| `--color-brand-ink` | `#2B2019` | body text on light |
| `--color-brand-taupe` | `#6E5F50` | muted text on light |

All pairs verified to WCAG AA during build. `themeColor`, `::selection`, focus
rings, and every `rgba(12,46,45,…)` shadow move to warm equivalents
(`rgba(66,23,28,…)`).

## Worlds (re-pointed; names kept so usages don't churn)

| class | new ground | text | accent |
|---|---|---|---|
| `.world-night` | oxblood | ivory | gold-leaf |
| `.world-workshop` | terracotta | ivory | gold-leaf |
| `.world-ember` | oxblood (deep) | ivory | gold-leaf |
| `.world-leaf` | cream | ink | gold-ink |
| `.world-court` | ivory, **rose** structure + text (was teal) | rose-ink | gold-ink |
| `.world-jewel` / `.world-tale` / `.world-earth` (aliases) | oxblood / terracotta / oxblood | ivory | gold-leaf |

Pattern families: `.pattern-teal` → `.pattern-rose` (rose ink on light) and a
new `.pattern-terracotta`. `.pattern-red` re-points to `--color-brand-rose`.

## Homepage rhythm (`src/app/page.tsx`)

| # | Section | Ground | Notes |
|---|---|---|---|
| 1 | Hero (`HomeHero`) | oxblood | keep arched image; `treatment="warm"`; edge art only |
| 2 | House of Vasundhara | ivory | art cropped at right edge |
| 3 | Our Tale (4 chapters) | terracotta | arcade cropped at bottom edge |
| 4 | Craftsmanship | cream | gold sketch + one photo + 4 stages |
| 5 | The Royal Archive | oxblood | documents as gold-framed plates — reads as a vault |
| 6 | Experience *(new)* | ivory | showroom + private viewing; uses `VISIT` data |
| 7 | Worn Across Generations | full-bleed photo, warm side-scrim | eyebrow "Heritage" → **"A Legacy Worn"** |
| 8 | Gallery | cream | masonry unchanged; "View Gallery" link → `/#gallery` |
| 9 | The Reach | ivory | re-tint navy → oxblood; closing wordmark + "Visit the House" |
| — | Footer | terracotta | |

**Deleted:** `HeritageTimeline` section + component.

## Navigation & IA

- `NAV_LINKS`: Collections · Our Story · Craftsmanship · **Experience** (`/#experience`) · Gallery. Remove **Heritage** + **Stories**.
- `EXPLORE_LINKS` (footer): drop Heritage + Stories, add Experience.
- Delete route `src/app/stories/`, `components/stories/StoryGrid.tsx`, `data/stories.ts`.
- "Heritage" as a word in prose stays; only the nav item + section go.

## Components

- **Button** — drop the sprouting-crown double-line. `primary` = solid
  oxblood/terracotta fill + ivory text + gold hairline; `secondary` = gold
  outline, fills on hover; `link` = gold-ink text + arrow. Crown flourish
  retired.
- **Media** — new opt-in `treatment="warm"`: subtle warm gradient wash + a hair
  more contrast/saturation for hero & editorial imagery. Archive scans untreated.
- **HeritageBackground** — house rule: edge/corner placements + fade toward
  content only; never `fill`, never behind body text. Full-bleed `PaperGrain`
  washes removed. `CourtBrocade` retired with the timeline.
- **Section** — `surface="accent"` teal → terracotta; `surface="inverse"` navy
  → oxblood.
- **PaperGround / CourtBrocade / HeritageArt** — swap `teal`/`olive` consts to
  rose / terracotta / gold.
- **PlaceholderArt** — retone warm (tone *names* kept — they are a data
  contract).

## Other routes (full restructure)

`about`, `collections`, `wedding`, `contact` get re-pointed worlds + the rebuilt
`Button` / section primitives, then each is walked screen-by-screen to confirm
nothing reads green or broken. `Hero.tsx` grounds → oxblood/terracotta.
`ShowroomDetails` `.world-jewel` → warm. `PageIntro` `.world-tale` → warm.
Legal / error / not-found get a quick palette pass.

## Verification

- `npm run typecheck` + `npm run lint` + `npm run build` pass.
- Grep gate: no `brand-navy`, `brand-teal`, `122c29`, `153f3c`, `world-court`
  (as teal), `rgba(12, 46, 45` remaining outside intentional aliases/comments.
- AA contrast check on the new token pairs.
- Visual pass per screen on the dev server.

## Out of scope

New photography, backend for the contact form, copywriting beyond relabelling.
