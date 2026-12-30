# Signals Brief — 2026-12-30

## Hero Copy
Doug March

## Hero Rationale
The Red Wings lost 4–5 last night, so the page is a rink seen from above and the visitor goes down it from one net to the other. The score is drawn as well as written: five pucks in the net at the top, four in the net at the bottom. No recent night used cold white ice, or a first fold made of two huge red face-off circles with a net between them.

## Composition
columns: two-equal
axis: vertical
symmetry: mirrored
hero_zone: full-bleed
density: measured
rhythm: even
shell_posture: folded-into-hero
field_ratio: balanced
collapse: reorder
hero_object: statement

## Composition Rationale
A rink already has a fixed set of places: two ends, a centre and matching spots on each side. The words take those places, so the painted lines do the work that cards and section headings would do. The score has to mirror itself to be read, five pucks at one end and four at the other, so the page mirrors too.

## Mobile
carrier: The rink stands upright at 360 with both nets, both blue lines and every circle, and the name circles step down it on a diagonal.
first_fold: Work, the net with five pucks and About, the mark in the crease, the 4–5 score at right, and the h1 "Doug March" across two overlapping circles.
order: net with nav, mark in the crease, Doug circle with the score, March circle, role and statement, blue line, date and temperature, Spaceman at centre ice, FishSticks and 15th Club, blue line, dougmar.ch circle, TeeTurn circle, far net with four pucks, Politweets and Twittertale, callout, footer
hero_step_360: hero
nav_360: Work and About at 24px on either side of the net, each at least 64×48px

## Chassis
anton-inter-tight

## Visual Specification
1. Color. One scheme, no light and dark flip.
- The ice is #F5FAFC (bg). The page outside the boards and the footer are #0F1B2B (field).
- Circles, goal lines, creases, net frames, the centre line, dots and scores are #C4122F (accent). The disc's hover is #8F0C22 (accentAlt).
- The two blue lines and the ring round centre ice are #123F9E (borderStrong).
- The kick plate is #F4C430 (base token kick.400). The boards outside it are #FFFFFF.
- Crease fill is #E4F2F9 (surface). Net fill and the callout band are #DCEBF2 (bgAlt).
- Ink and pucks are #0F1B2B (text). Captions, the date and the temperature are #3A4B60 (textMuted). The Archive link's underline is #50627A (textFaint).
- Footer secondary ink is #B4C6D3 (fieldInkMuted).

2. Typography. Anton for display, Inter Tight for body, all mixed case.
- h1 is the `hero` step, 81px at 360 and 160px at 1440.
- Scores are 48px at 360 and 120px at 1440.
- Spaceman is about 56px to 100px. The dot and circle projects are about 34px to 79px. Politweets and Twittertale are 28px to 72px.
- The role line is 32px to 56px. Work and About are 24px to 48px. Date and temperature are 20px to 32px.
- The statement is Inter Tight 18px at 360 and 22px at 1440, max 62ch, leading 1.5 to 1.55.
- Captions are Inter Tight 600, 14px at 360, 16px at 1440, 18px inside the centre disc.
- Map each size to the nearest ramp step.

3. Layout. The rink is one container, max 1440px, centred, with 16px of dark showing round it (12px by 8px at 360). Corner radius is 300px at 1440, 160px on tablet and 84px on phone. Top to bottom at 1440:
- A 150px strip behind the net: Work left, About right, the net with five pucks centred. An 8px red goal line closes it, inset 40px each side so it stops at the curved boards.
- The crease, 268×124px, holding the mark at 56px.
- Two 512px face-off circles with 18px strokes, hash marks outside and four L marks inside. The h1 is one element with two spans, "Doug" in the left circle and "March" in the right.
- The 4–5 sits in the slot between the circles, 160px below the goal line, captioned "Red Wings" and "29 Dec, lost by 1".
- Role at left and statement at right on a 5/7 grid, then a 40px blue line.
- A 760px neutral zone. A 40px red centre line runs behind a 530px red disc with an ice gap and an 18px blue ring, holding Spaceman. Date and temperature sit on the two upper dots, FishSticks and 15th Club on the two lower dots.
- A second blue line. Then two 512px circles for dougmar.ch and TeeTurn, with "4, Red Wings goals" between them.
- The far crease and goal line, the net with four pucks opening upward, and Politweets and Twittertale in the bottom corners.
- The callout is full width directly below the rink: 180px at 1440, 280px at 360. The footer follows on the dark ground.
- From 600px to 1199px the name circles stay on the diagonal, at 56vw up to 520px. The far circles go side by side.

4. Component character. Everything is flat paint with hard edges. The only shadows are solid spread rings that draw the white boards and the blue centre ring. Radius belongs to the rink, circles, creases and nets, never to buttons or cards. On hover a project name turns red and the centre disc turns dark red. Focus is a 3px blue outline.

5. Signals. The lead is the Red Wings' 4–5 loss on 29 December. It is set as a figure in the slot, as five pucks in the near net, as four pucks in the far net, and as the 4 at the far end. The date (Wed 30 Dec 2026) and the weather (35.5°F, clear) are labels on the two upper neutral-zone dots.

## Rationale
The Red Wings lost by one goal last night, and that is the news this morning. There is no holiday, and the weather is an ordinary cold clear day. A one-goal loss calls for a quiet page, so the ground is white ice with the building dark around it. The game is over and the pucks are still in the nets.

The rink carries the words without adding any. Doug's name fills the two circles nearest the net. His mark is a circle too, so it stands in the crease where the goalie would be, with the five pucks that got past behind it. Spaceman, the company he has run longest, takes centre ice. FishSticks and 15th Club, both from 2025, share the neutral-zone dots. Politweets and Twittertale, made weeks apart in 2008, share the far corners.

A visitor who doesn't follow hockey still gets a name, a role, a statement and seven clear links. Someone who does will count the pucks. On a phone the rink stands upright, so the narrow page keeps the whole form.
