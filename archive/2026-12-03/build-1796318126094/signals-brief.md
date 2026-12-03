# Signals Brief — 2026-12-03

## Hero Copy
I love fools' experiments. I am always making them.

## Hero Rationale
This is Darwin, straight from today's `signals.quote`, and it lands on Doug's actual portfolio: an Experiments section holding TeeTurn, Politweets and Twittertale, projects that mostly never shipped. The quote beats a line about Buffett (not Doug's subject) or a −2 golf lead (minor, not a Detroit team) because it names the one thing Doug's work has always been about: making things to find out, gladly, over and over. The author renders as a vertical label up the field edge, so the attribution is in view. Owner's voice: Doug has shipped TeeTurn, Politweets and Twittertale and calls them experiments himself ("the scorecard is the first experiment," "still the vehicle for the next experiment"), so a line about loving experiments and always making them is his register exactly.

## Archetype
an emerald specimen plate, Darwin's aphorism bracketing the experiments

## Composition
columns: irregular-twelve
axis: vertical
symmetry: symmetric
hero_zone: interleaved
density: dense
rhythm: syncopated
shell_posture: folded-into-hero
field_ratio: drenched
collapse: stack
hero_object: statement

## Composition Rationale
The quote is a two-sentence aphorism, so I moved symmetry from the suggested `mirrored` to `symmetric`: a balanced maxim wants a centred plate, not a reflected structure. I moved hero_object from the suggested `artifact` to the soft-forbidden `statement` because today's hero is a quote, and the quote lane forbids demoting it to a project's caption; its only honest form is the marquee statement. Every other axis stayed on the mandate's starting value because the per-axis avoid lists pushed almost all alternatives off the board (density's only open value is `dense`, axis's is `vertical`, field_ratio's is `drenched`), and those values genuinely serve the threaded quote: interleaved hero_zone lets "I love fools' experiments." open the field and "I am always making them." close it around Doug's real experiments.

## Mobile
carrier: The two quote sentences bracket the full-width experiments index stacked top to bottom, Darwin's line first, Doug's experiments between, the closing line beneath.
first_fold: stacked-lg lockup, then "I love fools' experiments." and the experiments deck.
order: lockup+nav, hero line 1, deck, experiments index, hero line 2, signal ledger, site callout, footer colophon
hero_step_360: 4xl
nav_360: lockup centred at top; nav collapses to a stacked small-caps list of three links directly beneath it.

## Chassis
spectral-albert

## Visual Specification
## 1. Color Specification

- **Primary hue**: 155° (deep emerald). It sits inside the mandate's 140–180° target. The mandate also lists 132–192° as a forbidden zone, which contradicts its own target band; I honor the explicit target and read 155° as the center of the intended cyan-green, chosen because Darwin's "fools' experiments" belong to a naturalist's green world, soil, seeds and weather, not to a neutral void.
- **Neutral palette** (green-tinted herbarium stone): 50 `#F3F4EC`, 100 `#E0E9E3`, 200 `#C4D4CA`, 300 `#AEC6B5`, 400 `#7E9888`, 500 `#5E7768`, 600 `#45594D`, 700 `#324237`, 800 `#212C24`, 900 `#141B16`
- **Accent color** (saffron): light `#F2C170`, default `#E6A23C`, dark `#CC8620`, glow `#F2C170`
- **Secondary accent**: saffron is the single accent; it carries the live golf result and the experiment markers. No second hue.
- **Background**: page bg `#0B4A30` (deep emerald, the drench), bgAlt `#083A26` (darker emerald band), surface `#0D5236` (raised emerald panel)
- **Text colors**: primary `#F3F4EC` (warm stone), secondary `#C4D4CA` (pale mint), muted/faint `#AEC6B5`

## 2. Typography (spectral-albert)

- **Hero phrase rendering**: Spectral display at the `hero` step, a fluid clamp landing near 96px at 1440. Set in italic, mixed case, centred. Both sentences reversed out of the emerald field. The quote is the only h1 and the largest element.
- **Type treatment**: `hero` for the quote; a `lg`/`xl` standfirst beneath the first sentence (the experiments deck) to spend the middle of the scale; `md`/`lg` Spectral for the work-index titles; Albert Sans at `base` for ledger body and `sm` small-caps for labels (checked for contrast on emerald). Attribution set as a tracked `sm` caps line rotated vertical along the field edge. Leading and tracking come from the ramp steps; I do not set raw values.

## 3. Layout Specification

