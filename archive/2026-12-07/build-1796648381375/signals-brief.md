# Signals Brief — 2026-12-07

## Hero Copy
Deep in both. Not a generalist.

## Hero Rationale
This is an owner-voice line that has not shipped yet, and it is the one claim the Spaceman client roster proves on sight. Scheffler winning the Hero World Challenge is a loud signal, but it is somebody else's win; the artifact-led day the composition mandate points at wants Doug's own evidence leading, not a scoreboard. The line beats a golf or market signal because it is the thesis of the whole portfolio, design and engineering on one desk, and Zeldman, Rolex, The Nature Conservancy, Intuit and LastPass are the receipts.
Owner's voice: it is verbatim from his own list of lines he would say, short and declarative, a claim he backs with a decade of client work.

## Archetype
an artifact nameplate on a winter void, client roster as the evidence

## Composition
columns: single
axis: diagonal
symmetry: right-weighted
hero_zone: edge-bound
density: crowded
rhythm: interrupted
shell_posture: footer-only
field_ratio: type-dominant
collapse: reorder
hero_object: artifact

## Composition Rationale
The claim "Deep in both. Not a generalist." is unsupported unless its evidence is on the page, so the artifact leads and a left signal stratum crowds the void while the Spaceman nameplate and client roster gather hard against the right edge: that is the right-weighted, edge-bound, type-dominant plate the date-derived start describes, and I kept it because it genuinely fits. The one axis I moved off the start is `collapse`, from `hero-only` to `reorder` (a discouraged value): at 360 the left-edge signal stratum would otherwise stack first and push the name below the fold, so reorder pulls the Spaceman nameplate and its caption to lead and drops the signals beneath, keeping the idea first on the phone.

## Mobile
carrier: At 360 the diagonal and the left stratum are gone; the client roster stacks directly under the name as a flush vertical index, and that roster is what proves the claim.
first_fold: "Spaceman" at 4xl, the hero phrase "Deep in both. Not a generalist." as its caption, and the first two client rows.
order: brand mark, Spaceman title, caption (hero phrase), client roster, signal stratum, site callout, footer index
hero_step_360: 4xl
nav_360: mark stays top-left of the hero; the footer index band stacks full-width at the foot, same vertical list.

## Chassis
big-shoulders-atkinson

## Visual Specification
### 1. Color Specification
- **Primary hue**: 206° steel cobalt. Inside the mandate's 195–240° cool-blue target. Winter, new moon at 1.5% illumination, nine hours of daylight: a deep-dark field with one cold saturated blue is the honest palette, and cobalt reads as engineering-precise rather than decorative.
- **Neutral palette** (blue-tinted): 50 `#EEF2F7`, 100 `#DCE4EE`, 200 `#BDC9D9`, 300 `#9DADC2`, 400 `#8495AB`, 500 `#5E7089`, 600 `#47576E`, 700 `#313F53`, 800 `#1B2434`, 900 `#0B101A`
- **Accent color**: light `#6EB6E6`, default `#2E8FD6`, dark `#2173B2`, glow `#6EB6E6`
- **Secondary accent**: none
- **Background**: page bg `#0B101A`, card/surface `#1B2434`, second ground (bgAlt) `#121A2A`
- **Text colors**: primary `#EEF2F7`, secondary (muted) `#9DADC2`, faint `#8495AB`

### 2. Typography
- **Hero phrase rendering**: The artifact is the marquee. "Spaceman" renders in the `display` face (Big Shoulders Display) at `hero` scale in accent cobalt, flush right. The hero phrase "Deep in both. Not a generalist." is the h1 and sits one step down at `3xl` in `text` white, directly beneath the name as its caption. Client roster names set at `2xl` as a flush-right stacked index. This spends the middle of the scale: `hero` name, `3xl` caption, `2xl` roster, `sm` metadata and labels, `base` signals.
- **Type treatment**: Use the ramp steps as textStyles. Name: `hero` for "Spaceman", `3xl` for the caption, `2xl` for client names, `sm` for role/year metadata and section labels, `base` (14–16px) for signal copy. Small-caps across the display register via `font-variant-caps`. Body signal copy held to 60–66ch, leading 1.5.

### 3. Layout Specification
- **Composition**: single / diagonal / right-weighted / edge-bound / crowded / interrupted / footer-only / type-dominant / reorder / artifact. One column of content pinned to the right edge; a narrow signal stratum runs the left edge, so the eye cuts from the name top-right down through the roster to the signal data lower-left, corner to corner. Type carries everything; the cobalt is subordinate.
- **CSS grid/flex structure**: `display: grid; grid-template-columns: minmax(0, 0.9fr) minmax(0, 2.1fr); align-items: start`. Left column is the signal stratum; right column is the artifact plate.
- **Major dimensions**:
  - Hero/artifact plate: `min-height: 88vh`
  - Signal stratum: left column, ~28% width, cobalt field band (`field`)
  - Max content width: `max-width: none`; side padding `clamp(24px, 6vw, 112px)`
  - Section padding: vertical rhythm on the chassis base unit, roughly 48–72px between strata
