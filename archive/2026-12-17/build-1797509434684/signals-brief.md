# Signals Brief — 2026-12-17

## Hero Copy
Doug March

## Hero Rationale
The Pistons lost 108–120 last night, so the page is the game broadcast paused the morning after. Doug's name is the lower-third caption, his statement runs as closed captions, and his seven projects are chapter markers on a scrub bar drawn to scale from 2008 to 2026. The recent nights were things you hang or hold: banners, a court, a card, a puzzle grid, a drawing sheet. This one is a screen with its player controls. Its ground is a deep teal, a hue family none of the last fourteen nights used. Its first fold is a broadcast frame: score bug top left, the channel bug top right, the lower third across the bottom and the player bar at the foot.

## Composition
columns: two-asymmetric
axis: horizontal
symmetry: broken
hero_zone: lower-third
density: measured
rhythm: syncopated
shell_posture: marginal
field_ratio: drenched
collapse: reorder
hero_object: statement

## Composition Rationale
A broadcast frame has fixed places for things, and the words drop into them: the name in the lower third, the statement in captions, the score in the corner, the work on the scrub bar. The horizontal scrub bar is the one element drawn to scale, so the 2008 experiments sit far left, the ten-year gap to Spaceman is visible, and three projects bunch at the right end. At 360 the captions move under the name and the chapter labels fold into the list below.

## Mobile
carrier: The cream lower-third bar with the name in heavy italic caps, under the score bug and channel bug, then the captioned statement and the scrub bar.
first_fold: Score bug and mark, then "Doug March" on two lines in the lower-third bar (bottom at about y=245), the role strip, the CC captions, and the top of the scrub bar.
order: score bug + mark, lower third (h1 + role), CC captions, scrub bar + controls (Work, About), chapters list, callout band, footer
hero_step_360: 5xl
nav_360: Work and About as 44px outlined buttons in the player control row under the scrub bar, repeated in the footer.

## Chassis
anybody-franklin

## Visual Specification
1. Color. bg #0E5A60 (teal frame, flat, no grain). bgAlt #0A4449 (callout band). surface #0A2E31 (score bug, caption boxes, player bar, dark thumbnails, footer). text #F2EBDD. textMuted #C2E2DE. textFaint #A3CFCB (axis years, Replay flag, footer place line). accent #F7C548 (gold: FINAL tab, the lower third's left tab, the scrub bar's played fill and playhead, chapter numbers on dark thumbs, the primary callout button). accentText #0A2E31. accentAlt #FAD77F. border #2E7A7F (bug dividers, track base). borderStrong #F2EBDD (the Chapters head rule, the callout's top rule, outlined buttons). field #F2EBDD (the lower-third name bar and the Spaceman thumbnail). fieldInk #0A2E31. fieldInkMuted #3D6266. fieldBorder #0E5A60. The SaaS and AI thumbnails are #F7C548 with #0A2E31 ink; the Experiment thumbnails are #0A2E31 with gold numbers.

2. Typography. anybody-franklin. The h1 "Doug March" is Anybody 900 italic, uppercase, tracking −0.015em, leading 0.92, on the 5xl step: 64px at 360, 96px at tablet, 160px at 1440. It sits on the cream lower-third bar. The mid register is all Anybody 800 italic: score figures at 30/40px, the featured chapter title at 56–64px and its number at 96–128px, chapter titles at 26/32/34px, chapter numbers at 30/48px, the "Chapters" head at 32px caps, and the scrub-bar labels at 20px. Body is Libre Franklin. The captions are 500 weight at 15/18/19px with 1.72–1.75 leading and a 60ch maximum. The role line is 700 caps at 0.09em tracking, 13–16px, on a dark strip. Labels are 12–13px 600–700 caps at 0.08–0.1em. Buttons are 14px 700 caps.

