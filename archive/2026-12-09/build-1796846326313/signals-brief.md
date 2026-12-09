# Signals Brief — 2026-12-09

## Hero Copy
Client work pays the bills. The experiments are why I'm here.

## Hero Rationale
Doug runs Spaceman for clients (Zeldman, Rolex, The Nature Conservancy, Intuit, LastPass) and builds FishSticks, 15th Club, TeeTurn, Politweets and Twittertale on the side. On a quiet off-season Wednesday with no score to lead with, the honest thing to put over the work index is the reason the index exists. It's an opinion, first person, concrete, and it names exactly the two kinds of rows the catalog below contains: selected work and experiments.
Owner's voice: Doug says the side projects are the point; the client roster keeps the lights on, the experiments are what he's actually here to make.

## Archetype
a type-foundry work catalog with a green spine

## Composition
columns: two-asymmetric
axis: horizontal
symmetry: left-weighted
hero_zone: upper-left
density: dense
rhythm: even
shell_posture: standard
field_ratio: balanced
collapse: rail-to-band
hero_object: list

## Composition Rationale
I moved three axes off the starting tuple. `columns` went two-equal → two-asymmetric because the reversed standfirst wants a narrow pine measure and the catalog wants width, so neither can be half the page. `hero_zone` went center → upper-left because a list-leading page anchors its standfirst where the reading starts, not floating in the middle. `density` went measured → dense because a printed catalog of seven projects plus capabilities earns a packed, hairline-ruled broadsheet, the Klim/NYT discipline, not air. The rail gives `rail-to-band` its rail and keeps one left rail per page, honoring the owner's standing complaint.

## Mobile
carrier: the pine spine collapses to a full-width pine band at the top carrying the lockup, the standfirst phrase and the nav; the work index stacks full-width beneath it on paper.
first_fold: the standfirst phrase "Client work pays the bills. The experiments are why I'm here." in reversed caps, with the stacked-md lockup above it, inside the pine band.
order: brand band (lockup + phrase + nav + day-meta), work index, site callout, footer ledger
hero_step_360: 2xl
nav_360: lockup stays stacked-md at the top of the pine band; the vertical nav index becomes a small-caps list row set under the phrase, still 44px tap rows.

## Chassis
bebas-plex

## Visual Specification
### 1. Color Specification
- **Primary hue**: 166° (pine teal). Sits inside the 140–180° mandate. December, overcast, new moon: a cold month that still has a living green in it. Evergreen, not grey, honoring the saturation-by-default rule for an overcast-but-not-dreary day.
- **Neutral palette** (green-tinted, hues ~165°, tiny chroma):
  - 0: `#FFFFFF`
  - 25: `#FBFDFC`
  - 50: `#F5F8F6`
  - 100: `#EBF0ED`
  - 200: `#DBE4E0`
  - 300: `#C2CECA`
  - 400: `#94A39D`
  - 500: `#697771`
  - 600: `#4D5A55`
  - 700: `#39443F`
  - 800: `#28312D`
  - 900: `#161D1A`
- **Green/primary scale**: 50 `#E8F6F0`, 100 `#CDEEE1`, 200 `#9FDEC8`, 300 `#66C9A9`, 400 `#2FB389`, 500 `#0E9B74`, 600 `#0B7D5F`, 700 `#0A604A`, 800 `#0C4A3C`, 900 `#08322A`
- **Accent color**: light `#2FB389`, default (light scheme fill) `#0A604A`, dark `#08322A`, glow `#66C9A9`. Vivid mark green `#0E9B74` for non-text dots/rules.
- **Secondary accent**: none. One green carries the page.
- **Background**: page bg `#FBFDFC` (light) / `#161D1A` (dark); card/surface `#FFFFFF` / `#28312D`; rail/field `#0C4A3C` in both schemes.
- **Text colors**: primary `#161D1A` / `#F5F8F6`; secondary `#4D5A55` / `#C2CECA`; muted/faint `#697771` / `#94A39D`. On the pine rail: `#F5F8F6` ink, `#9FDEC8` muted.

### 2. Typography
- **Hero phrase rendering**: the phrase is the one h1, set in the `display` face (Bebas Neue), caps, reversed `#F5F8F6` out of the pine rail at ramp step `2xl`. The object (the work index) is larger: project titles at `hero_scale` carry marquee, the standfirst sits one step below them per the non-statement rule.
- **Type treatment**: project titles use the display step sized by `hero_scale` (Bebas caps, ink on paper). The standfirst phrase uses `2xl`. Years and roles use `lede`/`md` in IBM Plex Sans. Metadata in the rail uses `sm`/`xs` Plex. Captions and the ledger footer use `xs`. This spends the middle of the scale: title → standfirst → year/role → meta, four registers, no jump from giant to tiny.

