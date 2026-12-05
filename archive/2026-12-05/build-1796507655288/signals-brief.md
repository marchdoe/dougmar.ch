# Signals Brief — 2026-12-05

## Hero Copy
One shot covers the top three

## Hero Rationale
Hero World Challenge is live and tight: Scottie Scheffler at −15, Sam Burns and Xander Schauffele tied a stroke back at −14. The line states the drama as a fact about the board, not a slogan, and golf is Doug's territory. It beats the Twain dog quote, which is sharp but says nothing about design, engineering, golf, Detroit, music, or the work, so it would be a poster of somebody else. It beats another "design meets build" lift, which the last two weeks already wore out.
Owner's voice: Doug reads a leaderboard and says what it shows. A score is a score, a one-shot gap is a one-shot gap.

## Archetype
a scoreboard broadsheet, three bays and one flooded leader

## Composition
columns: three
axis: horizontal
symmetry: left-weighted
hero_zone: center
density: measured
rhythm: even
shell_posture: standard
field_ratio: balanced
collapse: split-to-sequence
hero_object: figure

## Composition Rationale
The phrase names the top three and a one-shot gap, so three equal bays carry the three players and even rhythm makes their near-equality the subject. Left-weighting the flooded leader bay renders "one clear" as color and position at once, not as a claim. I moved hero_object to figure and alignment to justified (the only alignment the mandate left open) because a two-line nameplate flush to both margins across a three-column board is a real broadsheet gesture, not a stretched one line.

## Mobile
carrier: The leader's fuchsia band on top, then the two level bands below it, carry "one clear" by stacking order where the side-by-side bays are gone.
first_fold: The nameplate "One shot covers the top three" and the flooded Scheffler −15 band.
order: corner lockup, kicker, nameplate, Scheffler −15 band, Burns −14, Schauffele −14, index, signals strip, callout, footer
hero_step_360: 2xl
nav_360: Corner lockup shrinks to mark plus Doug March; numbered nav wraps to one small row beneath the mark.

## Chassis
unbounded-figtree

## Visual Specification
### 1. Color Specification
- **Primary hue**: 322° (electric fuchsia-magenta). The color mandate's stated target (140–180°) sits inside its own forbidden zone (125–192°), so the genuinely open bands are 102–125° and 295–320°. I take the high end of the open magenta band and push to 322° because the recent window is a wall of greens, blues and terracottas (155, 162, 265, 225, 26, 350); 322° lands 150° off the last green and reads as the heat of a close finish rather than the expected fairway green.
- **Neutral palette (warm bone, magenta-tinted)**: 50 `#FBF7FA`, 100 `#F4ECF1`, 200 `#E7D9E2`, 300 `#D2BECB`, 400 `#AC95A3`, 500 `#7A6771`, 600 `#574650`, 700 `#3D2E37`, 800 `#281C24`, 900 `#180F15`
- **Accent (fuchsia)**: light/glow `#EC6FA8`, default `#C11C72`, dark `#880E4F`, flood field `#A81862`
- **Secondary accent**: none. One hue carries the page.
- **Background**: page bg `#FBF7FA`, card/surface `#FFFFFF`, second ground (bgAlt) `#F4ECF1`; dark scheme page `#180F15`
- **Text colors**: primary `#180F15`, secondary (muted) `#574650`, faint `#7A6771`; on the fuchsia flood, ink `#FFFFFF` and muted `#FDEBF4`

### 2. Typography (unbounded-figtree)
- **Hero figure rendering**: the three scores are the hero object. `−15` in the leader's flooded column renders in `display` (Unbounded) at the `hero` step, a fluid clamp topping out near 160px at 1440; the two `−14` figures sit one step down in accent fuchsia on the bone ground. Unbounded's blocky, wide geometry reads like a modern jersey numeral, which is exactly the scoreboard voice and is nowhere in the recent chassis list.
- **Hero phrase rendering**: "One shot covers the top three" sets as a two-line nameplate in `display` at the `3xl` step, caps, flush to both margins (justify-all) across the full three-column width, a broadsheet nameplate over the board. It steps below the figures so the number is the marquee.
- **Type treatment / ramp steps**: nameplate `3xl` caps; figures `hero`; player names `xl` caps; position numbers and "THRU" labels `lede`; index rows (Young, Fitzpatrick) and signals strip `base` in Figtree; metadata and attribution `sm`; micro labels `xs`. Body/index runs Figtree at `base`, 60–68ch, leading 1.5. This deliberately spends the middle of the scale: nameplate, names, index, metadata all sit between the 160px figure and the 14px label.

