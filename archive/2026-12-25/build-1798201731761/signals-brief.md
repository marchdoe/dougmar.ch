# Signals Brief — 2026-12-25

## Hero Copy
Doug March

## Hero Rationale
It is Christmas morning, so the page is a wrapped parcel seen from above. Emerald paper fills the screen, a red ribbon crosses it both ways, and Doug's name is printed on the ribbon with the bow as the space between Doug and March. The seven projects are seven smaller boxes, each with its title printed on its own ribbon. No recent night used a gift, a bright emerald ground, or a full-bleed cross that splits the first fold into four quarters.

## Composition
columns: two-asymmetric
axis: vertical
symmetry: broken
hero_zone: full-bleed
density: measured
rhythm: syncopated
shell_posture: folded-into-hero
field_ratio: drenched
collapse: reorder
hero_object: statement

## Composition Rationale
The ribbon cross is the grid. It makes four quarters, and each holds one thing: mark and role, the tag, the statement, the links. The cross sits left of centre because March is wider than Doug, so the knot lands in the real gap between the words. Below, the boxes pack at different sizes like parcels in a pile, with the full projects larger than most of the experiments.

## Mobile
carrier: Two full-bleed red ribbons carry the name, with the bow tied in the green gap between them and the long ribbon running down behind the boxes.
first_fold: The mark and the Christmas tag, then the h1 "Doug March" on two ribbons with the bow between, the role, Work and About, and the first line of the statement.
order: mark and gift tag, Doug ribbon, bow, March ribbon, role, Work and About, statement, Projects heading, seven boxes in order, callout, footer
hero_step_360: hero
nav_360: Work and About side by side under the role, each a 56px tall tissue-white block at 20px type.

## Chassis
unbounded-figtree

## Visual Specification
1. Color
- Ground `bg` #006a3d, flat, with no grain and no pattern. One scheme: light and dark are the same.
- `bgAlt` #003d22 is the callout band, the 15th Club paper, and the dougmar.ch and Twittertale ribbons.
- `accent` #cf1230 is the main ribbon, the bow, the FishSticks and Twittertale papers, the Spaceman and 15th Club ribbons, and the footer. `accentText` #fdfbf6 is the type printed on it.
- `accentAlt` #930a20 is the inside of the bow loops, the TeeTurn paper and the Politweets ribbon. The bow tails are red.600 #b10d28.
- `field` #f7f3ea is the gift tag, the Work and About links, the Spaceman and Politweets papers, and the FishSticks and TeeTurn ribbons. `fieldInk` is #022718 and `fieldBorder` is #d3cdbe.
- `textMuted` #d3eddf is the dougmar.ch paper, the year range and the archive link.
- Every ribbon on the main parcel has a #fdfbf6 edge. That edge separates red from green, so never drop it.

2. Typography
- Unbounded 700 for display, Figtree for body.
- The h1 uses the `hero` step: 81px at 360, 160px at 1440, tracking −0.045em, line-height 1.
- At 1440 the project titles sit in the middle of the scale: Spaceman 82px, dougmar.ch 70px, FishSticks and 15th Club 60px, Twittertale 52px, Politweets 44px, TeeTurn 36px. At 360 they are 28px, with Spaceman at 32px.
- "Christmas" is 56px at 1440 and 20px at 360. The nav is 48px and 20px. "Projects" is 48px and 22px.
- The role is Unbounded 600 at 24px and 20px.
- The statement is Figtree 400 at 21px/1.5 and 18px/1.55, 440px wide at 1440. Project captions are Figtree 600 at 18px and 15px.

3. Layout, 1440
- The side rail is 48px. The first parcel is 856px tall.
- The horizontal ribbon is full bleed, y 282 to 486. The vertical ribbon is 176px wide, centred at 45.7% of the page width. It runs behind everything from the top of the page to the callout.
- The h1 sits on the horizontal ribbon: "Doug" on the left rail, "March" on the right rail, the bow knot between them at y 372. The loops rise above the ribbon and the tails fall below it.
- Bow layering: the loop may touch the top corner of the M, but the knot must stay clear of both words, and the tails must stay clear of the statement.
- Top-left quarter: the mark at y 44 and the role at y 192. Top-right: the gift tag, 460px wide. Bottom-left: the statement at y 536. Bottom-right: Work and About, two 460 by 112px blocks.
- "Projects" and "2008–2026" follow, then the boxes on a 12-column grid with 108px rows and 16px gaps.
  - Spaceman: columns 1–7, rows 1–4.
  - FishSticks: columns 8–12, rows 1–3.
  - 15th Club: columns 8–12, rows 4–6.
  - dougmar.ch: columns 1–7, rows 5–7.
  - TeeTurn: columns 1–3, rows 8–9.
  - Politweets: columns 4–7, rows 8–9.
  - Twittertale: columns 8–12, rows 7–9.
- The `<SiteCallout />` slot comes after the boxes, full width, 180px tall. The red footer follows with a white edge above and below.

Layout, other widths
- Below 1280 the name splits onto two horizontal ribbons, Doug left and March right, with a flat bow in the gap between them.
- From 700 to 1279 the boxes use a 6-column grid, with the statement beside the role and links.
- Below 700 everything is one column.

4. Component character
- Radius 0 everywhere. The only circles are the mark and the tag's hole.
- No shadows. The tag has two clipped corners on its left side.
- Each box is a flat paper colour, one vertical ribbon (two on dougmar.ch) and one horizontal ribbon carrying the title. Spaceman also gets a small bow.
- Hover: Work and About flood red with #fdfbf6 type. A box underlines its title with a 4px rule. The focus ring is 3px #fdfbf6.

5. Signals
- Lead: the holiday. Christmas sets the emerald and red, the parcel form, and the gift tag with its name and date.
- Second: 29.5°F and clear, on the same tag and in the callout. No other signal appears.

## Rationale
Today is Christmas, and nothing else in the signals comes close. A holiday beats the weather, and the sports feed has no games in it. The page had to be Christmas from across the room, so it is a present: green paper, red ribbon, a bow and a tag. The tag does what a tag does and gives the occasion, the date and the morning, 29.5°F and clear.

The form also does a job. A ribbon is a long flat band made to be printed on, so names go on ribbons and nothing else does. Doug's name runs edge to edge on the big one, with the bow tied exactly where the space falls. Every project follows the same rule on its own box. The ribbon that starts above Doug's name runs down behind the pile and ends at the callout, so the page is one object from top to bottom.

It is drawn flat and hard-edged to keep it off a greeting card shelf. There are no snowflakes, patterns, shadows or script lettering. Unbounded's wide round letters answer the curves of the bow, and Figtree keeps the same round construction in the statement. Three colour families do all the work.