- **Nav placement**: deferred to the footer band (footer-only). Nav is a vertical index list there.
- **Hero phrase grid zone**: artifact plate, right column, rows 1–4. "Spaceman" occupies the top of the right column at `clamp(72px, 10vw, 148px)`; the caption sits rows 3–4 at `3xl`; roster rows 5–9.
- **Home callout slot**: on `/`, place `<SiteCallout />` below the signal strip and above the footer colophon, full width of the content column. Between the signal strip and the footer. No copy or styling authored for it.

### 4. Component Character
- **Border radius**: cards/panels `none` (0); tags `sm` (2px); nothing rounded (owner complaint).
- **Border treatment**: hairline `border` on roster rows and the signal stratum edge; `borderStrong` as the single rule dividing hero from footer.
- **Shadow**: none. Depth comes from the surface-lightness step (`surface` lighter than `bg`), not shadow.
- **Density**: crowded but ordered. The left signal stratum and the roster pack the plate; the one caesura is the gap above the caption.
- **Interactive states**: links and roster rows shift to `accentAlt` on `_hover`, 120ms; no transforms.

### 5. Signal Integration
- **Where signal elements live**: the left-edge cobalt `field` stratum, stacked vertically.
- **Sports scores**: golf as a ruled line, `base` Atkinson, label in `fieldInkMuted` small-caps: "Hero World Challenge, Final. Scheffler −22. Young −20." Lions below it: "Lions 20-12. Win."
- **Market**: "SPY 728.08, down 1.50%." in `fieldInk`, the down move in muted, no red.
- **Weather / lunar**: "Aldie, Virginia. 59°F, patchy rain." and "New moon. 1.5% lit." stacked in the stratum.
- **Music**: a standing line at the stratum foot, "On rotation: My Morning Jacket, The War on Drugs, Guided by Voices." Taste, not an event; set quieter in `fieldInkMuted`.
- **Quote / holiday**: no holiday today; the Judy Garland quote is not used (the artifact caption carries the page).

## Self-Check
1. Hero quotability: Yes — "Deep in both. Not a generalist." stands alone as a claim, screenshot-worthy, not a descriptive label.
2. Because-of chain: Yes — artifact object because the line is a claim needing evidence; big-shoulders because a nameplate needs athletic condensed scale; dark-void cobalt because December new-moon stillness; left signal stratum because the roster is the hero.
3. Render feasibility: Yes — "Spaceman" at 148px condensed fits flush-right at 1440 with room; caption at 3xl sits below it cleanly.
4. Canvas floor feasible: Yes — signal stratum, artifact plate, roster and footer fill 72% without filler.
5. Phone: Yes — at 360 the name sets at `4xl` with the caption inside the first 640px, no word cut; roster and signals reorder below.

## Rationale
The phrase is a claim, "Deep in both. Not a generalist.", and a claim on a portfolio needs evidence in view or it is just a boast. That decided the object: artifact, not statement. The largest thing on the page is the Spaceman nameplate, and the proof under it is the client set the owner has said stays buried too often, Zeldman, Rolex, The Nature Conservancy, Intuit, LastPass, set as a flush-right index. The hero phrase steps down to its caption role at 3xl and remains the single h1.

Composition follows from the nameplate. A name wants an edge to hang on, so the plate is right-weighted and edge-bound, with a narrow cobalt signal stratum crowding the left so the page reads corner to corner rather than as a centred card. Big Shoulders Display carries "Spaceman" at athletic signage scale, and it has not shipped in the recent window while three condensed and serif faces have; Atkinson Hyperlegible is a genuinely strong body for a roster of real names and real scores, and the two share an upright, no-nonsense construction. Set in small-caps with the display at heavy weight, flush right, it reads as a considered catalog nameplate, not the full-caps shout of the last three days.

Palette is December honest: a near-black cobalt-slate void at new moon, one steel-cobalt accent floating the name and flooding the signal band, no second hue. That is dark-void, a formula off the recent list, and it keeps the color load-bearing and rare: the blue marks exactly two things, the name and the data stratum, and everything else is ink on dark. Layout pins the nameplate top-right, the caption beneath it, the roster below that, and the day's signals down the left edge, with the footer index band deferring all navigation to the foot so nothing sits above the mark.
