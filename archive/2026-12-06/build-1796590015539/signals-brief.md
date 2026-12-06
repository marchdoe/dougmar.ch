# Signals Brief — 2026-12-06

## Hero Copy
Nineteen under. Three clear.

## Hero Rationale
The Hero World Challenge flipped overnight from the packed tie that led yesterday's page into a runaway: Scheffler sits at −19, three strokes clear of Cameron Young at −16, with the rest of the field stacked behind. That gap is the only signal today that is unambiguously Doug's register, a score stated plainly, and it carries a mood the market drop and the new moon can only echo: inevitability. The Twain quote reads as relationship advice, not a line about design, golf, or the work, so it loses the Doug test to a scoreboard. Same lane as yesterday (composed) is justified: the leaderboard is the day's strongest fresh event, and the honest rendering of a three-shot lead is a composed score line, not a raw fact or a borrowed quote.
Owner's voice: Doug has four holes in one and says a score is a score; "Nineteen under. Three clear." is exactly how he'd call a runaway.

## Archetype
a scoreboard readout orbiting its leader, acid field in the winter dark

## Composition
columns: masonry
axis: radial
symmetry: broken
hero_zone: lower-third
density: sparse
rhythm: accelerating
shell_posture: none
field_ratio: field-dominant
collapse: reorder
hero_object: word

## Composition Rationale
The runaway-leader story maps directly onto the starting tuple, so I kept most of it on fit, not inertia: radial makes position read as distance from the leader, sparse and lower-third hold the upper field nearly empty (the three-shot gap, and the new-moon dark), field-dominant duotone commits two color planes, and broken puts CLEAR as the violation that anchors the orbit. I moved collapse off the mandate's `rail-to-band` to `reorder` because `shell_posture: none` leaves no rail to promote, and reorder lifts the lower-third hero to lead the phone so the idea opens the page at 360.

## Mobile
carrier: The orbit flattens; CLEAR on the chartreuse plane leads, then the chasing field drops into a straight ranked list with Scheffler at −19 on top.
first_fold: The hero word CLEAR, the deck "Nineteen under. Three clear.", and Scheffler's −19 line.
order: mark, hero (CLEAR + deck), leaderboard, work index, signal tiles, site callout, footer
hero_step_360: hero
nav_360: No header nav; the mark sits top-left above the hero, the stacked work index further down is the nav.

## Chassis
space-mono-archivo

## Visual Specification
### 1. Color Specification
- **Primary hue**: 108° (acid chartreuse). Chosen as the only hue family that lands ≥30° from every hue in the recent 14-night window (72° olive is 36° off, 152° emerald 44° off) while carrying a golf-green charge pushed acid-bright for a dominant leader. A different green from the muted emeralds and spruces already worn.
- **Neutral palette** (ink teal, tinted toward 192°): 50 `#EEF4F3`, 100 `#DBE6E4`, 200 `#BACBCA`, 300 `#92AAA9`, 400 `#688483`, 500 `#4B6665`, 600 `#395150`, 700 `#2A3E3D`, 800 `#182B2B`, 900 `#0C2022`
- **Accent color** (chartreuse): light `#CCDE73`, default `#AEC638`, dark `#6C7F20`, glow `#C0D650`
- **Secondary accent**: none. One accent carries the page; the duotone partner is the dark teal ground itself.
- **Background**: page bg (dark) `#0C2022` / (light) `#F7FAE8`; card/surface `#2A3E3D` (dark) / `#EEF4F3` (light); the chartreuse hero plane `field` `#C0D650`
- **Text colors**: primary `#EEF4F3` (dark) / `#0C2022` (light); secondary `#BACBCA` / `#395150`; muted `#688483` / `#4B6665`

