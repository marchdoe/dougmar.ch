# Signals Brief — 2026-12-10

## Hero Copy
Four holes in one. The scorecard is the first experiment.

## Hero Rationale
Golf is live today (Q-School in progress) and the signals keep handing me tournament scores, but I've shipped a tournament-score hero four times in three weeks, so I reached past the leaderboard to the one golf fact that is actually Doug's: his four aces. The line is lifted straight from his own candidate list and ties the brag to his whole portfolio thesis, that everything he builds started as an experiment, which makes the golf number double as a statement about the work. It beats the leaderboard because it is about him, not five strangers tied at two under. Owner's voice: Doug counts his holes in one as fact, and he reads his own life the way he reads his projects, as experiments that either shipped or didn't.

## Archetype
a frost specimen with one hollow numeral for a plate

## Composition
columns: three
axis: radial
symmetry: broken
hero_zone: center
density: measured
rhythm: accelerating
shell_posture: marginal
field_ratio: field-dominant
collapse: hero-only
hero_object: figure

## Composition Rationale
The hero is a number, so I moved `hero_object` off the mandate's `word` to `figure` (the mandate literally names "holes in one" as a figure case) and let the `4` be the largest object with the phrase as its caption. I moved `columns` from `two-equal` to `three` and `hero_zone` from `interleaved` to `center` because a single giant numeral needs a center spine with two orbiting flanks, which is exactly what `radial` + `broken` wants, the quote on one side and the leaderboard on the other read as distance from the one anchor. Everything else holds the mandate's start: measured, accelerating, marginal, field-dominant, hero-only.

## Mobile
carrier: the center figure survives as the whole screen, the hollow `4` stacked over its justified caption with the quote and leaderboard moving below.
first_fold: the hollow italic `4` at the hero step with the caption "Four holes in one. The scorecard is the first experiment." justified beneath it, nothing else.
order: hero (figure + caption), quote, golf leaderboard, signal band, work index, callout, footer
hero_step_360: hero
nav_360: the top-left horizontal lockup stays; the three nav links collapse to one lowercase row beneath the caption.

## Chassis
anybody-franklin

## Visual Specification
**1. Color Specification**
- **Primary hue**: 185° cyan-teal. Winter at 43°F reads cyan, not grey; a saturated frost-teal is cold and alive at once, and it anchors a golf figure without the warm-club clichés.
- **Neutral palette (iced slate, teal-tinted)**: 50 `#F4F8F7`, 100 `#E7EFEE`, 200 `#CFDDDB`, 300 `#AEC1BF`, 400 `#809996`, 500 `#5E7876`, 600 `#47605E`, 700 `#35504E`, 800 `#223A39`, 900 `#122524`
- **Accent (teal)**: light `#5FDACD`, default `#0B6D67`, dark `#0A3E3B`, glow `#14A79B`
- **Secondary accent**: none. One hue carries everything; signals use value, not a second color.
- **Background**: page bg `#F4F8F7`, card/surface `#FFFFFF`, second ground bgAlt `#E6FAF7`, deep teal field/rail `#0A3E3B`
- **Text colors**: primary `#122524`, secondary `#35504E`, faint `#47605E`

**2. Typography** (anybody-franklin: Anybody display + Libre Franklin body)
- **Hero figure rendering**: the numeral `4` is the marquee object, set in `display` (Anybody) at a fluid clamp topping out at the chassis ceiling (160px at 1440), italic, light weight, rendered as a hollow stroked outline in accent `#0B6D67`. It sits center as a single athletic plate, like a jersey number.
- **Hero phrase (h1 caption)**: "Four holes in one. The scorecard is the first experiment." set at `3xl`, display italic, mixed case, justified to the exact width of the `4` so the sentence reads as its size label. The `4` dramatizes the count; the caption carries the thesis.
- **Type treatment**: `hero/5xl` clamp for the figure; `3xl` for the caption h1; `lede`/`md` for the Q-School standfirst and section heads (the mid-register the owner demands); `base` Libre Franklin for body at 1.5 leading, 62-66ch; `sm`/`xs` for scores, metadata and attribution. Libre Franklin answers Anybody's wide squarish construction with the same open aperture, so display and body share a skeleton.

