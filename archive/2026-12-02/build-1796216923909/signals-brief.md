# Signals Brief — 2026-12-02

## Hero Copy
Nine hours of light. I use all of them.

## Hero Rationale
Today the sun is up from 07:18 to 16:43: nine hours and twenty-five minutes, 32.9°F, a last-quarter moon and not much else happening. The daylight count is the one honest fact of a December Wednesday, and it reads as Doug's working day, not weather small talk: the window is short, so it gets used. It beats the Red Wings loss (1–3, a down note) and a flat market tick because it says something about how the man works, not just what the scoreboard did. Owner's voice: Doug says what a thing does in short, concrete sentences, and "I use all of them" is him at the desk in winter, not a forecast.

## Archetype
a time readout glowing in the long dark, figure as poster

## Composition
columns: two-asymmetric
axis: diagonal
symmetry: right-weighted
hero_zone: edge-bound
density: measured
rhythm: interrupted
shell_posture: footer-only
field_ratio: type-dominant
collapse: hero-only
hero_object: figure

## Composition Rationale
I moved columns off the mandate's `three` to `two-asymmetric`: a single poster-scale figure fights newspaper measure, so it takes one dominant field plus a quiet rail for the smaller signals. The rest sits near the starting tuple because it genuinely fits a figure poster: edge-bound crops `9:25` against the right edge like light held at the horizon, right-weighted resolves the mass against the reading direction, and the interrupted rhythm gives the one caesura between the index and the foot — the short window of light inside the long even dark.

## Mobile
carrier: The dark field holds and the outlined figure 9:25 leads the first fold alone; the signal rail restacks as a short column below the caption, then the work index.
first_fold: The figure 9:25 glowing in iris outline and its caption h1 "nine hours of light. i use all of them."
order: hero (figure + caption), signal column, work index, site callout, footer colophon
hero_step_360: hero
nav_360: Footer colophon stacks; the sentence-nav wraps to two lines; the mark stays top-left of the hero at ~48px.

## Chassis
anton-inter-tight

## Visual Specification
### 1. Color Specification
- **Primary hue**: 265° indigo-violet. December twilight, the color of the sky in the long dark either side of a short day. Chosen past the forbidden band (132–255) and clear of the recent greens; justified above.
- **Neutral palette (night indigo, tinted toward 265°)**: 50 `#ECEAF4`, 100 `#D7D3E8`, 200 `#B6AFD2`, 300 `#928AB4`, 400 `#726A96`, 500 `#585078`, 600 `#433C5E`, 700 `#2E2846`, 800 `#1C1733`, 900 `#100C1E`
- **Accent color (winter iris)**: light `#BDB0FF` (glow), default `#8878FF`, dark `#5846C4`, glow `#BDB0FF`
- **Secondary accent**: none. One hue carries the page.
- **Background**: page bg `#100C1E`, card/surface `#2E2846`, footer band bgAlt `#1C1733`
- **Text colors**: primary `#ECEAF4`, secondary `#B6AFD2`, muted/faint `#928AB4`

### 2. Typography
- **Hero phrase rendering**: The figure `9:25` is the object. Set it in the `display` face (Anton) at the `hero` step as outlined glowing numerals — a luminous stroke, not a fill, the light drawn as outline against the dark. The hero phrase "Nine hours of light. I use all of them." is the h1 caption one step down at `3xl`, lowercase, set tight beneath the figure.
- **Type treatment**: figure at `hero`; caption/h1 at `3xl`; a standfirst/signal label register at `lg`; body (Inter Tight) at `base` held to 60–68ch and 1.5 leading; micro labels and metadata at `sm`, never below. Spend the middle: the `lg` register carries the signal rail heads so the page is not "giant figure, then default text."

### 3. Layout Specification
- **Composition**: two-asymmetric / diagonal / right-weighted / edge-bound / measured / interrupted / footer-only / type-dominant / collapse hero-only / hero_object figure. The figure needs one dominant field to glow in; the narrow second column holds the day's smaller signals so the big number keeps its air.
- **CSS grid**: `display: grid; grid-template-columns: minmax(0, 1.7fr) minmax(240px, 0.9fr); gap: 0;` for the hero + signal rail band; work index below is its own full-width `grid-template-columns: repeat(auto-fit, minmax(300px, 1fr))` ruled index.
- **Major dimensions**:
  - Hero band `min-height: 86vh`, the figure pinned to and cropped by the right edge (edge-bound).
  - Signal rail column `width: ~34%`, min 240px.
  - Max content width: `max-width: none`; side padding `clamp(24px, 6vw, 112px)`.
  - Section padding: `clamp(48px, 7vw, 120px)` vertical between bands; the one interrupted caesura is a `~160px` gap between the work index and the footer.