### 2. Typography
- **Hero phrase rendering**: `display` (Space Mono) at the `hero` step. The single word CLEAR sets at `clamp(81px, 11vw, 160px)`, flush left to the page rail, as `type-as-texture` nearly bleeding the chartreuse plane. The full phrase "Nineteen under. Three clear." sits beneath it as the deck at the `2xl` step. CLEAR is the one h1.
- **Type treatment**: `hero` for CLEAR; `2xl` for the deck standfirst; `xl` for the chasing-field score tiles (Scheffler's `−19` and the satellites); `lg` for work-index project titles and section heads; `base` for body/captions; `sm` for the footer data strip and the Twain footnote; `xs` for micro labels and position numbers. Scores and the SPY figure use `font-variant-numeric: tabular-nums` so the mono readout aligns column-true. Middle of the scale is spent: deck at 2xl, tiles at xl, titles at lg, body at base.

### 3. Layout Specification
- **Composition**: `masonry / radial / broken / lower-third / sparse / accelerating / none / field-dominant / reorder / word`. The orbit makes the leaderboard legible as dominance: the leader anchors low-left, the chasing field reads as distance from him, and CLEAR lands in the lower third with the dark new-moon field held nearly empty above it. The gap on the page is the three-shot gap.
- **CSS grid/flex structure**: `display: grid; grid-template-columns: repeat(12, 1fr); grid-template-rows: repeat(12, 1fr); min-height: 100vh`. The dark teal field is the base plane; a chartreuse plane occupies the lower ~45% (rows 7–12). Satellites positioned absolutely within the upper plane at increasing radius from the lower-left anchor. Signal tiles below the fold use `grid-template-columns: repeat(auto-fit, minmax(240px, 1fr))` with varied row-spans for the ragged masonry edge.
- **Major dimensions**:
  - Hero field: `min-height: 100vh`; chartreuse plane `min-height: 46vh` pinned bottom
  - No fixed sidebar (shell posture none)
  - Max content width: `none`; `padding: 96px 6vw` at 1440, `56px 7vw` below the fold
  - Section padding: intervals shrink descending (accelerating): orbit zone 120px gaps, signal band 48px, footer 32px
- **Nav placement**: no header nav. The work index below the fold is the in-content nav to `/work/*`. Mark top-left of the dark teal field, clearing the 44px site rail, inside the first fold at 1440 and 360.
- **Hero phrase grid zone**: CLEAR occupies rows 8–11, columns 1–7, at `clamp(81px, 11vw, 160px)` (158px at 1440, 81px at 360). Deck in row 12, columns 1–6.
- **Home callout slot**: on `/`, `<SiteCallout />` sits below the signal-tile band and above the footer data strip, between the signals and the footer. Full width of the content column. No copy or styling authored for it.

### 4. Component Character
- **Border radius**: cards 2px, buttons 2px, tags 0. Crisp, terminal/scoreboard register.
- **Border treatment**: bordered. Hairlines in `border`; score-tile and section breaks in `borderStrong`; rules inside the chartreuse plane in `fieldBorder`.
- **Shadow**: none. Depth comes from the two color planes, not elevation.
- **Density**: sparse up top, accelerating to measured in the signal band.
- **Interactive states**: work-index titles underline on hover in `accent`; tiles shift ground one step on `_hover`. No transforms beyond color.

### 5. Signal Integration
- **Where signal elements live**: golf is the hero and the orbit (upper + lower planes); market, moon, weather, music live in the masonry signal band below the fold; weather also as a metadata line beside the mark.
- **Sports scores**: leaderboard as a mono terminal readout. Scheffler `−19` anchors innermost at `xl`, chartreuse on dark teal; Young `−16`, Si Woo `−15`, Xander `−13`, Burns `−13` as satellites at increasing radius, position numbers in `xs` tabular. "Hero World Challenge, in progress" set in `sm` small caps.
- **Quote**: not the hero. A quiet footnote in the footer data strip, `sm`: "Never allow someone to be your priority while allowing yourself to be their option." with "Mark Twain" attributed in `xs`.
- **Holiday**: none today.
- **Music**: "On rotation: My Morning Jacket, The War on Drugs." in the footer data strip, `sm` in `textMuted`, ≥13px, cleared against the ground. Taste, not an event, set apart from the scores.
- **Market**: a signal tile, "SPY 728.08, down 1.50%." mono `xl` figure, chartreuse on dark, a small down caret in `accent`.
- **Moon / weather**: "New moon. 3.8% lit." tile ties the dark upper field to the new moon; "Aldie, VA · overcast · 54°F · 9.4 hrs light" as a `xs` metadata line beside the mark.

## Self-Check
1. Hero quotability: Yes — "Nineteen under. Three clear." is a clean standalone golf call, screenshot-worthy.
2. Because-of chain: Yes — a runaway lead drives the orbit (distance from leader), the acid-vs-dark duotone (lit leader / dark pack), the mono scoreboard chassis, and the low hero under an empty field.
3. Render feasibility: Yes — CLEAR (5 mono chars) at 158px is ~550px wide, fits 1440 flush-left with room.
4. Canvas floor feasible: Yes — two committed color planes plus the orbit and signal band fill well past 75%.
5. Phone: Yes — reorder lifts CLEAR to lead; at the `hero` step (81px) "CLEAR" is ~280px wide inside 360 without a cut.

## Rationale
The phrase is "Nineteen under. Three clear." A runaway golf lead, the opposite of yesterday's packed tie. That dictated everything. A runaway is read as distance, so the axis is radial: the leader anchors the field and every other name is placed by how far back it sits. The gap wants emptiness, so density is sparse and the hero lands in the lower third, leaving the upper field open as both the margin between first and second and the new-moon dark overhead. The one resonant word, CLEAR, becomes the object at poster scale, with the full line as its deck.

Chassis is space-mono-archivo because a leaderboard is a readout and mono aligns the scores column-true. It is the least-used face in the window and answers the brand ban on costume mono with a real reason: this page is literally a scores readout, not a developer affectation, and Archivo keeps the prose out of mono. CLEAR sets in bold mono caps as type-as-texture nearly bleeding the chartreuse plane, flush left to a single rail, which also satisfies the owner's standing complaint about competing margins.

Palette is a duotone that enacts the split: acid chartreuse at 108° for the lit leader, deep ink teal for the pack chasing in the dark. The chartreuse is the freshest hue available at ≥30° from a window crowded with mid-greens and blue-purples, and it reads acid, not emerald. Two committed planes make it field-dominant without a neutral void and without repeating the dark-void formula. The mark sits top-left in the dark teal first fold where the white disc carries it in original color, and the whole descent accelerates: sparse orbit up top, the signal tiles packing tighter toward a ragged masonry bottom edge.
