# Signals Brief — 2026-12-22

## Hero Copy
Doug March

## Hero Rationale
The Lions won 27–24 on Sunday, and a team that wins on Sunday publishes Tuesday's depth chart. Doug's seven projects already fall into positions: one Founder, one SaaS, two AI, three Experiments. So the work list becomes a depth chart with starters, second string and third string, and the final score fills the empty depth slots. The recent nights were all objects: a ball, a thermometer, a record, tickets, banners, a card. This one is a working chart on a flat Honolulu-blue ground, with the name running down a vertical rail instead of set as a poster.

## Composition
columns: two-asymmetric
axis: horizontal
symmetry: left-weighted
hero_zone: edge-bound
density: dense
rhythm: syncopated
shell_posture: marginal
field_ratio: drenched
collapse: rail-to-band
hero_object: figure

## Composition Rationale
A depth chart reads across. Each row is a position and each column is a string, so the grid itself does the work and the type size steps down from starter to third string. The name runs down the left rail like a team name on a printed chart. The silver score card fills the slots that Founder and SaaS leave empty, so the figure takes space the data doesn't need. At 360 the rail becomes the top band and the chart stacks by position.

## Mobile
carrier: The chart stacked by position, with the silver score card leading it and each position head counting its depth above its players.
first_fold: the date label and mark, "Doug March" at 72px, the role, the Work / About cells, and the top of the 27–24 Lions card
order: top row (date, mark), h1, role, nav, score card, Founder, SaaS, AI, Experiment, notes (statement), callout, footer
hero_step_360: hero
nav_360: Two 52px cells side by side under a 3px silver rule, Work and About in Anybody 700 22px with arrows.

## Chassis
anybody-franklin

## Visual Specification
1. Color. Ground bg #006BA8 floods the whole page. bgAlt #004470 is the callout band. Text #F5F7F8. textMuted and textFaint #D4E8F4 (4.5:1 on #006BA8) carry labels, years and column heads. The accent #CDD4D9 is Lions silver. It draws the 3px rules (the column-head rule, the spine rule, the bottom of the chart), sets the 2nd- and 3rd-string names (30px and up, large text) and the callout links. border #4398CC is the hairline between rows. The score card is the field: #E6EAED ground, fieldInk #002E4C for "Lions" and "27–24", fieldInkMuted #586067 for its label and footnote, fieldBorder #B0B7BC for its inner rule. The W chip is #006BA8 with #F5F7F8 ink. On the desktop nav, About is filled #F5F7F8 with #004470 ink and Work is outlined in #4398CC.
2. Typography. anybody-franklin. Anybody 800 for display, Libre Franklin for body and labels. h1 "Doug March" is the hero step: 72px at 360, 104px at tablet, and at 1200px and up it is set vertically (writing-mode vertical-rl) at clamp(72px, 7vw, 100px) in the left spine. The score "27–24" is the largest element, 5xl, clamp(96px, 10vw, 144px), 88px at 360. Starters (1st string) are 3xl, clamp(40px, 4.4vw, 64px). 2nd string is 2xl, clamp(30px, 2.9vw, 44px). 3rd string is xl, clamp(24px, 2.15vw, 32px). Position heads (Founder, SaaS, AI, Experiment) are Anybody 700 at 20–24px. Labels are Libre Franklin 600, 13–14px, uppercase, 0.08em tracking. The statement is 19px at 360, 22px at tablet and 28px at 1440, leading 1.45–1.5, max 30em.
3. Layout. Phone first. At 360: a top row with the date label left and the mark right, then the h1, the role in caps, and a two-cell Work / About nav under a 3px silver rule. The score card bleeds full width under that, followed by four position blocks, each a head with "n deep" and then its players as rows. At 700px and up the score card spans two columns and the positions go into a 2-column grid. At 1200px and up the sheet is a 120px spine plus the chart. The spine has the vertical h1 and a 3px silver rule on its right. The chart is a 4-column grid (200/420/320/244fr) with rows of 56px (title: Depth chart and date, role, nav), 44px (column heads Position / 1st / 2nd / 3rd over a 3px rule), then four 170px rows, one per position. The silver score card fills columns 3–4 of rows 1–2, the Founder and SaaS rows, which have no depth. The mark sits absolutely in the top-right corner (36px from the top, 48px from the right), clear of the h1. Below the chart, the Notes section has its label in the spine column and the statement at x=208. The callout band (#004470, 180px at 1440 and 280px at 360, 3px silver top rule) holds the line left and the two links stacked right, then the footer.
4. Component character. Radius 0 everywhere. No shadows. Rules are hairline #4398CC between rows and 3px silver #CDD4D9 for section edges. On hover, project names take a 3px underline at a 6px offset, and nav buttons fill silver with #002E4C ink.
5. Signals. Lead: Lions 27–24 win, Sunday 20 December, final. It sets the Honolulu blue and silver palette and the depth-chart form, and it appears as the "W Lions 27–24" card with "Last game · Sun 20 Dec · Final". Secondary: the weather "Aldie, 34.7°F, partly cloudy" is the card's footnote, and the date "Tue 22 Dec 2026" is in the sheet label.

## Rationale
Today's news for Doug is the Lions. They beat the opposition 27–24 on Sunday night, and Tuesday is when a winning team's chart goes up for the next week. A depth chart is a real document with its own grammar: positions down the side, strings across the top, starters set bigger than backups. Doug's work already has that structure. Spaceman is the one founder. FishSticks is the one SaaS. 15th Club starts at AI with dougmar.ch behind it, and TeeTurn leads three experiments, with Politweets and Twittertale on the third string from 2008.

The page is a flat blue drench in Honolulu blue with silver rules, no texture. The name runs down the left rail in heavy Anybody, and the chart fills the rest. The score is the biggest thing on the page: a silver card holding "W Lions 27–24", set into the empty depth slots that Founder and SaaS leave open. So the data and the day share one grid. On a phone the rail folds into a top band and the chart stacks by position, with the score leading.
