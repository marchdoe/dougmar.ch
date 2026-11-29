# Signals Brief — 2026-11-29

## Hero Copy
Life is really simple, but men insist on making it complicated.

## Hero Rationale
From today's `signals.quote`, Confucius. It wins over the only strong "about Doug's day" alternatives, two Detroit losses on the same weekend (Lions 35–39, Red Wings 2–3), which are a double downer and which the recent window already ran into the ground with Pistons, Wings and Lions scoreboards back to back. This line is not a stranger's poster: it states Doug's actual method, cut the complication down to what ships, close the gap. The author renders in full on the paper field directly under the simple clause.
Owner's voice: Doug spends his whole working life proving a thing is simpler than people built it, so he'd nod at a line that says the work is simple until men complicate it.

## Archetype
A split argument: an almost-empty simple half facing a packed complicated half.

## Composition
columns: two-equal
axis: horizontal
symmetry: broken
hero_zone: center
density: sparse
rhythm: accelerating
shell_posture: none
field_ratio: field-dominant
collapse: split-to-sequence
hero_object: statement

## Composition Rationale
The phrase breaks cleanly into a simple clause and a complicating one, so two-equal horizontal fields set the two halves against each other and let the eye choose. I moved symmetry off the suggested `symmetric` to `broken` because the whole argument is the inequality: equal real estate, wildly unequal content, a near-empty bone half facing a packed blue half. I moved collapse off `reorder` to `split-to-sequence` because the split is the entire device and at 360 it has to become two adjacent full-width bands or the irony dies.

