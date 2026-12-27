# Signals Brief — 2026-12-27

## Hero Copy
Doug March

## Hero Rationale
Last night split: the Pistons won by 9 and the Red Wings lost by 2. A 9 and a 2 hang level if the small one hangs further out, so the page is a hanging mobile with both games balanced on its top beam and Doug's name standing on the long arm. The seven projects hang below on arms that balance the same way, which suits someone whose job is making a drawing hold up when it's built. No recent night used suspended objects, a red ground, or a first fold built around a balance beam.

## Composition
columns: irregular-twelve
axis: vertical
symmetry: broken
hero_zone: interleaved
density: measured
rhythm: syncopated
shell_posture: folded-into-hero
field_ratio: drenched
collapse: reorder
hero_object: statement

## Composition Rationale
The balance point decides the layout. Nine units on one side and two on the other put the pivot right of centre, which leaves a long arm for the name and a short one for the heavy win disc. Below it, every arm's pivot is worked out from the weight hanging on each side, so the uneven left and right drift of the projects comes from the physics.

## Mobile
carrier: The beam still balances the two scores 9 ticks to 2 under the stacked name, and the seven leaves cascade below from their own rail.
first_fold: "Doug March" on two lines standing on the beam, the mark at the top of the wire, the role, Work and About, both score discs with captions, and the first lines of the statement
order: date and mark, name on the beam, role and nav with the two scores, statement, rail with the seven project leaves, callout, footer
hero_step_360: hero
nav_360: Work and About side by side at 33px under the role line, between the two hanging wires, each at least 44px tall

## Chassis
big-shoulders-atkinson

## Visual Specification
**1. Color**
- `bg` #C4240F floods the stage. It is one flat colour with no grain, shadow or gradient.
- `bgAlt` #8F1607 is the callout band.
- `surface` #A81C0A is for inner-page panels only.
- `text` #FFF4E6 is all type on red, and also the bone metal: the win disc, 15th Club and dougmar.ch.
- `textMuted` #FFE6DA is the date and the "marks out" captions. `textFaint` #FFE0D2 is for inner pages.
- `accent` #B9DDFB fills the FishSticks and Politweets leaves and colours the callout links. `accentText` #1B0E0B sits on it. `accentAlt` is #8CC3F0.
- Iron black #1B0E0B (`accentText`, `fieldInk`, `borderStrong`) draws every wire, arm, beam and tick, the loss disc, the Spaceman, TeeTurn and Twittertale leaves, and the footer.
- `field` is #FFF4E6 with `fieldInk` #1B0E0B: the bone metal and the ink on it.
- There is one colour scheme. Light and dark are the same.

**2. Typography**
- Display is Big Shoulders Display at 900, with the role line at 700. Body is Atkinson Hyperlegible at 400 and 700.
- The h1 uses the `hero` step, uppercase by CSS: 160px at 1440 on one line; 93px at 360 on two lines, held under the ramp's 110px so MARCH clears the wire.
- The win score is 88px at 1440 and 27px at 360. The loss score is 62px and 21px.
- Leaf titles at 1440 are Spaceman 74px, full cases 50px, experiments 42px. At 360 they are 39, 28 and 23px.
- The role line is 46px at 1440 and 19px at 360. Nav is 52px and 33px.
- The statement is 22px on 1.5 leading at 1440 (590px wide, about 60 characters) and 17px at 360.
- Leaf captions are 17 to 20px at 1440 and 12 to 13px at 360.

**3. Layout**
- The page is one positioned stage with `container-type: inline-size`. Every coordinate is a multiple of `--u`, which is 100cqw divided by the drawing's width. The stage maxes out at 1600px wide.
- There are three drawings:
  - 360×1424, below 600px
  - 800×1846, from 600 to 1099px
  - 1440×1700, from 1100px
- Each drawing has its own `aria-hidden` SVG for wires, arms, beam and discs. The HTML text and links sit over it and exist once in the DOM.
- At 1440 the beam runs from x=108 to x=1074 at y=222, 8px thick, with a tick every 86px.
- The pivot is at x=892. The loss hangs 9 ticks to its left at x=118. The win hangs 2 ticks to its right at x=1064.
- Disc areas are 9 to 2: radius 148px and 69.8px.
- The h1 stands on the beam, left edge at x=108. The role and statement hang off x=236.
- The mark is at the top of the pivot wire, centred on x=892. Work and About are top right with a 48px margin.
- The first project arm hangs from the pivot wire at y=640. Each arm's pivot sits where it balances, using weights of 5 for Spaceman, 3 for a full case and 2 for an experiment.
- Below 1100px the projects hang from their own full-width rail under the statement.
- The callout is full width below the stage: 180px tall at 1440, about 310px at 360. The iron-black footer follows.

**4. Component character**
- There are no card corners, borders or shadows. Shapes are flat cut metal: four organic leaf paths, each with a small drilled hole where its wire meets it.
- Each whole leaf is one link. Hover and focus underline its title. Nav hover is a thick underline.
- Arms are bowed strokes with round caps, 7px at 1440 and 4px at 360. Wires are 2px and 1.5px.

**5. Signals**
- The lead signal is last night's two Detroit finals: Pistons 115–106 and Red Wings 1–3. The margins set the disc areas, the pivot position and the captions "won by 9, 2 marks out" and "lost by 2, 9 marks out".
- The date, Sunday 27 December 2026, is top left. No other signal appears.

## Rationale
Two of Doug's teams played last night and the results went opposite ways. The Pistons won 115–106 and the Red Wings lost 1–3. The margins are 9 and 2, and two unequal weights can hang level if you put the pivot in the right place. That gave the page its form: a mobile with the big bone disc close to the pivot and the small black one nine marks out.

The rest of the page follows that rule. Doug's name stands on the long arm. The seven projects hang underneath as cut-metal leaves, and each arm's pivot is placed by the weight on either side of it, with Spaceman heaviest, the full cases next and the experiments lightest. A mobile only works if the drawing and the engineering agree, which is what Doug's statement says about his job.

The red comes from the game too, since both teams wear it. It floods the whole wall, and everything else is iron black, bone or one ice blue. The letters are condensed and heavy so they read as metal standing on a bar, and there is no texture or shadow behind them.
