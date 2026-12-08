# Signals Brief — 2026-12-08

## Hero Copy
Normality is a paved road: It's comfortable to walk, but no flowers grow on it.

## Hero Rationale
From signals.quote, Vincent van Gogh. Today's event signals are real but spent in the recent window (another Scheffler margin, another Lions win both landed as heroes inside the last three weeks), so a fact restated would read as the fourth golf scoreboard in a fortnight. The van Gogh line beats a Doug-day line because it says exactly what Doug has done for ten years: left the paved road to build the products nobody asked him for, golf-plus-AI and a spelling app that reads the teacher's list. The attribution renders in cobalt directly beneath the line, so the author is in view.
Owner's voice: Doug builds the things he wants to exist and runs them as experiments, so a line about where nothing grows if you only walk the safe road is one he'd pin to the wall.

## Archetype
a drenched specimen poster, the quote as the field's one bloom

## Composition
columns: irregular-twelve
axis: vertical
symmetry: mirrored
hero_zone: full-bleed
density: dense
rhythm: syncopated
shell_posture: folded-into-hero
field_ratio: drenched
collapse: stack
hero_object: statement

## Composition Rationale
The line is about a central thing that grows where everything around it is flat and even, so I put the quote on the dead-centre axis and mirrored the signal stamps left and right to make the field symmetrical around that one bloom — mirrored moved off the starting tuple's suggestion only in that the stamps are true reflections, not a balanced-but-free arrangement. hero_zone moved from the suggested interleaved to full-bleed because the quote should flood, not thread, and because 12-03 already threaded a drenched quote; full-bleed plus a chrome-gold drench and a slab chassis separates this build's silhouette from that night even though the rest of the tuple sits near the date-derived start. Density stays dense honestly: the margin columns are packed with golf, Lions, weather, moon and market stamps as design material, not whitespace.

## Mobile
carrier: The gold flood and the full quote carry it at 360; the mirrored stamps collapse to a single stacked run below the line.
first_fold: the stacked-lg mark, the numbered nav, and the hero phrase itself at 2xl — "Normality is a paved road: It's comfortable to walk, but no flowers grow on it." — with the cobalt attribution beneath it.
order: mark + nav, quote, attribution, golf stamp, lions stamp, weather + moon stamps, callout, footer colophon
hero_step_360: 2xl
nav_360: Mark stays centred at top in its own band; the numbered nav becomes one centred small-caps row beneath it, then the quote.

## Chassis
bitter-mulish

## Visual Specification
**1. Color Specification**