**3. Layout Specification**
- **Composition**: three / radial / broken / center / measured / accelerating / marginal / field-dominant / hero-only / figure. Three columns orbit a center spine that holds the `4`; the flanking columns (quote left, golf leaderboard right) read as distance from that one anchor, and the italic lean breaks the near-symmetry. The giant single glyph is the largest object; the phrase is its caption.
- **CSS structure**: hero `display: grid; grid-template-columns: 1fr minmax(360px, 0.9fr) 1fr; align-items: center;` center cell holds the figure + justified caption; flanks hold quote and leaderboard. Below-fold sections `display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr))`.
- **Major dimensions**: hero `min-height: 88vh`; right-margin nav rail is a corner cluster, not a full rail (see Header); `max-width: none`, side padding `clamp(32px, 6vw, 112px)`; section vertical rhythm on a 24px base (multiples: 48/72/120px).
- **Nav placement**: top-left corner cluster (brand lockup with a short lowercase link list beneath it), not a top bar.
- **Hero phrase grid zone**: center column, rows 2-3; the `4` occupies rows 1-3 of that column at up to 160px, the caption pinned directly beneath it at 3xl, both inside the first fold at 1440.
- **Home callout slot**: on `/`, place `<SiteCallout />` full width below the signal/work-index section and above the footer, between the work index and the centered colophon. I place it, I do not style or word it.

**4. Component Character**
- **Border radius**: cards/panels 6px, tags 2px, buttons 6px. Crisp, athletic, not rounded-soft.
- **Border treatment**: hairline `border` on cards; `borderStrong` for the footer rule and leaderboard head; the hero is borderless, carried by the figure.
- **Shadow**: none. Depth comes from value (surface white above icy bg), never shadow.
- **Density**: measured. Generous air around the figure; tight grouping inside the leaderboard rows.
- **Interactive states**: links underline on `_hover` and shift to accent glow `#14A79B`; leaderboard rows raise to surface white on hover.

**5. Signal Integration**
- **Where signals live**: a measured band below the hero, flanks inside the hero. Golf leaderboard in the hero's right flank; everything else in the band below.
- **Golf (Q-School)**: a five-row leaderboard, names in body, `-2` scores in accent teal tabular-nums, one borderStrong rule under the head "Five tied at two under." It rhymes with the hero's golf figure.
- **Red Wings 1-7**: stated plainly in the signal band, "Red Wings 1, Toronto 7." in textMuted, no accent. A loss stays quiet.
- **Market**: "SPY 724.75, up 0.05%" in sm tabular-nums, textFaint.
- **Weather**: "Aldie, Virginia. 43°F, partly cloudy. 9h 19m of daylight." as metadata under the hero.
- **Quote**: Colin R. Davis's line set as a small pull quote in the hero's LEFT flank, attributed in tracked caps — present, but subordinate to the figure, never the hero.
- **Music**: footer only, "In rotation: Radiohead, Tobin Sprout, Wet Leg." as standing taste, not an event.
- **Holiday**: none today.

## Self-Check
1. Hero quotability: Yes — "Four holes in one. The scorecard is the first experiment." stands alone as a brag and a thesis, screenshot-worthy.
2. Because-of chain: Yes — a golf figure demands the sporty wide grotesk, the center-radial spine, the frost-teal cold-clear flood, and a hollow numeral plate.
3. Render feasibility: Yes — a single `4` at 160px in Anybody fits the center column at 1440 with room for the justified caption.
4. Canvas floor feasible: Yes — the center figure, two flanks, and the signal band fill the canvas past 78%.
5. Phone: Yes — one glyph never wraps; at `hero` step (~72px) the `4` plus its caption sit inside the first 640px.

## Rationale
The phrase is "Four holes in one. The scorecard is the first experiment." It is a number first, so the page is a figure: one hollow italic `4` at poster scale, with the sentence justified beneath it as its own size label, the way a specimen plate labels its glyph. Making the numeral the largest object (not the usual marquee statement) is the move the owner has been asking for, the object on the page changes, not only the grid around it.

A figure that reads as golf and swagger wants a sporty, emphatic face with true italics, which is anybody-franklin, the catalog's one wide squarish grotesk with real italic cuts and a Franklin Gothic body that shares its open, square construction. It is fresh against the condensed-caps and slab chassis that carried the last week, and no recently-used chassis makes a dynamic athletic `4` as well. The composition follows: three columns orbiting a center spine (radial), the quote and the Q-School leaderboard sitting as distance from the one anchor, the italic lean breaking the symmetry.

The palette is a single frost-teal pushed to 185° to clear the recent pine and emerald, cold and clear like 43°F winter but saturated, not dreary. It runs light-ground, a near-white iced field with the deep teal `4` and a deep teal corner-rail for the brand, so the color is committed in the one object and the one plane that matter rather than flooded everywhere. The layout hangs everything off a single rail, spends the middle of the scale with a Q-School standfirst and a leaderboard head between the 160px figure and the body, and keeps the mark in the first fold at both widths, all the standing complaints the owner has logged.