### 3. Layout Specification
- **Composition**: three / horizontal / left-weighted / center / measured / even / standard / balanced / split-to-sequence / figure. Three equal bays read as the top three; the leader's bay is flooded fuchsia and left-weighted so "one clear" is literal in color and position; the even rhythm is the point, three men nearly level.
- **CSS grid/flex structure**: `display: grid; grid-template-columns: 1fr 1fr 1fr; column-gap: 0;` nameplate row spans all three (`grid-column: 1 / -1`). Below the board, a hairline-ruled index row and a signals strip span full width.
- **Major dimensions**:
  - Board (hero) zone: `min-height: 68vh`
  - Max content width: `max-width: none`; `padding: 72px 5vw` at 1440
  - Leader column carries a full-height fuchsia field flood; the other two bays sit on bg
  - Section padding: 72px vertical between board, index, signals strip; 24px internal gutters
- **Nav placement**: top-left corner cluster (header `corner`), ~140px tall, not a bar.
- **Hero phrase grid zone**: nameplate occupies row 1, columns 1–3 (full width), ~150px tall at 1440; the figures occupy row 2 beneath it, the −15 in column 1 at ~160px.
- **Home callout slot**: `<SiteCallout />` sits full width below the signals strip and above the footer colophon, between the day's signals strip and the footer. Placed, not styled.

### 4. Component Character
- **Border radius**: cards/columns `0`, buttons/links `2px`, tags `0`. Sharp, broadsheet.
- **Border treatment**: hairline `border` between bays and index rows; `borderStrong` above the footer and under the nameplate. No rounded anything.
- **Shadow**: none. Depth comes from the fuchsia flood against bone, not shadow.
- **Density**: measured. Three large bays, one ruled index, one signals strip.
- **Interactive states**: nav and links shift to accent fuchsia on hover with a 2px underline; the leader flood does not move.

### 5. Signal Integration
- **Golf (hero)**: the whole board. Scheffler `−15` in the flooded leader bay, Burns and Schauffele `−14` in accent fuchsia on bone, "HERO WORLD CHALLENGE · ALBANY · IN PROGRESS" as the kicker above the nameplate. Young and Fitzpatrick (`−13`) run as a two-row hairline-ruled index beneath the board.
- **Sports scores styling**: scores in Unbounded at display scale; position numbers in `lede`; names in `xl` caps.
- **Red Wings**: one line in the signals strip, "RED WINGS FALL 3–6", `base`, en dash in the score only.
- **Market**: ticker line in the signals strip, "SPY 728.08, down 1.5%", `sm` in textMuted.
- **Quote**: the Mark Twain line is not the hero; it sits as a quiet attributed footnote in the colophon, `sm`, with "Mark Twain" in textFaint. Visible attribution.
- **Weather / daylight / date**: a metadata line in the corner cluster, "ALDIE, VA · OVERCAST 64° �� 9.4H DAYLIGHT · DEC 5".
- **Music**: "ON ROTATION: WET LEG, MY MORNING JACKET, RADIOHEAD" as a standing line in the footer colophon, presented as taste, not an event.
- **Lunar**: folded into the metadata line as "WANING CRESCENT" if space; otherwise omitted as minor.

## Self-Check
1. Hero quotability: Yes — "One shot covers the top three" stands alone as a golf line, screenshot-worthy, not a body opener.
2. Because-of chain: Yes — tight three-way race drove three bays and a flooded leader (figure), which drove the blocky Unbounded numerals, which drove the single committed fuchsia on bone.
3. Render feasibility: Yes — Unbounded tops near 160px; the figures and a two-line justified nameplate fit 1440×900 under a 140px corner header.
4. Canvas floor feasible: Yes — three full-height figure bays plus nameplate, index and signals strip fill ~76% of the viewport.
5. Phone: Yes — split-to-sequence puts the nameplate at 2xl and the −15 leader band inside the first 640px with no word cut.

## Rationale
The phrase is a fact off a live leaderboard: Scheffler at −15, two men one back at −14, "One shot covers the top three." It is Doug reading a board, concrete and numbered, not a design slogan the last two weeks already wore out. Because the idea is three near-level competitors separated by a stroke, the composition is three equal bays on a horizontal axis, with the leader's bay left-weighted and flooded so "one clear" is visible in color and position before you read a word. The object is the figure, not a statement line, because the score is the news; the phrase drops to a nameplate over the top.

Those blocky scores need a face built like a jersey numeral, so the chassis is Unbounded with Figtree, a wide geometric display that reads as a modern scoreboard and has not shipped recently. The nameplate sets justified across the full board width, the one alignment the type mandate left open and the right one for a two-line broadsheet nameplate flush to both margins. The entrance is none and the ground is static because a scoreboard poster should arrive fully formed; sections below the fold rise in to keep the page from feeling frozen.

The palette is one committed fuchsia on a warm bone field. Green was the expected golf color and the forbidden-overused one, so 322° lands 150° off the recent greens and reads as the heat of a close finish. Light-ground avoids all three explicitly-flagged formulas (drench, dark-void, duotone), keeps the fuchsia from going garish at full drench, and lets the single flooded leader column do the work of "one clear" against a quiet field. The corner header carries a stacked-md lockup, the one lockup not in the recent avoid list, with a numbered nav that rhymes with a board full of numbers.
