# Signals Brief — 2026-11-28

## Hero Copy
Closing the gap between what gets designed and what gets built.

## Hero Rationale
This is Doug's own line, lifted verbatim from his "Lines I would say," and it is the sentence his whole career sits on: checking a design is buildable before code, checking what ships looks like the mockup. Today's signals offer only a Lions loss and a tidy Pistons win, no composed line fresher than yet another Detroit score (five of the last thirteen heroes were scoreboards), while the sidebar reads (AI collapsing the middle of building, a lament for the web industry) make a craft thesis the resonant line. It runs content-lifted two days running, but yesterday's was a product claim about a golf app and this is the identity thesis, a different register entirely, and the work index underneath it is the proof. Owner's voice: it is his sentence for what he does, the gap he has spent ten years closing between design and build.

## Archetype
a drenched specimen index, the thesis set as a masthead over the work

## Composition
columns: irregular-twelve
axis: vertical
symmetry: broken
hero_zone: full-bleed
density: dense
rhythm: syncopated
shell_posture: folded-into-hero
field_ratio: drenched
collapse: stack
hero_object: list

## Composition Rationale
The thesis is only proven by the work, so the index leads (`hero_object: list`) and the line stands over it as a standfirst. I moved three axes off the starting tuple: `axis` to vertical because a work index reads top to bottom and `radial` would force an orbit the projects do not have; `symmetry` to broken so the twelve-unit rows break alignment off a single left rail like a type specimen rather than a tidy table; and `hero_zone` to full-bleed because the drench fills the whole field and the masthead lives inside it. Columns, density, syncopation, folded-into-hero, drenched and stack stayed on the mandate's suggestion because they already serve a dense drenched specimen.

## Mobile
carrier: At 360 every zone keeps its order and stacks full-width: the italic thesis leads as a masthead, then the work index as full-width ruled rows, with saffron held for the weekend's winning Detroit lines.
first_fold: the stacked-lg mark top-left, the thesis "Closing the gap between what gets designed and what gets built" at 2xl, the three nav labels, and the first index row.
order: lockup, thesis, nav, work index, site callout, data strip footer
hero_step_360: 2xl
nav_360: lockup stays top-left; the three small-caps labels wrap to one row beneath the thesis; mark in the first fold.

## Chassis
anybody-franklin

## Visual Specification
### 1. Color Specification
- **Primary hue**: 72° (deep olive). Warm yellow-green reads earthy and material, not the cool Detroit green cluster; it deviates from the 140-180° mandate deliberately because the recent window is saturated with cool greens and the repetition check flagged green proximity. Olive sits 80°+ from 152/162/187 and reads warm against all of them.
- **Neutral palette (the olive family that carries the page)**: 50 `#f6f7ea`, 100 `#e9edc6`, 200 `#d4dc94`, 300 `#bcc862`, 400 `#a0b03c`, 500 `#83922d`, 600 `#677524`, 700 `#4e591c`, 800 `#373f15`, 900 `#23280d`
- **Accent color (saffron)**: light `#f4ce6b`, default `#e3a81f`, dark `#b2800f`, glow `#f6dd95`
- **Secondary accent**: none. One accent carries wins and highlights; the loss is set in muted ink.
- **Background**: page bg `#373f15` (deep olive drench), card/surface `#4e591c`, band/bgAlt `#23280d`. Light scheme: page `#e9edc6`, surface `#f6f7ea`, band `#d4dc94`.
- **Text colors**: primary `#f6f7ea`, secondary `#d4dc94`, muted `#bcc862`. Light scheme: primary `#23280d`, secondary `#373f15`, muted `#4e591c`.

### 2. Typography
- **Hero phrase rendering**: the thesis is the page's one h1, set in the `display` face (Anybody) at ramp step `4xl`, italic, all-caps, light weight, centred as a masthead band across the top of the drenched field. Because `hero_object` is `list`, the thesis steps down from marquee and the work index titles take the marquee step.
- **Type treatment**: project titles (the object) at `hero` step, upright caps light, reversed in olive.50 out of the olive field. Thesis at `4xl`. Section labels and the vertical spine label at `sm`. Index metadata (year, role, client) in the body face (Libre Franklin) at `base`, holding a 60-66ch measure at 1.5 leading. One mid-register standfirst step (`lg`) sits between the thesis and the index so the page is never two sizes only.

