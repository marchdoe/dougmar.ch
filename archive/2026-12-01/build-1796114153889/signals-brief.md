# Signals Brief — 2026-12-01

## Hero Copy
Buildable before the first line of code. Faithful after the last.

## Hero Rationale
This is lifted straight from Doug's Owner Voice candidate lines, and it has not shipped. It is the whole of his career stated as a sequence: prove a design can be built before anyone writes code, prove what shipped looks like what was designed. It beats today's quiet signals (a Pistons win, a cold clear Tuesday) because it is the thesis the portfolio exists to make, and it reads as two verified checkpoints, before and after, which the radial object renders as distance from one anchor.
Owner's voice: Doug says exactly this, in his register, short and sequential, design and engineering as one job and not two teams passing files.

## Archetype
a buildability spec-plate, one word anchoring a radial field

## Composition
columns: single
axis: radial
symmetry: left-weighted
hero_zone: upper-left
density: crowded
rhythm: even
shell_posture: marginal
field_ratio: balanced
collapse: rail-to-band
hero_object: word

## Composition Rationale
The phrase is two checkpoints measured off one act of building, so radial is honest: the word is the anchor and the deck, signals and index radiate as distance from it. I moved symmetry off the starting `mirrored` to `left-weighted` because the hero genuinely lives in the upper-left quadrant and a true mirror would fight that anchor; left-weighted is the structural truth of an upper-left radial field and is not a recently-used value. Everything else holds the date-derived tuple because it already fits a crowded spec-plate on a single rail.

## Mobile
carrier: The terracotta hero field goes full-width and the hero phrase leads over its deck; the right rail folds to a slim top band, and the signal arc restacks as a short chip row above the work index.
first_fold: the nav+mark band, then the hero phrase "Buildable before the first line of code. Faithful after the last." on the terracotta field, BUILDABLE at poster scale with the rest of the line as its deck beneath it.
order: nav band, hero (BUILDABLE + deck), signal chips, selected work index, site callout, footer colophon
hero_step_360: 4xl
nav_360: the right rail becomes a full-width top band — horizontal-md lockup left, the three nav labels as a small-caps row right; mark in the first fold.

## Chassis
bricolage-manrope

## Visual Specification
## 1. Color Specification

- **Primary hue**: 26° terracotta. It echoes the owner's documented gold standard (the 04-28 terracotta Specimen) while staying off the recent golds (45–72°) and reds (350°); a fired, grounded warm that reads as "built, physical, finished," which is what BUILDABLE claims.
- **Neutral palette (warm, tinted toward terracotta)**: 50 `#FAF4EC`, 100 `#F3E8DA`, 200 `#E7D5C1`, 300 `#D2BA9F`, 400 `#B1967A`, 500 `#8A7057`, 600 `#68513E`, 700 `#4B3A2B`, 800 `#31251B`, 900 `#1C140D`.
- **Accent color (blueprint indigo)**: light `#615FB6`, default `#47459C`, dark `#2D2B65`, glow `#8886CD`.
- **Secondary accent**: the indigo above is the single saturated accent; it carries signal numerals, rules, and the closing field. No third hue.
- **Background**: page bg `#FAF4EC` light / `#1C140D` dark; card/surface `#FFFCF6` light / `#31251B` dark; the terracotta hero field `#B04E24`; the indigo footer field reuses `bgAlt` dark tone and `field` indigo for closing.
- **Text colors**: primary `#2A1E14` light / `#FAF0E3` dark; secondary `#68513E` light / `#D2BA9F` dark; muted/faint `#8A7057` light / `#B1967A` dark. On the terracotta field, ink is cream `#FDF3EC`.

## 2. Typography (bricolage-manrope)

- **Hero phrase rendering**: BUILDABLE set in the `display` face (Bricolage Grotesque) at the `hero` step, small-caps, heavy, flush left against the rail in the upper-left, reversed cream (`fieldInk`) out of the terracotta `field`. The remaining phrase — "before the first line of code. Faithful after the last." — is the deck at the `xl` step in Manrope, sitting just lower-right of the word so the two clauses read as before/after.
- **Type treatment**: steps double as textStyles. Hero = `hero`. Deck = `xl`. Selected-work titles = `3xl` display (the mid-register the owner asks for). Section heads and the standfirst = `md` small-caps. Signal numerals = `2xl` Bricolage with tabular figures. Body/meta = `base`/`sm` Manrope at 1.5 leading, 60–68ch. Micro labels = `2xs` small-caps, floored at 12px. No invented leading or tracking values; the ramp carries them.

## 3. Layout Specification

- **Composition**: columns `single`, axis `radial`, symmetry `left-weighted`, hero_zone `upper-left`, density `crowded`, rhythm `even`, shell_posture `marginal`, field_ratio `balanced`, collapse `rail-to-band`, hero_object `word`. One word anchors the upper-left of a terracotta field; the deck, the signal chips, and the work index radiate outward as rows at increasing distance, so hierarchy is read as distance from the anchor. That literalizes "before/after": the word is the anchor, everything else is measured off it.
- **CSS grid/flex structure**: `display: grid; grid-template-columns: repeat(12, 1fr); column-gap: 24px;` with a reserved right rail `grid-template-columns: minmax(0,1fr) 120px` at the page frame. Hero field spans the full grid rows 1–3; BUILDABLE occupies cols 1–7, deck cols 4–9. Signal chips arc through cols 8–12, rows 2–5. Work index is full-width rows 7–12.
- **Major dimensions**:
  - Hero/featured terracotta field: `min-height: 82vh`.
  - Right rail (header/nav margin): `width: 120px`, full height of the first fold.
  - Max content width: `max-width: none`; side padding `padding: 72px 6vw` left, right padding clears the 120px rail.
  - Section padding: vertical rhythm on the chassis base unit, roughly 72–96px between zones.
