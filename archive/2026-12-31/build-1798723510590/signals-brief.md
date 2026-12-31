# Signals Brief — 2026-12-31

## Hero Copy
Doug March

## Hero Rationale
The Pistons won 115–97, a gap of 18 points. Doug's first project is from 2008 and his newest is from 2026, a gap of 18 years. So the page is a two-bar chart of the final score, and the space between the two bar tops is his timeline, one point to a year. The recent nights were mostly objects with names printed on them. This one is a plain chart in acid lime, cobalt and ink, with a stepped first fold and no picture of anything.

## Composition
columns: two-asymmetric
axis: vertical
symmetry: broken
hero_zone: lower-third
density: measured
rhythm: syncopated
shell_posture: standard
field_ratio: balanced
collapse: stack
hero_object: statement

## Composition Rationale
Every position on the page comes from the score or from a year, so the uneven spacing between projects is real data. The name sits low in the bar so its baseline lands on the opponent's 97, which makes the 18 points above that line visible. The statement talks about closing a gap, so it goes in the widest empty stretch of the gap, between 2018 and 2008.

## Mobile
carrier: The two bars keep their side-by-side shape at 360, with the name running down the cobalt bar and the projects hanging at their years in the lime gap.
first_fold: "Doug March" set vertically on the cobalt bar under the mark, with 115, Work, About and the date in the strip above. Beside it are dougmar.ch, FishSticks, 15th Club, the figure 18 and TeeTurn, with Spaceman starting at the fold.
order: strip with 115, date and nav; cobalt bar with mark, name and role beside the gap with projects from 2026 to 2018; statement in the empty years; ink bar with Politweets, Twittertale and 97; axis break and bar labels; callout; footer
hero_step_360: 5xl
nav_360: Work and About stay top right in the strip as 44px targets at about 22px

## Chassis
bitter-mulish

## Visual Specification
1. Color
- Ground `bg` #C4EC35 is the strip above the bars, the whole gap and the footer.
- The Pistons bar is `accent` #1B37AE. Its text is `accentText` #F6FCDF.
- The opponent bar is `field` #0E1433. Its titles and the figure 97 are `fieldInk` #C4EC35, and its captions are `fieldInkMuted` #DCE3F5.
- Project titles, nav and the statement are `text` #0E1433. Captions and the date are `textMuted` #2B3554.
- The figures 115 and 18, the project rules and the dimension arrow are `accent` #1B37AE.
- The callout band is `bgAlt` #E3F69A with a 2px `borderStrong` #0E1433 top rule.
- Light and dark schemes are identical.

2. Typography
- Bitter for display, Mulish for body.
- The h1 is Bitter 800 at the `5xl` step: 160px at 1440 with line height 1.04 and tracking -0.035em, set as "Doug" over "March".
- Figures: 18 is about 128px, 115 and 97 are about 112px, all Bitter 800.
- Project titles are Bitter 700, about 43px at 1440 and 30px at 360.
- Nav is Bitter 800, 32px at 1440 and 22px at 360.
- The role is Bitter 700, 28px at 1440.
- The statement is Mulish 400, 20px on 30px at 1440, 22px on 34px on tablet, 16px on 25px at 360.
- Captions, scale labels and dates are Mulish 600 to 700, 13 to 15px.

3. Layout at 1440
- One chart, 1062px tall. A 120px lime strip sits on top. The 115 line is at y=120 and the 97 line is at y=732, so one point or one year is 34px.
- The Pistons bar runs from x=0 to 40vw (576px), from y=120 down. The opponent bar fills x=576 to 1440, from y=732 down.
- The bar edge at x=576 is the axis. Points 115 to 97 sit inside the cobalt edge, years 2026 to 2008 sit on the lime side, and a 16px tick crosses the edge at each year. The 2008 label is lime because it lies on the ink bar.
- The gap has three equal 248px columns starting at x=648. Each project hangs under a 2px cobalt rule at its year:
  - 2026: dougmar.ch, column 3
  - 2025: FishSticks, column 1, and 15th Club, column 2
  - 2020: TeeTurn, column 2
  - 2018: Spaceman, column 1
  - 2008: Politweets, column 1, and Twittertale, column 2, on top of the ink bar with no rule
- The rules start at x=648 and run to the end of the project's column, so each title connects back to its year.
- The statement sits in the empty years below Spaceman, at x=648, about 524px wide.
- A dimension arrow runs down x=1392 from the 115 line to the 97 line. The figure 18 hangs beside it with the caption "points ahead / years of projects".
- The h1 is on the cobalt bar at x=48, with the baseline of "March" exactly on the 97 line. The role is above it. The mark is at the top of the bar at x=48, y=156, 56px tall.
- 115 stands on top of the cobalt bar in the strip. The date sits above the gap. Work and About are top right.
- Below 97, both bars run on to a diagonal lime axis-break cut, then to stubs labelled Pistons and Opponent.
- The callout is full width directly under the chart, 180px tall. The footer is under it.

Tablet, 700 to 1279
- The bar is 216px wide with the name set vertically at 128px, and one point is 66px.
- The two 2025 projects sit side by side, and so do the two 2008 projects.

Phone, 360
- The bar is 112px wide with the mark, then the name set vertically at 72px, then the role, also vertical. One point is 60px.
- Only ticks show on the axis, with no numbers. Projects hang in a single column.
- In the 2025 and 2008 groups the second project is stacked 58px under the first.

4. Component character
- Radius 0 everywhere, no shadows, no cards.
- Rules are 2px. Hover on a title or nav link is a 3px underline.
- The axis break is one inline SVG path, and so is the arrow.

5. Signals
- Lead signal: Pistons 115–97, played Wed 30 Dec, won by 18. It sets the height of both bars, the length of the axis and the size of the gap.
- Second signal: Thu 31 Dec 2026, day 365 of 365, as the date label above the gap.

## Rationale
It is the last day of the year and the Pistons won 115–97 last night. The margin is 18. Doug's work list runs from 2008 to 2026, which is also 18. That match decided the page. I drew the score as two bars, and the space between their tops became the timeline, one point to a year. The 2008 projects sit on the opponent's bar at 97, and dougmar.ch hangs from the top line at 115.

The words fit the chart without being changed. The statement is about closing the gap between what gets designed and what gets built, and it sits in the gap, in the empty years between Spaceman and Politweets. Doug's name stands on the winning bar with its baseline on the 97 line. At 1440 the name, role, statement, links and all seven projects are visible in the first fold.

The colour is lime, cobalt and ink. None of the last fourteen nights used a lime ground, and it is loud enough for a win on a sunny 31.7°F morning. Bitter is a sturdy slab with good numerals, so the score and the project titles share one voice, and it keeps the capitals in FishSticks and the lower case in dougmar.ch.