- **Primary hue**: 56° (chrome yellow / lemon-gold). This is van Gogh's chrome-yellow sunflower, the color he laid down in sheets. It sits just inside the mandate's 40–80 target and just outside the 0–56 forbidden edge; chosen over the warmer amber (which 11-24's low-sun gold already wore) precisely because the chrome-yellow cast reads as the painted sunflower, not another sunset.
- **Neutral palette (sand, warm olive)**: 50 `#FAF8F0`, 100 `#F0EDE0`, 200 `#DED9C4`, 300 `#C3BCA0`, 400 `#9E987C`, 500 `#77725A`, 600 `#585440`, 700 `#3E3B2C`, 800 `#28261C`, 900 `#16150F`
- **Gold (primary)**: 50 `#FAF8DC`, 100 `#F4EFAC`, 200 `#EADF68`, 300 `#DCCF34`, 400 `#C9BD24`, 500 `#AFA41C`, 600 `#8C8316`, 700 `#686210`, 800 `#46420B`, 900 `#292705`
- **Accent color (cobalt bloom)**: light/glow `#3B6FB4`, default `#1B4C8C`, dark `#163E72`, glow `#3B6FB4`
- **Secondary accent**: none beyond the cobalt; the gold field is the dominant color, cobalt is the single turned-on mark (attribution, hover, one bloom dot).
- **Background**: page bg `#DCCF34` (the drench), card/surface `#EADF68`, band/bgAlt `#C9BD24`
- **Text colors**: primary `#292705`, secondary `#4A4208`, muted/faint `#5E560E`

**2. Typography**

- **Hero phrase rendering**: `display` (Bitter), ramp step `hero` sized by `hero_scale` clamp, set lowercase, roman, centred, weight regular. The 13-word quote wraps to roughly five ragged-centred lines and fills the flood. Attribution sits one `lede` step below in cobalt small-caps: "vincent van gogh".
- **Type treatment**: hero at `hero`; attribution and any standfirst at `lede` (the mid-register the page is required to spend, cobalt on gold); signal-stamp values at `sm` with their labels at `xs`; metadata at `2xs`. Body (Mulish) runs at `base`, 60–68ch, leading held at the ramp's body step. Numbers in stamps use `tabular-nums`.

**3. Layout Specification**

- **Composition**: irregular-twelve / vertical / mirrored / full-bleed / dense / syncopated / folded-into-hero / drenched / stack / statement. The quote lives on the central vertical axis; signal stamps are arranged in mirror image down the far-left and far-right columns, so the page reads as one central bloom flanked by symmetrical field — the literal shape of the line.
- **CSS grid/flex structure**: `display: grid; grid-template-columns: repeat(12, 1fr); column-gap: 1.5vw`. Mark + nav band `grid-column: 1 / -1` centred at top. Quote `grid-column: 3 / 11`. Left stamps `grid-column: 1 / 3`, right stamps `grid-column: 11 / 13`, mirrored alignment (left stamps flush-left, right stamps flush-right).
- **Major dimensions**:
  - Hero/field min-height: `92vh`
  - No fixed sidebar; stamp columns are ~16% each
  - Max content width: `none`; side padding `clamp(24px, 5vw, 96px)`
  - Section padding: vertical rhythm on the chassis base unit, `clamp(48px, 7vh, 112px)` between major bands
- **Nav placement**: folded into the hero, centred. Stacked-lg mark in its own band at the very top centre, a numbered nav row (01 work 02 about 03 contact) directly beneath it in small-caps `sm`, then clear space, then the quote. No top bar, no mark touching any dateline.
- **Hero phrase grid zone**: rows 2–4, columns 3–10, centred; intended ~94px at 1440, filling roughly 55% of the field height.
- **Home callout slot**: on `/`, `<SiteCallout />` sits full-width directly below the hero field and above the footer colophon, between the hero section and the footer. No copy or styling authored here.

**4. Component Character**

- **Border radius**: cards/stamps `sm` (2px), buttons `sm` (2px), tags `none`. Square, per the owner's standing dislike of rounded.
- **Border treatment**: hairline `border` (`#B4A81C`) for stamp rules; `borderStrong` (`#6E640F`) for the one rule above the footer and the division between hero and callout.
- **Shadow**: none. Flat drench; depth comes from value steps in the gold, not shadow.
- **Density**: dense. Stamp columns are information-forward, packed close against the quote.
- **Interactive states**: links and nav shift to cobalt `#1B4C8C` with a 1px cobalt underline on `_hover`; stamps raise their label ink from faint to muted on hover.

**5. Signal Integration**

- **Where signals live**: mirrored stamp columns flanking the quote. Left column: golf, weather, daylight. Right column: Lions, moon, market. Music in the footer.
- **Sports/scores**: golf as a stamp — "HERO WORLD CHALLENGE / FINAL" label in `xs` faint, then "SCHEFFLER −22" and "YOUNG −20" in `sm` text with tabular figures (en dash in the scores). Lions as a stamp — "LIONS WIN 20–12" in `sm`, label "NFL · 6 DEC" in `2xs`.
- **Quote display**: the quote IS the hero phrase, set at `hero`; attribution "vincent van gogh" in cobalt small-caps `lede` beneath it.
- **Holiday**: none today.
- **Music (rotation)**: footer colophon line, "on rotation: my morning jacket, tobin sprout" in `xs` muted — taste, not an event, kept away from the scores.
- **Other signals**: weather stamp "ALDIE, VA · SUNNY · 44°F"; daylight "9H 20M OF LIGHT"; moon "NEW MOON · 0%"; market "SPY 721.14 ▾0.95%" in `2xs` faint. Each a concrete stamp, none styled as a headline.

## Self-Check
1. Hero quotability: Yes — a complete, attributed van Gogh aphorism that stands alone on a wall.
2. Because-of chain: Yes — flowers-and-paved-road → sunflower chrome-gold drench → warm slab Bitter → mirrored central-bloom poster with one cobalt flower.
3. Render feasibility: Yes — 94px Bitter wraps the line to ~5 centred lines inside a 92vh field at 1440 with no overflow.
4. Canvas floor feasible: Yes — gold covers 85%+ as drench and the mirrored stamp columns fill the margins; 82% is honest.
5. Phone: Yes — at 2xl the quote stacks under the mark and nav inside the first 640px without cutting a word.

## Rationale
The phrase is a van Gogh aphorism about the paved road where nothing grows, chosen because today's own signals are real but freshly spent — another Scheffler margin and another Lions win both shipped as heroes inside three weeks — and because the line is the truest statement of Doug's ten years off the paved road, building golf-AI and a kid's spelling app nobody commissioned. It is a statement, so hero_object is statement and the quote is the single largest thing on the page.

Because the line is about one thing growing at the centre of an otherwise flat field, the composition is mirrored around a central vertical axis: the quote floods the middle in full-bleed, and the day's signals sit as mirror-image stamp columns down both edges, so the structure itself draws a bloom flanked by even ground. Drenched field_ratio and the drench ground strategy flood that field in chrome yellow — van Gogh's sunflower pigment — which is the mandate's warm-sunny target met at its lemon edge rather than the amber 11-24 already wore. The one accent the design turns on is a single cobalt bloom: the attribution, the hover, one dot. Cobalt is van Gogh's own complement to chrome yellow, and here it is the flower that grows.

The chassis is bitter-mulish because the line wants warmth and weight without the editorial-serif reflex: Bitter is a sturdy screen slab with real heavy cuts and a humanist Mulish body that shares its skeleton, so the quote reads warm and physical, not fashion-didone and not the Spectral-on-a-field cliché. It is set lowercase, roman, centred — an intimate register for an aphorism, and three moves off the recent treatment pattern. Entrance rises the hero in like a bloom, sections reveal on scroll, and the mark folds into the hero top-centre in mono ink, which is the only mark that clears contrast on a field this bright.