- **Nav placement**: right-margin vertical rail, 120px. Horizontal-md lockup at the top of the rail; a vertical nav index below it (work, about, contact), one hairline rule per row, 44px tap rows. No top bar.
- **Hero phrase grid zone**: rows 1–3, cols 1–7, BUILDABLE at `clamp(56px, 10vw, 150px)`, cream on terracotta.
- **Home callout slot**: on `/`, `<SiteCallout />` sits below the selected-work index and above the footer colophon, between the work index and the footer. Its own band, not inside the hero.

## 4. Component Character

- **Border radius**: cards 2px (`sm`), buttons/tags 2px, mark untouched. Tight corners read as a spec, not a card deck; the owner dislikes rounded.
- **Border treatment**: hairline `border` on the bone ground, `fieldBorder` inside the terracotta field, `fieldBorder`/`borderStrong` for the emphatic rule above the footer and under section heads.
- **Shadow**: none. Depth comes from the field value change (terracotta to bone to indigo), not shadow.
- **Density**: crowded but ruled; the index and signal arc are packed, every element on the single left rail.
- **Interactive states**: nav and links underline in indigo `accent` on `_hover`; work-index rows shift ink to `accent` on hover. No motion beyond the entrance and scroll reveal.

## 5. Signal Integration

- **Where signals live**: in the arc radiating from the hero anchor (cols 8–12) as small chips, and a compact strip above the work index.
- **Sports scores**: tabular numerals, Bricolage `2xl`, label in `2xs` small-caps `textFaint`. "Pistons 112–99" with a small W; "Lions 35–39" with an L; the en dash is the score dash. Pistons win is the brighter chip (accent rule beneath); the Lions loss sits quieter.
- **Quote**: the Ryan Holiday line is NOT the hero. It appears as a small attributed pull-quote in the signal arc: "There is just work to be done." attributed "Ryan Holiday" in `textFaint`, indigo rule at left. It seconds the thesis without becoming the poster.
- **Market**: "SPY 732.92, up 0.63%" as a chip, tabular, indigo up-mark.
- **Weather/sun/lunar**: a micro line, "Aldie, clear, 37°F. 9h 24m of light. Last quarter." in `sm` `textMuted`.
- **Golf**: "Hero World Challenge, scheduled" as a faint chip, no leaders yet.
- **Music**: the rotation (Guided by Voices, The War on Drugs, Radiohead) sits in the footer colophon as a standing "on rotation" line, never beside a score as if it happened today.
- **Holiday**: none today; omitted.

## Self-Check
1. Hero quotability: Yes — it is a two-checkpoint credo, quotable whole and screenshot-worthy.
2. Because-of chain: Yes — before/after drove radial axis and left-weighted anchor; the credo's confidence drove the fresh Bricolage display; "built/finished" drove terracotta; the spec register drove tight radii and the margin rail.
3. Render feasibility: Yes — BUILDABLE at 150px in Bricolage is ~700px wide, fits cols 1–7 at 1440 without overflow.
4. Canvas floor feasible: Yes — crowded index plus radial signal arc plus two colored fields fill 80% comfortably.
5. Phone: Yes — at 360 BUILDABLE sets at 4xl (~56px), 9 caps fit the column without a cut, inside the first fold.

## Rationale
The phrase is "Buildable before the first line of code. Faithful after the last." It is Doug's whole career as two checkpoints read off one act: prove it before code, prove it after ship. Because the line is a before/after measured from a single act, the composition is radial with a left-weighted anchor — BUILDABLE sits in the upper-left of a terracotta field and the deck, the signal chips and the work index radiate outward, so the page reads hierarchy as distance from the word. The hero_object is `word`: one word carries the poster, the rest is the deck, which keeps the object changing instead of shipping another marquee statement.

The chassis is bricolage-manrope, which has not shipped in the recent window and is not a condensed-caps reflex. Bricolage Grotesque gives BUILDABLE a distinctive, confident, brand-driven cut rather than a default poster condensed, and Manrope answers it as a humanist grotesque sharing its skeleton, which is the owner's standing requirement that display and body relate. I set it small-caps to get an engraved spec-plate texture that suits a buildability thesis, and heavy so the word reads as something constructed; small-caps is also off the recently overused mixed/caps/lower.

Terracotta at 26° is the fired, finished material of a thing that got made, and it echoes the owner's gold-standard terracotta without repeating the recent golds and reds. Blueprint indigo is the single saturated accent — the drawing the build was checked against. The ground strategy is duotone (terracotta field, indigo closing field, warm bone between), which is the freshest permitted formula and lets the hero sit on a committed terracotta flood while the crowded index stays legible on bone. The margin rail carries the mark and nav off the hero, and the whole page holds on one left rail with tight 2px corners, a spec, not a card deck.