## Mobile
carrier: The two fields become two stacked full-width bands — the calm bone band carrying "Life is really simple" and Confucius, then the midnight-blue band carrying the rest of the line and the day's crowded signals — so the simple/complicated contrast survives by adjacency.
first_fold: "Life is really simple" at the hero step on the bone band, the stacked mark top-left above it, Confucius in amber small-caps beneath.
order: mark + hero clause (Life is really simple) + Confucius, complication band (but men insist on making it complicated + the day's signals), selected work, site callout, footer
hero_step_360: hero
nav_360: No nav bar; the mark-over-wordmark lockup sits top-left of the first bone band; work titles become tap rows further down; about and contact in the footer.

## Chassis
source-serif-text

## Visual Specification
**1. Color Specification**

- **Primary hue**: 225° (cobalt ink). A cool contemplative blue for the "complication" field. It reads as a clearly different family from the recent petrol-teal (187°) and spruce (162°): blue, not teal.
- **Neutral palette (warm bone)**: 50 #FAF7F0, 100 #F0EADD, 200 #E3DAC6, 300 #D0C4A9, 400 #AEA488, 500 #837A64, 600 #6E6552, 700 #4D4739, 800 #2A2620, 900 #16130D
- **Accent (burnt amber)**: light #A85A14, default #B5700F, dark #8A4A12, glow #D98C28
- **Secondary accent**: the cobalt itself (#0F1A40 field, #2A41A0 line) is the structural second hue; amber is the only saturated mark.
- **Background**: page bg (light) #FAF7F0, (dark) #16130D; card/surface (light) #FFFFFF, (dark) #262118; the blue field #0F1A40 both schemes.
- **Text colors**: primary (light) #16130D / (dark) #F3EFE4; secondary (light) #4D4739 / (dark) #C3BBA8; faint (light) #6E6552 / (dark) #938A76. On the blue field: fieldInk #F3EFE4, fieldInkMuted #AEB9DC.

**2. Typography**

- **Hero phrase rendering**: `display` token (Source Serif 4, one optically-sized family running display and body). "Life is really simple," set at the `hero` step (clamp to ~108px at 1440), weight light, cobalt ink on the bone field, left-aligned, wrapping two or three lines with generous air. "but men insist on making it complicated." set a full register down at `3xl`, fieldInk, as the header of the blue field.
- **Type treatment**: hero at `hero`; the complication clause at `3xl`; the day's signal rows at `base`/`sm` with tabular figures inside the blue field; Confucius attribution at `lede` small-caps in amber on the bone field; work index titles at `2xl`. Middle of the scale is spent: standfirsts, section heads and the attribution sit between the 108px hero and 15px body so no page jumps from marquee to micro.

**3. Layout Specification**

- **Composition**: two-equal / horizontal / broken / center / sparse / accelerating / none / field-dominant / split-to-sequence / statement. Two color fields of matched width set the simple clause against the complicated one; the inequality between a nearly empty bone half and a crammed blue half is the argument the quote makes.
- **CSS grid/flex**: hero `display: grid; grid-template-columns: 1fr 1fr; min-height: 100vh`. Left cell = bone field, content centered vertically, padding `96px 5vw`. Right cell = blue field `#0F1A40`, clause top, signal rows accelerating beneath, padding `96px 5vw`.
- **Major dimensions**: hero `min-height: 100vh`; no sidebar; `max-width: none` with `5vw`–`6vw` side padding (full-bleed split, not a centered column). Below the hero, selected-work section padding `120px 6vw`; callout band full width; footer `64px 6vw`.
- **Nav placement**: none. The stacked-md lockup (mark above wordmark) sits top-left of the bone field, inside the first fold. Work titles below are the in-content nav; about/contact live in the footer.
- **Hero phrase grid zone**: "Life is really simple," occupies the left cell, rows spanning the vertical center, ~44ch max, ~108px at 1440. The second clause heads the right cell at the top, ~40px.
- **Home callout slot**: on `/`, `<SiteCallout />` sits below the selected-work section and above the footer, full width, between the work index and the footer colophon. No copy or styling authored for it.

**4. Component Character**

- **Border radius**: 0 on the fields and work rows (hard edges carry the split); sm (2px) on any inline chip.
- **Border treatment**: hairlines in `border`; section breaks and the footer rule in `borderStrong`; rules inside the blue field in `fieldBorder`.
- **Shadow**: none. Depth comes from the two ground values, not shadow.
- **Density**: deliberately split, sparse on the bone half, crowded on the blue half.
- **Interactive states**: work titles shift to accent on hover and gain an amber underline; links in the footer underline on hover.

**5. Signal Integration**

- **Where signals live**: the blue "complication" field. The day's many facts are literally the complication crammed into the half that men complicate.
- **Sports scores**: Lions 35–39 (L) and Red Wings 2–3 (L) as tight index rows, labels in fieldInkMuted, scores in fieldInk tabular figures, the losing margin ticked in amber glow.
- **Quote**: IS the hero phrase, split across the two fields; "Confucius" set in amber small-caps under the simple clause on the bone field.
- **Market**: SPY +1.62% as a signal row in the blue field.
- **Weather/moon**: Overcast 46°F and last quarter moon (68%) as rows.
- **Golf**: "Hero World Challenge, tees off" one quiet row.
- **Music**: Tobin Sprout and Guided by Voices named in the footer colophon as "in rotation," taste not event, away from the scores.

## Self-Check
1. Hero quotability: Yes — a complete, attributed aphorism that stands alone.
2. Because-of chain: Yes — the clause splits into simple/complicated, so split-field two-equal with broken symmetry; the literary quote picks a quiet book serif; paper vs midnight blue are the two states; signals fill the complicated half.
3. Render feasibility: Yes — 108px on a ~660px half-panel wraps to 2–3 lines with room to spare.
4. Canvas floor feasible: Yes — the blue half is packed with signal rows and the bone half holds a marquee clause plus the mark; 78% is reachable.
5. Phone: Yes — "Life is really simple" at the hero step (64px) wraps to two lines inside the first 640px without cutting a word.

## Rationale
The hero is Confucius, "Life is really simple, but men insist on making it complicated," chosen from today's quote because it is not a stranger's aphorism bolted onto the page: it is Doug's working method stated by someone else. His whole career is cutting a thing down to what actually ships; the line maps onto "cut what doesn't matter, ship what's left" exactly. It beats the only competing day-of signals, two Detroit losses on one weekend, which are both a downer and a lane the recent window has worn thin.

The line has two halves, and the two halves disagree, so the composition is a two-equal horizontal split with broken symmetry: a nearly empty bone field carrying "Life is really simple," and a midnight-blue field crammed with "but men insist on making it complicated" and the whole crowded ledger of the day, the losses, the market tick, the overcast, the moon. Equal width, opposite density. That is the productive irony the gold-standard fairway split was praised for. The chassis is Source Serif 4 alone, a quiet optically-sized book serif that has never shipped here, set light and roman: the register of a considered sentence, not a shout, which is the register the quietest hero in the catalog was built for. Display and body share one skeleton because it is literally one family.

The palette is the argument in color. Warm bone is the simple field, where one clause breathes with the mark. Cobalt ink, hue 225, is the complicated field, drenched, holding the day's complication; it reads as a clearly different family from the recent teals and spruces, answering the repetition flag. A single burnt-amber accent is the one thread allowed to cross both grounds, tuned so it clears contrast on paper and on the near-black blue alike. Motion holds the hero still on load, which is what a line about simplicity wants, and lets only the sections below rise as you scroll.
