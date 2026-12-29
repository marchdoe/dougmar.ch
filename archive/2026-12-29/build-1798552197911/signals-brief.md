# Signals Brief — 2026-12-29

## Hero Copy
Doug March

## Hero Rationale
The Lions and the Red Wings both won Monday night, so there were two results to write in, and a crossword is where you write answers in. Doug's statement opens with "I work at the intersection of design and engineering", and here his name, his links, his projects and the two scores cross each other letter by letter. The recent nights drew one object or one printed sheet and put the words on it. Tonight the words make the shape themselves, on a pink ground none of the last fourteen nights used.

## Composition
columns: irregular-twelve
axis: horizontal
symmetry: broken
hero_zone: interleaved
density: dense
rhythm: syncopated
shell_posture: folded-into-hero
field_ratio: drenched
collapse: reorder
hero_object: statement

## Composition Rationale
Every answer sits on one square unit, so the page has a strict grid but an uneven outline, and the open areas between answers hold the role, the statement and the clues. The two scores sit above and below the name, and the name is the only answer in solid ink, so it still reads first at the same letter size. Phones get their own 8-column puzzle because a shrunken 16-column one would leave squares too small to read or tap.

## Mobile
carrier: The crossword is laid out again on 8 columns of 44px squares, with DOUG and MARCH both crossing dougmar.ch down the left edge.
first_fold: "Doug March" in ink tiles on rows 0 and 4, the mark, the date and role, then Red Wings 6–2, Work, Lions 17–10 and most of About.
order: name with mark and role, Red Wings score with Work, Lions score with About, project answers, statement, clue list, callout, footer
hero_step_360: 2xl
nav_360: Work and About are vertical outlined tile answers, each square 44px, with About running just past the first fold and both links repeated in the footer.

## Chassis
zilla-worksans

## Visual Specification
1. Color. One scheme, the same in light and dark. Page ground `bg` #FFA6BC, flat. Project tiles `surface` #FFFFFF with `text` #1B1016 letters. Name tiles are `text` #1B1016 with `surface` #FFFFFF letters, and the name is the only solid ink answer in the puzzle. Work and About tiles are `bg` #FFA6BC with `text` #1B1016 letters and an inset ink outline, 2px below 1000 and 3px from 1000. Lions tiles are `accent` #005A94 with `accentText` #FFFFFF. Red Wings tiles are `field` #C00D2C with `fieldInk` #FFFFFF. Captions, date and clue metadata are `textMuted` #4F2233. Clue rules are `border` #D9718C. The callout is `bgAlt` #FFD6E0 with `accent` links and a 3px `borderStrong` #1B1016 top rule. The footer is `text` #1B1016 with #FFFFFF type.

2. Typography. Zilla Slab 700 for every tile, the role, the clue titles and the footer name. Work Sans for everything else. Tile letters are uppercase by CSS only, so the DOM keeps "Doug March", "FishSticks" and "dougmar.ch" in Doug's spelling. Letter size is 0.88 of the cell: 74px at 1440, about 39px at 360. The h1 uses that same size. Zilla figures need `font-variant-numeric: lining-nums` in tiles and clue titles, because the default old-style figures drop below the line in the scores. Role is 32px at 1440 and 23px at 360, line-height 1.08. Clue titles are 26px and clue metadata 15px. Statement is 18px, 500 weight, line-height 1.5 at 1440 and 1.55 at 360. Captions and date are 15px from 1000, 12px from 640 to 999, and 14px below 640. Tile numbers are Work Sans 600, 12 to 14px, from 1000 up only.

3. Layout. The whole puzzle is absolutely placed on a square cell unit `--c`, with a column and row per answer and a second set for phones.
   - Below 640: `--c` is (100vw - 8px) / 8, so 44px at 360. 8 columns by 31 rows.
   - 640 to 999: `--c` is (min(100vw, 1536px) - 64px) / 16. 16 columns by 18 rows, with the statement and a two-column clue list below the puzzle.
   - From 1000: `--c` is (min(100vw, 1536px) - 96px) / 16, so 84px at 1440. Tile numbers and clue references appear.
   - From 1360: the statement moves into the open area at columns 12 to 15, rows 1 to 5. The clue list moves into the open area at columns 3 to 10, rows 12 to 15.
   - Wide positions (column, row, counted from 0; A is across, D is down): Red Wings 0,0 A. 6–2 9,0 A. Work 3,0 D. Spaceman 7,0 D. About 7,2 A. Doug 2,5 A. March 7,5 A. dougmar.ch 2,5 D. Lions 4,7 A. 17–10 10,7 A. 15th Club 13,7 D. Politweets 5,9 A. FishSticks 6,11 A. TeeTurn 11,11 D. Twittertale 5,16 A.
   - Phone positions: Doug 0,0 A. March 0,4 A. dougmar.ch 0,0 D. Red Wings 0,6 A. Work 3,6 D. 6–2 5,8 A. About 7,10 D. Lions 0,11 A. 17–10 0,13 A. 15th Club 3,13 D. TeeTurn 0,15 A. FishSticks 0,18 D. Twittertale 6,19 D. Politweets 4,21 D. Spaceman 0,27 A.
   - Stacking order at a crossing: name and score tiles on top, then nav, then projects. Each answer draws all of its own tiles, so a shared square is drawn twice in the same place.
   - The h1 is row 5 at 1440, y 461 to 543. At 360 it is two lines, rows 0 and 4, joined by the down answer dougmar.ch.
   - The mark is alone in a white square at the top right: one cell from 1240 up, two by two cells below that.
   - The callout slot is full width under the puzzle and above the footer, about 180px at 1440 and 280px at 360.

4. Component character. Radius 0 everywhere and no shadows. Tiles are separated by a border in the ground colour, 1px below 1000 and 1.5px from 1000. Hovering a linked answer turns all its tiles `bgAlt` with ink letters. Hovering a clue underlines its title at 3px. Focus is a 3px `accent` outline, offset 3px. Each project's tile answer and its clue row link to the same page.

5. Signals. The lead is the double win: Lions 17–10 and Red Wings 6–2, both Monday night. Team names and scores are answers in the grid at the same size as Doug's name, captioned "Won Monday, NFL" and "Won Monday, NHL". 15th Club starts on the second 1 of 17–10 at both layouts. The date, Tuesday 29 Dec 2026, sits at the upper left. No other signal appears.

## Rationale
Detroit won twice on Monday night. The Lions won 17–10 and the Red Wings won 6–2. Two results with real numbers are the strongest thing in today's signals, and they are something you fill in. Doug's own statement starts with the word that settles the form: he works at the intersection of design and engineering. In a crossword, an intersection is one square that has to be right in both directions.

The crossings are real ones. dougmar.ch runs down from the D of Doug. At 1440, Spaceman starts on the S of Red Wings, passes through the A of About and the M of March, and finishes on the N of Lions. 15th Club starts on a 1 in the Lions score. The clue list then gives each project its proper spelling, its type and its year, which is what a clue list is for.

Colour does the sorting. The name is solid ink, the links are outlined, the work is white, and each team has its own colour. Pink is new to the last two weeks and it holds the blue and the red equally well. The slab serifs help too, because a serifed I and 1 fill a square that a plain sans would leave half empty.