3. Layout. Phone first, one 16px left rail. At ≥1100 the header is one broadcast frame, min-height 856px (900 minus the 44px live rail), padded 36px 56px, a flex column. Top left: the score bug (Pistons 108 | Opp 120 | FINAL −12). Top right: the mark at 52px as the channel bug, with "Thu 17 Dec / Aldie, VA 28°F clear" under it, right-aligned. The captions are absolutely placed at top 116px, right 56px, 560–600px wide, each line on its own #0A2E31 box (box-decoration-break: clone), with a small outlined "CC" label above. The lower third is pushed down with margin-top: auto: a 10px gold tab, then the cream bar holding the h1 (bar about 1210px wide, h1 bottom at about y=553), then the role strip indented 10px. The player bar bleeds full width in #0A2E31. Above the track, seven chapter labels (number in gold, title in cream) hang on 2px stems of 6, 36 and 66px at their years: 2008 = 0%, 2018 = 55.56%, 2020 = 66.67%, 2025 = 94.44%, 2026 = 100%. Labels near the right end are right-anchored. The track is 6px, filled gold, with dark tick gaps at the chapter years and a 20px gold playhead at the right end. The axis reads 2008 / 2018 / 2026. The control row has a 44px play box, "2026 / 2008" in italic, a Replay flag, then Work and About as 44px outlined buttons, which are the main nav. Below the fold, Chapters is a 4-column grid: Spaceman spans 2 columns with a 3.71:1 thumbnail, the others have 16:9 thumbnails, each with a year chip bottom right like a duration badge, and the title and type below. Then the callout band, full width in bgAlt, about 180px tall at 1440 (line left, two buttons right). Then the footer. Tablet (≥720): the frame flows in order (bug, lower third at 96px, captions under it, player bar without stem labels), and the chapter grid goes to 2 columns with Spaceman full width. At 360: everything stacks, the h1 sits on two lines, the scrub bar keeps ticks and axis without labels, the control row fits play, time, Work and About on one line, chapter cards are a 128px thumbnail beside the title, and the callout band is about 280px.

4. Component character. Square corners everywhere; the only round shape is the playhead dot. No shadows. Borders are 1px #2E7A7F inside dark plates and 1–2px #F2EBDD for buttons and section heads. Hover: outlined buttons fill #F7C548 with #0A2E31 ink; chapter titles and stem labels turn gold; thumbnails get a 3px gold outline offset 3px.

5. Signals. Lead: Pistons loss 108–120 (last_game 2026-12-17T00:00Z). It sets the form (a broadcast after the final), the score bug in its real numbers with the −12 margin in the FINAL tab, and the teal (the Pistons' throwback colour). Also used: weather, Aldie, VA 27.9°F clear, set as 28°F, and the date, Thursday 17 December, both under the channel bug.

## Rationale
Thursday, 17 December. The Pistons lost 108–120 last night. There's no holiday, and it's 28°F and clear in Aldie. The loss is the one signal that is plainly Doug's, so it decides the page. The morning after a loss you watch the tape. The page is that tape, paused on the final: a corner score bug reading 108, 120, FINAL, −12, and the network's mark in the opposite corner. The mark there is Doug's, in its original colours, since the white disc clears the teal easily.

Doug's name gets the treatment broadcasts give a person on screen. It sits in a cream lower-third bar with a gold tab, in Anybody black italic caps at 160px, with the role on a dark strip beneath. His statement appears word for word as closed captions, each line on its own dark box. The projects become what a replay has: chapters. On the scrub bar each one sits at its year, so the distance from Twittertale and Politweets to Spaceman is ten years of track, and FishSticks, 15th Club and dougmar.ch crowd the right end where the playhead stops. The Chapters grid below repeats them as thumbnails with year chips, coloured by type.

The teal is from the Pistons' late-90s uniforms, and it suits a cold, clear morning. It's flat with no grain, because a paused frame and broadcast graphics are flat. Type is one gothic family pairing, wide italic Anybody over Libre Franklin. The middle of the scale is in use throughout: score figures, chapter numbers, chapter titles and scrub-bar labels all sit between the 160px name and the 19px captions.