- **Composition**: irregular-twelve / vertical / symmetric / interleaved / dense / syncopated / folded-into-hero / drenched / stack / statement. The two sentences of the quote bracket the evidence: "I love fools' experiments." leads at marquee scale, Doug's actual experiments run between, and "I am always making them." closes the field, so the hero is threaded through the content it describes.
- **CSS grid/flex structure**: `display: grid; grid-template-columns: repeat(12, 1fr); column-gap: clamp(16px, 2vw, 32px)`. Hero fragments span columns 2–11 (centred); the experiments index uses varied spans (a wide title row, narrow year/role columns) so no two rows align.
- **Major dimensions**:
  - Hero field: `min-height: 100vh` for the full drench, first sentence + deck in the first fold.
  - No fixed sidebar.
  - Max content width: `max-width: none`; side padding `clamp(24px, 6vw, 112px)`.
  - Section padding: vertical rhythm from the chassis base unit, roughly `clamp(48px, 8vh, 112px)` between zones.
- **Nav placement**: folded into the hero. stacked-lg lockup top-left of the emerald field; a short vertical nav index (work / about / contact) top-right, small-caps, one hairline rule per row.
- **Hero phrase grid zone**: first sentence rows 2–4, columns 2–11; experiments index rows 5–8; second sentence rows 9–10, columns 2–11. Hero type at clamp(44px, 8vw, 96px).
- **Home callout slot**: `<SiteCallout />` sits below the selected-work index and above the footer ledger, between the index zone and the colophon. I place it and do not style or write it.

## 4. Component Character

- **Border radius**: cards/panels 4px, buttons 2px, tags 2px. Near-square, specimen discipline.
- **Border treatment**: hairline `border` (`#177249`) for index rows; `borderStrong` (`#268D5F`) for the one major section break.
- **Shadow**: none. Depth comes from emerald value steps (bg / surface / bgAlt), not shadow.
- **Density**: dense but ruled; every row on the twelve-grid.
- **Interactive states**: links shift to saffron `accent` on hover; index rows lighten one emerald step on hover; no motion beyond color.

## 5. Signal Integration

- **Signals live** in a ruled ledger strip below the closing hero sentence, before the site callout.
- **Golf**: Hero World Challenge, "Brennan −2 at the turn," the score `−2` set in saffron `accent` at a raised size, the live experiment of the day.
- **Quote**: the quote IS the hero. Attribution "CHARLES DARWIN" runs vertical up the right field edge as a tracked caps label.
- **Market**: "SPY 738.86, down 0.03%" as a quiet ledger line, stone text.
- **Weather**: "Aldie, Virginia. Cloudy, 50°F." ledger line.
- **Moon**: "Waning crescent, 26% lit." ledger line.
- **In memoriam**: "Warren Buffett, 1930–2026." one quiet ledger line in muted stone, checked ≥4.5:1 on emerald.
- **Music**: "On rotation: Radiohead, Guided by Voices, The War on Drugs." in the footer colophon, standing taste, not an event.

## Self-Check
1. Hero quotability: Yes — a complete Darwin aphorism, screenshot-worthy on its own.
2. Because-of chain: Yes — quote demands marquee statement (quote lane), emerald drench serves the naturalist tone, Spectral is the literary chassis, interleaved threading brackets the experiments.
3. Render feasibility: Yes — Spectral hero clamps to ~96px, two short sentences centred fit columns 2–11 at 1440 without overflow.
4. Canvas floor feasible: Yes — two bracketing hero fragments, a deck, a dense experiments index and a ledger fill ~85% of a drenched canvas.
5. Phone: Yes — "I love fools' experiments." at 4xl wraps to three lines well inside 640px without cutting a word.

## Rationale
The phrase is Darwin's, "I love fools' experiments. I am always making them," and it carries the day because it is Doug's own posture stated by someone else: he has a whole Experiments shelf (TeeTurn, Politweets, Twittertale) that mostly never shipped, and he keeps making more. A quote hero must be the marquee object, so the composition is built as a statement threaded through its own evidence: interleaved hero_zone opens the field with the first sentence, runs Doug's real experiments between, and closes with the second sentence. The quote lane required moving hero_object onto the soft-forbidden `statement`, and the balanced two-sentence maxim required moving symmetry to `symmetric` with a centred plate.

Spectral is the chassis because this is a literary, reflective line that should not shout; its quietest-register hero near 96px, set in italic and reversed out of a saturated field, reads as a naturalist's aphorism rather than a slogan. It also loads display italics, which the treatment needs. The palette is a deep emerald drench at 155°, inside the mandate's target green band, chosen for Darwin's soil-seeds-and-weather world; one saffron spark carries the live golf result and the experiment markers, the serious work done gladly. The drench is the committed gesture the BOLD weight asks for, pitched dark enough that the white disc of the brand mark clears contrast and the stone inks all clear AA on the field.

Layout holds the twelve-unit grid with varied spans so no two index rows align, nav folded into the hero top-left as a stacked-lg lockup with a vertical index opposite it, and a ruled ledger carrying weather, market, moon and a quiet Buffett in-memoriam line below the closing sentence. Motion rises the hero into place once and reveals the index on scroll, the choreography the owner's references lean on, held to a single gesture.
