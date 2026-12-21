# Signals Brief — 2026-12-21

## Hero Copy
Doug March

## Hero Rationale
The Lions beat the Bears 27–24 last night, and a win gets you a game ball. So Doug's name is painted on one in white with the final score above it, and the ball sits in a cradle above a presentation plaque that carries his statement. The recent nights used cards, tickets, banners, records and broadcasts, all flat rectangles. Tonight the first fold is one big leather oval on a cream ground. Below it, the work is a trophy case: seven small balls on two shelves.

## Composition
columns: single
axis: horizontal
symmetry: symmetric
hero_zone: center
density: measured
rhythm: interrupted
shell_posture: folded-into-hero
field_ratio: field-dominant
collapse: reorder
hero_object: statement

## Composition Rationale
At 1440 the ball spans the whole fold, so its silhouette is the composition. The score and name sit on its centreline, and the two ends carry the other scores and the nav. At 360 the ball stands on end: it turns 90 degrees rather than shrinking, and its side columns fold into the tag strip and the stack. The trophy case repeats the ball as the unit for each project, so the form carries all the way down.

## Mobile
carrier: The ball stands upright and fills the 360 column, so the mark, score, name and nav read top to bottom with the laces on its right.
first_fold: Inside the upright ball: the mark, "Final / Lions 27–24", "Doug March" on two lines, the role, the date and the Work/About nav, under a tag strip carrying the other two scores.
order: tag strip, upright game ball, cradle, plaque with statement, trophy case of seven projects, callout band, footer
hero_step_360: hero
nav_360: Work and About side by side in 24px Anton caps on the ball, each at least 64×44px.

## Chassis
anton-inter-tight

## Visual Specification
1. Color. bg #F0EBE1 (cream ground). bgAlt #E3DACA (callout band). surface #E9E1D2 (inside of the trophy case). text #21170F. textMuted #4F3D30. textFaint #6B594A. accent #005B8F (plaque, callout links, "Game ball" label). accentText #FFFFFF. accentAlt #0076B6 (cradle, tees, plaque inner rule). field #6E3520 (the leather of every ball). fieldInk #FBF7F0 (paint and laces). fieldInkMuted #E9CDB0 (score labels, role, date, project meta). fieldBorder #4A2214 (the ball's seam). border #D6CCBA. borderStrong #3A2216 (case frame, shelf boards, callout top rule, footer ground). Plaque label ink #D6E6F2 sits on #005B8F.
2. Typography. Anton for all display, Inter Tight for body. The h1 "Doug March" is on the hero step in Anton caps: 81px at 360 on two lines, 160px at 1440 on one line. The score "Lions 27–24" is the mid step: 34px at 360, up to 64px at 1440. The "Work" heading on the case is a 56 to 96px clamp. The plaque name is 28 to 36px, project titles on the small balls 30px, nav 24 to 28px Anton caps. The statement is Inter Tight at 17 to 19px with 1.55 leading, max 36em. Labels are Inter Tight 600 caps at 12 to 14px with 0.09 to 0.14em tracking.
3. Layout. Phone: a 12px tag strip (date and the other two scores), then the ball standing upright (340×600 max) with the laces on its right. The painted stack reads mark, "Final", "Lions 27–24", the h1 on two lines, role, game date, then the Work/About nav. A blue cradle sits under the ball, then the plaque. Tablet (720+): the upright ball sits beside the plaque in a 340px + 1fr grid. Desktop (1080+): the ball lies on its side at 1344×600 across the fold. The mark is centred under the laces, above the score. The h1 runs across the middle on one line. On the left tip, an "Also Sunday" column holds Red Wings 4–1 W and Pistons 115–118 L. On the right tip, Work and About stack as the nav. The cradle and an 840px plaque sit below, with the plaque split 210px name / statement. Below that is the trophy case: a "Work" heading with "7 balls, 2008–2026", then a framed cabinet with two shelves divided by a 12px board. "Top shelf" holds Spaceman, FishSticks, 15th Club and dougmar.ch. "Experiments" holds TeeTurn, Politweets and Twittertale. That is 4 per row at 1440, 2 at tablet, 1 at 360, and each ball has a blue tee under it. The callout band (bgAlt, 3px borderStrong top rule, 180px tall at 1440 with its line left and links right, 280px at 360) comes after the case, then a leather-brown footer.
4. Component character. Radius none on every box. The only curves are the ball silhouettes, drawn as inline SVG. Rules are solid: 3px frame, 12px shelf board, 1px rule inside the plaque. No shadows. Hover: nav underlines brighten from #E9CDB0 to #FBF7F0, and project titles get a 3px underline.
5. Signals. Lead: the Detroit Lions won 27–24 (last_game 2026-12-21T01:20Z, Sunday evening ET). That sets the game-ball form, the leather and Lions-blue palette, and the "Final / Lions 27–24" painted above the name. Secondary: Red Wings 4–1 W and Pistons 115–118 L, both the same night, appear in the tag strip at 360 and on the ball's left end at 1440. The date Monday, Dec. 21, 2026 is in the tag.

## Rationale
Today is Monday, December 21. The Lions beat the Bears 27–24 on Sunday night, the Red Wings won 4–1, and the Pistons lost 115–118. The Lions result is the biggest of the three, and after a win the locker room hands out a game ball. So the page is a game ball. The score is painted on the leather above Doug's name, the date of the game is under his role, and the ball sits in a blue cradle on a plaque whose engraving is his statement.

The form carries the rest of the words without strain. Every project becomes a smaller ball on a shelf in a trophy case. Founder, SaaS and AI work is on the top shelf, and the three experiments are on the shelf below, each with its type and year painted under the name. The nav sits on the ball's end, so there is no header to template. The mark is centred on the leather, where its white disc carries it in original colour.

The recent run was flat rectangles: cards, tickets, banners, a record label, a broadcast frame and a thermometer tube. Tonight's first fold is one oval of brown leather on cream, a warm hue family none of those nights used. It turns 90 degrees between phone and desktop, so the ball stands upright at 360.