### 3. Layout Specification
- **Composition**: irregular-twelve / vertical / broken / full-bleed / dense / syncopated / folded-into-hero / drenched / stack / list. The work is the evidence for the thesis, so the index leads and the thesis stands over it as a centred masthead; the twelve-unit grid lets each project row span differently so the index reads as a specimen, not a table.
- **CSS grid/flex structure**: `display: grid; grid-template-columns: repeat(12, 1fr); column-gap: clamp(16px, 2vw, 32px)`. Masthead spans cols 2–11; each index row: title cols 1–8, year col 9, role cols 10–12, with per-row span shifts for the broken rhythm.
- **Major dimensions**:
  - Masthead/hero area: `min-height: 60vh`
  - No sidebar; a 48px vertical spine label hangs on the left rail
  - Max content width: `max-width: none`, `padding: clamp(72px, 7vw, 120px) 6vw`
  - Section padding: vertical rhythm on the chassis base unit; rows at `clamp(28px, 4vh, 56px)` separation, syncopated
- **Nav placement**: folded into the hero. The three links sit as small-caps labels centred directly beneath the thesis, part of the masthead composition, not a top bar.
- **Hero phrase grid zone**: masthead rows 1–3, cols 2–11, centred; `4xl` thesis at roughly 48–84px across 360→1440, well under the chassis ceiling.
- **Home callout slot**: on `/`, `<SiteCallout />` sits below the hero, between the work index and the footer data strip, full width. No copy or styling written here.

### 4. Component Character
- **Border radius**: cards/panels 2px, buttons/tags 2px, the saffron signal band 0. Sharp, specimen-like.
- **Border treatment**: hairline rules between index rows in `border` (olive.600); section breaks in `borderStrong` (olive.400). Bordered rows, no boxes.
- **Shadow**: none. Depth comes from value (surface olive.700 against bg olive.800), never shadow, which suits the flat drench.
- **Density**: dense, information-forward.
- **Interactive states**: on hover a project row lifts its title to saffron accent and draws a saffron underline from the left rail; nav labels gain the accent on hover.

### 5. Signal Integration
- **Where signal elements live**: a flooded saffron band (the `field` token) sits below the work index titled "This weekend in Detroit"; place/date/weather live as a `textFaint` metadata line under the masthead; market and music live in the footer data strip.
- **Sports scores**: Pistons 113–98 and Red Wings 2–0 set as the loud figures on the saffron band in `fieldInk` (dark olive), labelled WON in `fieldInkMuted`; Lions 35–39 set smaller in `fieldInkMuted`, labelled LOST, so the two wins carry and the loss is honest but quiet.
- **Quote**: Bodhidharma, "As mortals, we're ruled by conditions, not by ourselves," set small and attributed in `textMuted` as a footnote in the data strip, not as the hero.
- **Holiday**: none today.
- **Music**: Wet Leg, Tobin Sprout, My Morning Jacket in the footer data strip under "On rotation," as taste, not an event.
- **Weather**: Aldie, 46°, partly cloudy, in the `textFaint` metadata line beside the date.

## Self-Check
1. Hero quotability: Yes — it is Doug's own curated thesis line, quotable standing alone.
2. Because-of chain: Yes — thesis proven by the work → index leads (list) → specimen grid (irregular-twelve, broken) → confident wide grotesk (anybody-franklin) → olive drench echoing the terracotta gold standard.
3. Render feasibility: Yes — thesis at `4xl` centred masthead sits well under the chassis ceiling; project titles at `hero`/`5xl` fill the field without overflow at 1440.
4. Canvas floor feasible: Yes — a dense drenched index with a full-bleed masthead, signal band, and footer strip clears 82% easily.
5. Phone: Yes — at 360 the thesis sets at `2xl`, four to five short caps lines inside the first fold, no word cut.

## Rationale
The phrase is Doug's thesis, the one sentence his career sits on: close the gap between what gets designed and what gets built. A thesis is only worth anything if the work proves it, so the composition leads with the work index (`hero_object: list`) and sets the thesis as a centred italic masthead standing over it. That decision drives everything downstream: the index wants a specimen grid, so irregular-twelve with broken symmetry lets each project row span differently off one left rail, reading as a Klim-style specimen rather than a table.

The chassis follows from the voice the phrase needs. Anybody is a wide, squarish grotesk with true italics, confident and engineered, the register of a precise craft claim, and it has sat unused for two weeks while three condensed and serif faces carried most builds. Its italics let the thesis lead in italic, its width lets the project titles take the marquee step the list object earns, and Libre Franklin answers its grotesk construction for the index metadata so display and body share a skeleton. Caps, italic-led, light weight and centred are each the only or the freshest value left after the recent window, and together they make a specimen voice instead of one more mixed-case left-aligned page.

The palette amplifies the mood rather than the scoreboard. Deep olive drenched across the field is earthy and worked, the register of the sidebar's "worn into shape," and it deliberately leaves the cool Detroit green cluster behind by reading warm. One saffron accent carries the two Detroit wins on a flooded band and the one project highlight; the Lions loss is set honest and quiet in muted ink. The drench echoes the terracotta gold standard's committed single-hue gesture, in a fresh family, with the type reversed out of the field the way a specimen wants.