- **Nav placement**: deferred to the footer band only. The mark (mark-only-md, ~48px) sits top-left of the hero field.
- **Hero phrase grid zone**: figure occupies rows 1–2, right column, pinned to the right edge at `clamp(72px, 14vw, 160px)`; caption h1 sits rows 2–3, left column, lower-third of the hero band.
- **Home callout slot**: `<SiteCallout />` sits below the work index and above the footer colophon, in the interrupted caesura gap, full width. Placed, not designed.

### 4. Component Character
- **Border radius**: cards/tags `0`, the mark is the only circle. Sharp poster edges throughout.
- **Border treatment**: hairline `border` on signal rows; `borderStrong` only on the section break above the footer.
- **Shadow**: none. Depth comes from surface lightness (`surface` lighter than `bg`), never shadow.
- **Density**: measured, generous vertical air around the figure.
- **Interactive states**: links shift from `textMuted` to `accent` on `_hover`, no underline motion; the figure's outline brightens to `accentAlt` under the entrance wipe only.

### 5. Signal Integration
- **Where signals live**: the hero is the daylight figure; the narrow right rail carries temperature, the Red Wings line, market, and the moon as a quiet stacked column.
- **Sports scores**: Red Wings 1–3 loss set in Anton numerals at `lg`, in `textMuted` not accent, labelled "Red Wings, home" — an honest down note, not celebrated.
- **Quote**: none today; the hero is composed, not quoted.
- **Holiday**: none.
- **Music**: Tobin Sprout and Radiohead as a standing "on rotation" line in the footer colophon, taste not event, never beside a score.
- **Other signals**: temperature "33°F, feels like 30" at `lg` in the rail; SPY "+0.84%" in `accent` as the one up-tick; last-quarter moon "37% lit" muted; Hero World Challenge "tees off, no card yet" as a one-line rail note; a quiet, dignified single line in memoriam, "Haloti Ngata, 1984–2026," set apart in `textFaint` below the rail, not stacked against the market tick.

## Self-Check
1. Hero quotability: Yes — "Nine hours of light. I use all of them." stands alone as a line about how the short winter day gets worked.
2. Because-of chain: Yes — a figure (the daylight count) demanded a dark-void night field, which demanded a loud condensed numeral face (Anton) and a single luminous iris, pinned edge-bound and right-weighted.
3. Render feasibility: Yes — Anton renders `9:25` at up to 160px; four condensed glyphs clear a 1440 field with room for the caption.
4. Canvas floor feasible: Yes — a figure band at 86vh plus rail, work index and footer fills 70% honestly without padding.
5. Phone: Yes — collapse hero-only puts `9:25` at the `hero` step with its two-line caption inside the first 640px at 360; four glyphs never wrap.

## Rationale
The phrase is "Nine hours of light. I use all of them." On a quiet December Wednesday the one fact worth saying is the daylight count — 07:18 to 16:43, nine hours twenty-five minutes — and read through Doug's register it is about the working day, not the weather. That makes the figure the object: `9:25` leads at poster scale, the phrase is its caption and the page's h1 one step down.

A figure about a brief window of light inside a long dark demands a dark-void field, so the page is a deep near-black indigo — winter twilight at 265°, stepped past the mandate's forbidden band and clear of the recent greens. The single luminous iris is the light itself, and I render the numeral as a glowing outline rather than a fill so the light is literally drawn as a stroke in the dark. That calls for a loud condensed numeral face: Anton sets `9:25` as a clean transit-board figure at 160px, with Inter Tight answering it in the body. The caption runs lowercase, roman, right-aligned against the edge the figure is pinned to — a determined note set small against a big number, counter to the loud face.

Layout follows the figure: two-asymmetric gives the number one dominant field and parks the day's smaller signals (the Red Wings loss honestly muted, the market's one up-tick, the moon, the temperature) in a quiet rail. The mark holds the hero's top-left corner; nav folds into the footer as one running lowercase sentence beside the identity and the Tobin Sprout / Radiohead rotation. The hero wipes in like daylight sweeping across the field, then holds still.
