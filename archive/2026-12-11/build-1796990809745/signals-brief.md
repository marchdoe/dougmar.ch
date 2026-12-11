# Signals Brief — 2026-12-11

## Hero Copy
Pistons by seventeen.

## Hero Rationale
The one unambiguous Doug signal this morning is Detroit: the Pistons won 110-93, a 17-point night. Everything else today is softer (a market down 2.93%, a golf qualifier mid-round, a cold gray Friday), but a Detroit scoreboard is the thing Doug reads first and states flat. I composed the margin out of the box score rather than lifting a line, which also keeps me off the content-lifted lane used the last two days. The deck carries the raw score so the numeral is on the page beside the spoken phrase.
Owner's voice: I watch the Pistons; a 17-point win is a fact I'd say flat, not a slogan.

## Archetype
a trophy-plate poster: one stacked word on a red field, the box score on a gold plate

## Composition
columns: single
axis: diagonal
symmetry: right-weighted
hero_zone: lower-third
density: sparse
rhythm: interrupted
shell_posture: footer-only
field_ratio: type-dominant
collapse: reorder
hero_object: word

## Composition Rationale
A single spoken verdict wants one uninterrupted field, so I moved columns off the suggested masonry to single — masonry's packed blocks would fracture a poster that is one word. Symmetry moved off the start's symmetric to right-weighted so the stacked word hangs to the lower-right and the gold score plate at upper-left draws the diagonal between them. Collapse moved off split-to-sequence (single has no split field to sequence) to reorder, where the gold plate climbs under the word on the phone.

## Mobile
carrier: the stacked word still owns the screen, and the gold score plate moves up directly beneath it so the win reads in the first screen.
first_fold: the hero phrase stacked PISTONS / BY / SEVENTEEN, SEVENTEEN at 3xl right-flush on the red field, mark top-left.
order: hero word, gold score plate (110-93), standfirst, work index, site callout, footer nav
hero_step_360: 3xl
nav_360: mark stays top-left of the red field; nav collapses into the footer data band as a stacked numbered list, 44px tap rows.

## Chassis
alfa-rubik

## Visual Specification
### 1. Color Specification
- **Primary hue**: 6° (committed red). A Detroit win is warm triumph, not a cool status color; deep red at volume is the field everything reverses out of.
- **Neutral palette** (warm ash, tinted toward red): 50 `#FBF3F1`, 100 `#F3E6E3`, 200 `#E3D0CB`, 300 `#CBB1AA`, 400 `#A98D86`, 500 `#846862`, 600 `#5E4844`, 700 `#40302D`, 800 `#2A1E1C`, 900 `#170F0D`
- **Red scale**: 50 `#FDEEEA`, 100 `#FAD9D2`, 200 `#F3B3A8`, 300 `#E88577`, 400 `#DA5847`, 500 `#C8341F`, 600 `#B92016`, 700 `#9E1810`, 800 `#840F09`, 900 `#5C0905`
- **Accent color (gold)**: light `#FBCB4A`, default `#F2B705`, dark `#B38200`, glow `#FBCB4A`
- **Secondary accent**: gold `#F2B705`, used only as the trophy plate (score ground), emphatic rules, and the gold score ink; never as body text on red.
- **Background**: page bg `#9E1810` (red.700), card/surface `#B92016` (red.600), band/bgAlt `#840F09` (red.800)
- **Text colors**: primary `#FBF3F1`, secondary `#F3B3A8`, muted/faint `#E88577`

### 2. Typography
- **Hero phrase rendering**: `display` (Alfa Slab One), stacked on three flush-right lines — PISTONS / BY / SEVENTEEN. SEVENTEEN set at ramp step `hero` (fluid clamp to 160px at 1440); PISTONS and BY are the deck at `2xl`. The word is the object; the deck sits above it.
- **Type treatment**: `hero` for the word, `2xl` for the deck words, `lg` for the standfirst "Final: 110-93.", `md` for section heads, `base` (Rubik) for body held at 1.5-1.6 leading and 60-68ch, `sm` for scoreboard rows, `xs` for footer metadata. Mid-register is the standfirst and the scoreboard rows, so the page is never a jump from poster to 14px.