### 3. Layout Specification
- **Composition**: two-asymmetric / horizontal / left-weighted / upper-left / dense / even / standard / balanced / rail-to-band / list. A narrow pine spine carries the lockup, nav, the standfirst phrase and day-meta; a wide paper field carries the work index as a printed catalog. The phrase wants a narrow reversed measure and the index wants width, so the two measures live in two fields.
- **CSS grid/flex structure**: `display: grid; grid-template-columns: minmax(300px, 34%) 1fr;` rail left, index right. Index internally: `display: grid; grid-template-columns: 1fr max-content max-content; column-gap: 2vw; row-gap: 0;` with a `border-top` hairline per row.
- **Major dimensions**:
  - Hero/rail area: `min-height: 100vh` for the pine spine at 1440.
  - Rail width: `34%` (floor 300px).
  - Max content width: `max-width: none`; `padding: 72px 5vw` on the index field, `padding: 64px 40px` in the rail.
  - Section padding: row height ~96px per index entry; 48px block gaps.
- **Nav placement**: vertical nav index inside the pine rail, under the stacked lockup — `work / about / contact` stacked as a list, one `fieldBorder` hairline per row, small-caps, 44px tap rows.
- **Hero phrase grid zone**: rail column, rows below the lockup/nav — upper-left of the viewport, roughly rows 3–5 of the rail, `2xl` reversed caps, ~360–420px tall block.
- **Home callout slot**: on `/`, full width below the work index and above the footer ledger, between the experiments rows and the baseline footer band. Placed, not styled.

### 4. Component Character
- **Border radius**: cards/rows 0; buttons/tags 2px (`sm`); nothing rounded. Owner dislikes rounded corners; a catalog is square.
- **Border treatment**: hairline rows throughout. `border` for index row rules, `borderStrong` for the section break above the footer, `fieldBorder` for rules inside the pine rail.
- **Shadow**: none. Depth comes from the field/paper value split, not shadow.
- **Density**: dense. Packed catalog rows, tight leading on titles, generous only at the block seams.
- **Interactive states**: on `_hover` a row's left edge gains a 3px `#0E9B74` mark and the title shifts to accent ink; nav rows underline in `fieldInkMuted`.

### 5. Signal Integration
- **Market**: footer ledger cell, `SPY 724.36 +0.44%`, the `+` and figure in accent green since it closed up. Tabular nums.
- **Music**: footer ledger center cell, `on rotation: The War on Drugs, Wet Leg, Radiohead`, textMuted. Taste, set quietly, never dated.
- **Golf**: faint rail meta line, `PGA Tour Q-School · scheduled`, textFaint. No leaders, so no prominence.
- **Detroit teams**: one faint rail line, `Detroit · off season, all four`, textFaint.
- **New moon / daylight / weather**: rail dateline block, `Aldie, VA · overcast · 50°F` above `new moon · 1% lit · 9h 19m of daylight`, fieldInkMuted. This is the winter-quiet texture that frames the opinion.
- **Quote**: no quote in signals; none rendered.
- **Holiday**: none today.

## Self-Check
1. Hero quotability: Yes — it's a standalone opinion about why the body of work exists, not a description of it.
2. Because-of chain: Yes — the phrase is the reason over a work index, so the object is a list, the field splits into opinion-spine and work-paper, the chassis is a catalog face, the hue is wintergreen.
3. Render feasibility: Yes — Bebas caps standfirst at `2xl` on the pine rail and titles at clamp max 96px both sit well inside 1440×900 with no overflow.
4. Canvas floor feasible: Yes — a dense seven-row index plus capabilities plus the pine spine fills ~82% easily.
5. Phone: Yes — rail collapses to a pine band, the phrase sits at `2xl` caps inside the first 640px without cutting a word.

## Rationale
The phrase is an opinion about the work, so the object has to be the work itself: a list, titles and years and roles, with the opinion as its standfirst. That decision made every other one. A list-leading page splits naturally into the reason and the evidence, which is why the canvas is two-asymmetric with a narrow pine spine (the opinion, reversed) facing a wide paper field (the catalog). The split-field ground formula falls straight out of that, and it is the one ground strategy not used in the last seven nights.

Bebas Neue is the catalog face in the chassis table, tagged Specimen / Index / Split and described as editorial and declarative. For a printed-register work index of seven projects it does the job no other available chassis does: condensed caps titles that read as a type-foundry catalog. It loads a single weight and no italics, so the treatment is caps, roman, regular by the face's own nature, and I let that stand rather than fight it. The texture decision moves off the recent run with `vertical`: a rotated section marker running the pine spine, legible and crisp, no tiled ground anywhere near it.

The pine teal at 166° sits inside the mandate and reads as the only green a December new-moon Wednesday can honestly carry: cold, evergreen, alive rather than grey. It lives as a drenched spine, not a whole-page flood, so the paper index stays bright and the market, music and day-meta signals read without fighting the field. The mark sits on the pine spine in original colour, where its white disc clears contrast in both schemes, keeping the real circular brand in the first fold at 1440 and 360.
