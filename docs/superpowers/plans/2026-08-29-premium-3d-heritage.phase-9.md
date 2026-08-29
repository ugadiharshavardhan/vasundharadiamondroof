# Phase 9 — Cleanup & full verification (Task 24)

Parent plan: `2026-08-29-premium-3d-heritage.md`. Global Constraints apply.

---

### Task 24: Delete the playground, run the full gate

**Files:**
- Delete: `src/app/playground/` (whole folder — `page.tsx`, `LightboxDemo.tsx`)
- Modify (if needed): anything the checks below flag

- [ ] **Step 1: Delete the dev harness**

```bash
git rm -r src/app/playground
```

`grep -rn "playground" src/` → no matches remain.

- [ ] **Step 2: Typecheck / lint / build**

```bash
npm run typecheck   # 0 errors
npm run lint        # 0 new errors
npm run build       # succeeds; note the route list includes /craftsmanship and /experience
```

- [ ] **Step 3: Green/blue grep gate**

```bash
grep -rnE "brand-navy|brand-teal|#122c29|#153f3c|rgba\(12, ?46, ?45|world-court|pattern-teal" src/
grep -rniE "\b(green|blue|teal|navy|indigo|cyan|azure)\b" src/ --include=*.css --include=*.tsx --include=*.ts
```

Every hit must be one of: a comment describing what was removed, the legacy alias definitions kept in `globals.css` (`.pattern-teal`, `.world-jewel/-tale/-earth`), or a variable/word unrelated to colour. **No new colour usage.** If a real green/blue value slipped in, replace it with the warm-palette equivalent.

- [ ] **Step 4: `prefers-reduced-motion` sweep**

DevTools → Rendering → **Emulate CSS `prefers-reduced-motion: reduce`**, then walk every route: `/`, `/collections`, `/about`, `/craftsmanship`, `/experience`, `/gallery`, `/contact`, `/wedding`, `/privacy`, `/terms`, a 404.

For each: page renders fully, **no element stuck hidden or faint**, no scroll/pointer loop running (check the Performance monitor / no continuous painting), TempleArch drawn, TextReveal words solid, CountUp final, Marquee a static row, parallax layers centred, tilt/spotlight/magnetic inert.

- [ ] **Step 5: Mobile sweep (375 × 812)**

Walk the same routes at 375px:
- No horizontal page scroll anywhere (`document.documentElement.scrollWidth === clientWidth`).
- Sticky panels (Collections, Craftsmanship) are disabled — plain stacks.
- Tilt / magnetic / spotlight do nothing on tap (coarse pointer).
- Footer collage strip doesn't crowd the link text; nav mobile panel lists Collections / Our Story / Craftsmanship / Experience / Gallery and each routes correctly.
- Marquee rows scroll by touch without trapping the page scroll.

- [ ] **Step 6: Desktop visual pass (1440) against the "premium / immersive" bar**

Walk `/`, `/collections`, `/about`, `/craftsmanship`, `/experience`, `/gallery`:
- Ivory/cream dominates every page; deep grounds (hero, The Court, Royal Archive) read cinematic, not muddy; the Court→Archive seam still reads as two bands.
- Motion reads *intentional*: entrances settle, parallax is subtle (nothing lurching), tilt is ≤ 8°, the arch draw is a quiet flourish. Nothing loops distractingly in the viewport at rest.
- No CLS: scroll each page top-to-bottom watching for jumps as sticky/scrub sections enter (Layout Shift regions in the Rendering panel help).
- Lightbox: open on `/gallery`, confirm scroll-lock, arrows, focus return.
- Headings: every `type-h1/h2/h3` passes AA on its ground (spot-check hero, Court, footer, and any spotlight card).

- [ ] **Step 7: Nav / sitemap / links integrity**

- `curl -s localhost:3000/sitemap.xml` (or open it): contains `/collections`, `/about`, `/craftsmanship`, `/experience`, `/gallery` as real paths — **no `#` fragments**.
- `grep -rn "/#craftsmanship\|/#experience\|/about#craft" src/` → no matches.
- Click every footer link and every nav link once.

- [ ] **Step 8: `AGENTS.md`**

If `next dev` / `next build` re-touched `AGENTS.md` (the `nextjs-agent-rules` block), `git add AGENTS.md`.

- [ ] **Step 9: Final commit**

```bash
git add -A
git commit -m "chore: remove playground; full verification pass for premium-3d build"
```

- [ ] **Step 10: Branch summary**

`git log --oneline main..HEAD` — confirm the series reads as a coherent set of feat/fix/chore commits from Task 1 onward. Report the range and the verification results (typecheck/lint/build output, grep-gate result, any items deferred) back to the requester. Do **not** merge — integration is a separate decision (`superpowers:finishing-a-development-branch`).