### 3. Layout Specification
- **Composition**: single / diagonal / right-weighted / lower-third / sparse / interrupted / footer-only / type-dominant / reorder / word. One deep red field; the stacked word hangs flush-right in the lower third, the gold score plate sits upper-left, and the eye cuts the diagonal between them.
- **CSS grid/flex structure**: `display: grid; grid-template-rows: auto 1fr auto; min-height: 100vh;` the hero is one full-bleed field with the gold plate absolutely placed upper-left and the stacked word anchored lower-right via `align-self: end; justify-self: end`.
- **Major dimensions**:
  - Hero field: `min-height: 92vh`
  - Gold trophy plate (score): `width: clamp(260px, 32vw, 420px)`, upper-left
  - Max content width: `max-width: none`; side padding `96px 6vw`. Below-fold prose columns pinned to `max-width: 66ch`.
  - Section padding: `clamp(48px, 7vw, 112px)` vertical
- **Nav placement**: deferred to a footer data band, full width, `height: 140px`. No top bar.
- **Hero phrase grid zone**: rows 2–3, right 7 columns of a notional 12; SEVENTEEN rendered at 160px at 1440, the stack right-flush with a 6vw right margin.
- **Home callout slot**: on `/`, place `<SiteCallout />` below the hero field and above the footer data band, between the work-index section and the footer. No copy or styling from me.

### 4. Component Character
- **Border radius**: cards/plate `6px` (md), tags `3px` (sm), no pills.
- **Border treatment**: bordered where structure needs it; `border` for subtle red-on-red hairlines, `borderStrong` (gold) for the plate edge and section rules.
- **Shadow**: none. Depth is value, not shadow — the gold plate reads by hue, not elevation.
- **Density**: spacious; the upper two-thirds stay nearly empty (sparse), the word lands low.
- **Interactive states**: links shift gold → gold glow on hover; scoreboard rows underline in gold on hover.

### 5. Signal Integration
- **Where signal elements live**: sports on the gold trophy plate (hero), everything else in the footer data band.
- **Sports scores**: the Pistons final `110-93` set large in red ink (`fieldInk`) on the gold plate; below it, one gold-ink line "Q-School: three tied at -6" (Trace, Pak, Dumont de Chassart).
- **Quote**: the Ziglar line is not used; it fails the Doug test, so it is dropped rather than shown unattributed.
- **Holiday elements**: none today.
- **Music**: Guided by Voices and The War on Drugs on one quiet footer rotation line, taste not event. A small memorial line beside it: "Don McLean, 'American Pie,' 81." set as metadata, not as a score.
- **Other signals**: footer ledger carries "SPY 703.50, down 2.93%", "Aldie, 38°F, cloudy", and "Dark by 4:43." each in `textFaint`/`accent` at metadata scale.

## Self-Check
1. Hero quotability: Yes — "Pistons by seventeen." is a flat spoken verdict, quotable on its own.
2. Because-of chain: Yes — victory margin → one stacked word poster → loud fatface Alfa Slab → red-and-gold trophy palette → gold score plate against red field.
3. Render feasibility: Yes — SEVENTEEN at 160px in Alfa is ~945px, inside the 1440 field's ~1268px usable width.
4. Canvas floor feasible: Yes — a drenched red field with the word low and the gold plate upper-left fills the canvas even while sparse.
5. Phone: Yes — at 360 SEVENTEEN sets at 3xl (~50px), ~279px wide, one line inside the 328px column, no cut.

## Rationale
The phrase is a verdict: Pistons by seventeen. It is one fact, said the way Doug says a score, so the page has to be one clean call, not a grid of balanced parts. That pushes the object to a single stacked word — PISTONS / BY / SEVENTEEN flush-right in the lower third — on one committed field, which is why columns collapsed to single and the composition reads type-dominant and sparse: nothing competes with the word.

A spelled scoreboard number-word at 160px wants a face with physical weight, so the chassis is alfa-rubik, an ultra-bold fatface slab with a rounded Rubik body that answers its warmth. It has not shipped once in the window, and it sets SEVENTEEN as a slab you could stub a toe on. Caps and right alignment follow the word's job; stacked texture gives the three lines their vertical column; the wipe entrance reveals the word like a score flipping onto a board.

The palette is the win: committed red at volume with trophy gold, the red-and-gold pair the gold-standard scoreboard already proved, and it leaves the mandated cyan-green because the repetition check asked for a hue 60 degrees off the recent window and a muted green would mute a victory. The gold plate holds the box score (110-93, the Q-School tie) as fieldInk red on gold, the one place gold goes to work; the footer data band carries the market drop, the cold Aldie Friday, the music rotation and Don McLean, each at metadata scale so the word keeps the room.
