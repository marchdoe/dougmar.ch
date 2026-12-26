# Signals Brief — 2026-12-26

## Hero Copy
Doug March

## Hero Rationale
It is 28.6°F and clear the day after Christmas, with no games to report, so the page is a ski trail map. Doug's seven projects are runs cut through a dark forest, with the newest up by the summit and the two from 2008 near the base. Recent nights were objects, sheets and cards seen flat. This is a landscape you read downhill, on diagonals, under a raspberry sky no recent night used.

## Composition
columns: irregular-twelve
axis: diagonal
symmetry: broken
hero_zone: upper-left
density: dense
rhythm: syncopated
shell_posture: folded-into-hero
field_ratio: field-dominant
collapse: reorder
hero_object: statement

## Composition Rationale
The peak sits right of centre so the name and statement get the left sky, and the lift and weather get the right. Everything below the treeline runs on two diagonals, which leads the eye down from this year's work to 2008. On a phone there is no room for branches, so the same mountain becomes one switchback and the statement waits at the bottom.

## Mobile
carrier: One switchback trail zigzags down the whole forest, with a project name on each of its seven legs.
first_fold: "Doug March" on two lines, the role, 28.6°F with conditions, the Work and About cabins on the cable, the mark on the summit, and the first runs, dougmar.ch and FishSticks.
order: name and role, weather report, lift cabins and summit mark, seven-leg trail, statement on the snow, legend, callout, footer
hero_step_360: 5xl
nav_360: Two lift cabins, each at least 92 by 48px, hang from the cable at the left, below the temperature.

## Chassis
alfa-rubik

## Visual Specification
1. Color
- The sky and page ground are raspberry #9B0F57. The callout band is #6B0A3E. The forest and footer are plum #360A2A, with quieter trees in #521342.
- Snow, runs, cabins and light text are #FFF6FA. Shaded snow facets are #F3C3DB.
- The temperature, the cabins' bottom edge and the callout link underlines are ice #A9EEF7.
- The lift cable and cabin hangers are #FFB8DA. Secondary text on raspberry or plum is #FFD6E8.
- On snow, names are #360A2A and type and year are #8A0D4D.
- Trail symbols appear only on snow:
  - Experiment is a green circle, #1B7F3B.
  - AI is a blue square, #0A62B0.
  - SaaS is one plum diamond, #360A2A.
  - Founder is two plum diamonds, #360A2A.
- The page looks the same in the light and dark schemes.

2. Typography
- Alfa Slab One is the display face at weight 400. Rubik is the body face at 400 and 500.
- The h1 is on the 5xl step, 72px at 360 and 160px at 1440. It sets on two lines, "Doug" then "March", with line height 0.88 and tracking -0.015em.
- The temperature is 36px at 360 and 96px at 1440.
- Run names are 28px at 360, 40px from 600 and 52px at 1440. Spaceman is 76px at 1440.
- Cabin labels are 20px at 360 and 32px at 1440.
- The role is 16px at 360 and 24px from 600. The statement is 17px at 360 and 20px at 1440, with 1.5 to 1.55 line height and about 45 characters a line on the wide layout.
- The callout line is 18px at 360 and 24px at 1440. Run type and year are 14px at 360 and 18px from 600.

3. Layout
- From 1280 up:
  - The scene is 1440 wide by 1610 tall, centred. The sky, cable, forest and snow continue past both edges on larger screens.
  - The h1 sits upper-left at x 64, y 40. The role is at y 344 and the statement at y 393, 458px wide, all on the same left rail.
  - The peak is at x 860, y 176, with the mark on a pole above it at y 56 to 112.
  - The cable runs from the peak to the right edge. The two nav cabins hang from it at x 999 and x 1183.
  - The weather report is right-aligned at x 1376, with the temperature at y 302.
  - A central trunk run drops from the peak. dougmar.ch, 15th Club, TeeTurn and Twittertale branch right at 28 degrees. FishSticks, Spaceman and Politweets branch left at -28 degrees. Runs are 92px wide, and Spaceman's is 128px.
  - The outer ends of the branches join two long runs that go down to the base.
- Below 1280:
  - The scene is one column, 600px at most, centred, with a separate 360 by 1290 drawing. The forest continues to both screen edges.
  - The runs become one switchback trail with seven legs at 12 and -12 degrees.
  - The statement moves below the map, onto the snow.
- Below the map, in order:
  - A snow base with a four-item legend and counts: Experiment 3, AI 2, SaaS 1, Founder 1.
  - The full-width callout band, about 180px tall at 1440 and 280px at 360.
  - The plum footer.
- The map is two decorative inline SVGs marked aria-hidden, with one shown at each layout. The project links are one HTML list in the content file's order, placed over the map by percentage and rotated with CSS. Copy the SVG paths exactly.
- Between 600 and 1279 the h1 must stay at or under 112px, because the scene is 600px wide. Use a smaller display step there if 5xl grows past that.

4. Component character
- Edges are flat, with no shadows.
- Cabins have a 6px radius and a thick ice bottom edge: 5px at 360, 7px at 1440. On hover they fill with ice.
- Run names turn #8A0D4D on hover.
- One 3px plum rule sits above the legend.
- Trees are solid conifer shapes. Their tips overlap the lower edge of each run.

5. Signals
- The lead signal is the weather: 28.6°F and clear in Aldie. It sets the snow, the clear flat sky and the trail map itself, and it is the largest number on the page.
- The report also carries "Clear, Sat 26 Dec" and "Feels like 23.4°F". "Wind SW 4.7 mph" appears on the wide layout only.
- No other signals are used.

## Rationale
Christmas is over, none of Doug's teams has a score, and the weather is the news: 28.6°F, clear, feels like 23.4°F. On a Saturday, that is a ski day. A trail map already does what the home page needs. It names a set of things, gives each a type, and shows where each one sits.

The names suit it. Spaceman, FishSticks, 15th Club and Twittertale could already be on a resort sign. The usual trail symbols also match Doug's four project types one for one: three experiments on green circles, two AI projects on blue squares, FishSticks on a black diamond and Spaceman on a double. Height on the mountain follows the years, so the new work is near the summit and the two 2008 experiments are near the base. Spaceman gets the widest run and the biggest project name because it is the practice behind the rest.

The colour is a clear, cold sky pushed to raspberry, with a plum forest and snow that is almost white. Alfa Slab One has the weight of a 1970s resort logo, and Rubik's slightly softened corners sit comfortably beside it. The mark is planted on the summit, where a map would put its flag.
