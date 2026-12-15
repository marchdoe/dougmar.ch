# Signals Brief — 2026-12-15

## Hero Copy
Doug March

## Hero Rationale
The Pistons lost 106–108 last night, so the page is the place it happened: a half court drawn to scale, one foot of floor to 2% of the window. The name is painted in the lane, the main projects are shots inside the three-point arc, and the experiments are shots from deep. The recent nights were flat sheets and grids (a trading card, a word search, a drawing sheet). This one is a floor plan on maple tan, where a project's position tells you what kind of work it is.

## Composition
columns: three
axis: vertical
symmetry: symmetric
hero_zone: edge-bound
density: measured
rhythm: syncopated
shell_posture: folded-into-hero
field_ratio: balanced
collapse: stack
hero_object: statement

## Composition Rationale
A half court is symmetric about the basket, so the name takes the lane and everything else takes a place a player could shoot from. The three-point line does the sorting: founder, SaaS and AI work inside it, experiments outside it. Below 1200px the plan stacks into a walk from the baseline to half court, and the arc still divides the two groups.

## Mobile
carrier: The royal key fills the middle of the first fold with the name painted in it, and the floor changes colour at the three-point line between the projects and the experiments.
first_fold: The h1 "Doug March" in the key under the rim, the role line, the mark in the free throw circle, Work and About up the sides, the 106 and 108 score, and the first lines of the statement.
order: key with name and role, free throw circle with mark, score, statement, inside the arc projects, three-point line, from deep experiments, center circle with weather, callout, footer
hero_step_360: 5xl
nav_360: Work and About set vertically at 26px on either side of the key, each a 52px wide by 144px tall tap target

## Chassis
zilla-worksans

## Visual Specification
1. Color. The page has one scheme and does not flip.
- The floor outside the arc is `bg` #EBC48C. The floor inside the arc is `surface` #D69A4E.
- The key, the free throw circle, the center circle and the footer are `field` #1C379A. Text on them is `fieldInk` #FBF1DF or `fieldInkMuted` #D5DCF5. The restricted-area arc is `fieldBorder` #7E93DC.
- Court lines are `border` #FBF1DF.
- Ink is `text` #22150A, and captions are `textMuted` #3D260D. `textFaint` #4F3312 is defined but unused on the home page.
- `accent` #A5122A fills the rings on the three deep shots and colours the callout links. `accentAlt` #860D21 sets the Pistons' 106 and the nav hover.
- The callout band is `bgAlt` #F6E0BC.

2. Typography. Zilla Slab 700 is the display face and Work Sans is the body face.
- The h1 is the 5xl step, 64px at 360 and 120px at 1440, uppercase, leading 0.84, tracking -0.015em, on two lines.
- The score figures are 52px at 360 and the 5xl step (120px) from 700px up.
- Project titles inside the arc are 34px at 360 and 44px at 1440. Deep titles are the 3xl step, 40px to 60px, except 34px on the tablet layout.
- Nav labels are 26px at 360, 40px at 700 and 44px at 1440.
- The statement is Work Sans 500 at 18px, rising to 20px with 1.5 leading. The role is Work Sans 600 at 15px, rising to 20px.
- Captions and section labels are 14 to 16px. Nothing is under 14px.

3. Layout. Everything is measured in court feet through one variable, `--ft`: 4.4445vw at 360, 3.1vw from 700px, 2vw from 1200px.
- At 1440 the court is 50 by 47 feet (1440 by 1354px), with the baseline at the top of the page.
- The key is 16 by 19 feet, centred at the top. It holds the backboard, an empty rim, the restricted arc, the h1 and the role line.
- The free throw circle hangs from the key as a 12 by 6 foot half circle in royal, with the mark alone in it at 56px. The mark is outside the key element, below the role line, with no text of any kind beside or under it in that circle.
- The three-point line is an inline SVG path on a 50 by 47 viewBox: straight for 14.2 feet, then a 23.75-foot arc.
- The statement sits left of the key at x 4.3ft, y 3.1ft. The four main projects sit right of the key from x 34.6ft, stepped in and out like shot positions.
- 106 is outside the arc at left and 108 at right, at y 24.2ft. "Final, Mon 14 Dec" is centred between them, under the free throw circle and inside the arc.
- "From deep" and the three experiments sit below the arc. The center circle at the bottom edge holds the weather.
- The nav is lettered up the two corner strips: Work on the left reading upward, About on the right reading downward.
- The callout comes directly under the court, full width, 180px tall at 1440 and about 280px at 360. The royal footer follows it.

4. Component character.
- There are no cards, shadows or rounded boxes. The only curves are court lines and shot rings.
- Court lines are 3px at 360 and 4px above.
- Each shot is a 22px ring with a cream center, royal inside the arc and red beyond it.
- On hover a project's title turns royal and its ring fills royal. Nav labels turn `accentAlt`.

5. Signals.
- The lead signal is the Pistons' loss, 106–108, played Monday 14 December. It sets the form and the red and royal palette, and it appears as the two large figures. The signal doesn't name the other team, so the label is "Opponent".
- The weather is second, in the center circle: 57.5°F, light rain shower, Aldie, Virginia.

## Rationale
Today is about a two-point loss. The Pistons lost 106–108 on Monday night, the newest result from one of Doug's teams, with no holiday to compete with it. A basketball court is already a diagram with zones, so the words could take positions on it without decoration. The rim is empty and the mark, which is round, sits in the free throw circle like a ball at the line.

The court is drawn to real proportions. The key is 16 by 19 feet, the free throw circle is 12 feet across and the arc is 23.75 feet from the rim. Those numbers set the layout. Doug's name gets the lane because the lane is the biggest painted shape on the floor. Spaceman, FishSticks, 15th Club and dougmar.ch are inside the arc, and TeeTurn, Politweets and Twittertale are outside it.

The colours are the floor's: two stains of maple, royal paint, cream lines, and red for Detroit's score and the long shots. Zilla Slab looks like lettering painted on a gym floor, and Work Sans keeps the reading text plain next to it. The weather takes the center circle, where an arena would put its logo.
