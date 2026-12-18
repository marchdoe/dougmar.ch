# Signals Brief — 2026-12-18

## Hero Copy
Doug March

## Hero Rationale
The Red Wings beat their opponent 4–1 last night, so the morning is a ticket stub. The page is printed admission: Doug's name, role and statement fill one cream ticket with the score on its torn-off stub, and his seven projects run below as a strip of numbered tickets. The recent nights drew a broadcast, banners, a court, a trading card, a word search and a drawing sheet, mostly on blue, red and green grounds. Tonight is cream paper on a deep plum ground, and the first fold is two pieces of paper with a dashed perforation between them, not a poster.

## Composition
columns: two-asymmetric
axis: vertical
symmetry: right-weighted
hero_zone: upper-left
density: measured
rhythm: interrupted
shell_posture: folded-into-hero
field_ratio: field-dominant
collapse: reorder
hero_object: statement

## Composition Rationale
A ticket is two parts with a perforation between them, so the page is built as a large body and a small torn stub. The stub carries the night's score, and everything else that matters is on the body. The projects are a strip of the same ticket stock, so the work index is a stack of numbered admissions rather than a list under a poster. At 360 the stub moves to the top so the score is the first thing read.

## Mobile
carrier: The ticket reads top to bottom: the stub with the 4–1 score comes first, then a dashed tear line, then the admit-one body with the name, statement and gates, then the strip of seven project tickets.
first_fold: The stub (Red Wings, Win, 4–1), the date line with the mark, "Doug March" at 72px over two lines, the role line and the statement.
order: score stub, ticket body with mark, h1, role, statement and gates, Seven tickets strip, callout band, footer
hero_step_360: 5xl
nav_360: Work and About are two 64px-tall gates side by side at the foot of the ticket body, plus repeats in the footer.

## Chassis
dm-serif-public

## Visual Specification
1. Color. Ground bg #2E1638 (plum.800). Callout band bgAlt #1D0C24 (plum.900). The tickets are the field: #F6F0E6 (paper.50), with fieldInk #1C1214, fieldInkMuted #5E5048 and the dashed perforations in fieldBorder #A8998A. Ticket hover fill #EAE1D2, and the hairline before the "Admit one" column #D3C6B3. On the plum ground the text is #F6F0E6, the muted labels are #D9C2E0 and the faint ones #C3A0CD. Rules on plum are #5E3A6E (border) and #C3A0CD (borderStrong, the callout's top edge). Accent #FF5C72 is the red used on dark grounds: callout links, with accentText #1C1214. accentAlt #C8102E is the darker step of the same red and the only red allowed on cream: the score 4–1, the "Win" and "Admit one" labels, the role line, the years and the arrows (5.1:1 on #F6F0E6). Never put #C8102E text on plum, and never put #FF5C72 on cream. Surface #452352 is kept for interior panels.
2. Typography. DM Serif Display, regular only, with Public Sans as the body face. The h1 "Doug March" is on the 5xl step, 72px at 360 and 160px at 1440, line-height 0.86, tracking −0.015em. The score on the stub is set very large in the 4xl register: 72px at 360, 112px at tablet and 150px at 1440, in accentAlt. Project titles on the tickets sit at 36/48/72px (2xl to 4xl), years at 28/40/56px, and the gate links Work and About at 28/40px, which keeps the middle of the scale busy. "Seven tickets" is a display italic label at 28/40px. The statement is Public Sans at 16/17/18px with 1.55 to 1.6 leading and a 32 to 34em measure. The role line is Public Sans 700 caps at 13 to 20px, tracked 0.1em. Micro labels (No. 01, Gate A, Final, NHL, Day 352 of 365) are Public Sans 600 caps at 12px, tracked 0.12em, in fieldInkMuted.
3. Layout. The page has a 12px gutter at 360, 32px at 720 and 48px at 1440 (max 1440). The first fold is one ticket. At 1440 the ticket body (about 1000px) is a two-column grid. Its top row holds the "Admit one" label and date line on the left and the mark on the right. Below that, the h1 spans both columns, then the role line and the Work/About gates sit in the left column and the statement in the right. A 340px stub is set off by a dashed perforation and printed rotated 1.8° and offset 20px/14px, as if torn loose. It carries Thu 17 Dec, Final, NHL, Red Wings, Win, 4–1 and Day 352 of 365. At 720 the stub stands upright as a 240px column with semicircle notches. At 360 the stub moves above the ticket body as a header strip with the score at the right, and a dashed tear line with notches sits under it. Below the ticket comes "Seven tickets" with 2008–2026, then an ordered list of seven project tickets split by dashed perforations. Each one has a stub column (200/150/84px) with the number and year, a body with the title and type, and at 1440 a third 230px "Admit one →" column. The strip ends in a torn zigzag edge. The callout band runs full width below the strip (180px at 1440, 280px at 360) on bgAlt, with the line on the left and the two links stacked on the right. A thin footer follows.
4. Component character. Radius none everywhere except the circular notches. No shadows. Perforations are 2px dashed in #A8998A, and solid rules are 2px #1C1214 above the gates. On hover, a project title and a gate turn #C8102E, and the project's stub fills with #EAE1D2.
5. Signals. The lead signal is the Red Wings' 4–1 win, final on 17 Dec (last_game 2026-12-18T00:00Z). It sets the form (admission tickets), the red, and the arena plum, and it appears as data on the stub: Red Wings, Win, 4–1, Final, NHL, Thu 17 Dec. The weather sits on the ticket's date line as Fri 18 Dec 2026 · Aldie, VA · 31°F clear. The season appears as the stub's serial, Day 352 of 365.

## Rationale
Last night the Red Wings beat their opponent 4–1, and that is the only news in today's signals that belongs to Doug. There is no holiday, the other Detroit teams are off, and the weather is clear and 31°F. A win means you were there, and the thing you keep from being there is the ticket. So the page is printed admission, not a scoreboard (2026-09) or banners (two nights ago).

The name gets the full ticket body at 160px in DM Serif Display. The role, statement and the two gates are printed under it the way seat and section are printed on a real ticket. The stub is torn off and set a little crooked beside it, with the score in red at 150px. The seven projects become a strip of the same stock, each with a number and a year on its stub, so the work reads like a run of games he went to. The strip ends in a torn edge above the callout.

The colour is cream ticket stock, near-black ink and ticket-office red on a plum ground. That hue family hasn't appeared in the last two weeks of blue, Pistons red, Lions blue and green. There is no pattern behind anything. The ground is flat and the only texture is the perforation.
