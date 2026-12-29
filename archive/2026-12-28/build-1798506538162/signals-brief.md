# Signals Brief — 2026-12-28

## Hero Copy
Doug March

## Hero Rationale
No holiday today and no game to report, so the weather leads: 39.9°F, light drizzle and a 17.9 mph wind from the northwest. That is umbrella weather, and Doug plays golf, so the page is an eight-panel golf umbrella seen from above and tipped into the wind. One panel is Doug's and the other seven each carry a project, so the canopy is the whole index. None of the last fourteen nights used a radial shape cut into panels. None had a lilac ground.

## Composition
columns: irregular-twelve
axis: radial
symmetry: broken
hero_zone: center
density: measured
rhythm: syncopated
shell_posture: marginal
field_ratio: balanced
collapse: stack
hero_object: statement

## Composition Rationale
Everything hangs off one point, the hub, which sits up and left because that is where the wind comes from. The tilt makes the front panels long and the back ones short, so the name gets the most room. The round canopy leaves four free corners for the wind, the temperature and the nav, and the shaft carries the eye down to the statement.

## Mobile
carrier: The whole umbrella, redrawn taller, fits in the first fold with Doug's name on the front panel and all seven projects around the hub.
first_fold: "Doug March" on the front yellow panel with the role under it, all seven project panels, the mark at the hub, 39.9°F and light drizzle at top left, Work and About at top right.
order: temperature and nav row, canopy with the name and seven projects, statement beside the shaft, readings beside the handle, callout, footer
hero_step_360: hero
nav_360: Work and About side by side at 20px in the top right, each at least 44px square, on the same row as 39.9°F.

## Chassis
hanken-solo

## Visual Specification
**1. Color**
- Page ground `bg` #A89FEC, flat, with no texture. It is the same in both colour schemes.
- Callout band `bgAlt` #BDB6F3. `surface` #D2CDF8 is for the inner pages.
- Ink `text` #1C1446. Secondary ink `textMuted` #30256B, used on the reading labels.
- Canopy panels alternate `accent` #FFD02B with `accentText` #1C1446 type, and `field` #1C1446 with `fieldInk` #F5F3FE type.
- Doug's panel is yellow. Clockwise from it: Spaceman indigo, FishSticks yellow, 15th Club indigo, dougmar.ch yellow, TeeTurn indigo, Politweets yellow, Twittertale indigo.
- Rib tips and shaft are #1C1446. The handle is #FFD02B. Raindrops are #F5F3FE.
- Hairlines in the readings are `border` #6A5DC4.
- The footer is `field` #1C1446 with #F5F3FE and #D2CDF8 type.

**2. Typography**
- Hanken Grotesk throughout. The mockup uses 800 for display, 600 for the statement and labels, and 400 for metadata.
- h1: the hero step, 64px at 360 and 128px at 1440, on two lines ("Doug" over "March"). Leading is 0.9 and tracking is -0.045em.
- The two h1 lines are nudged sideways so the g clears the h below it. At 1440, "Doug" moves left 0.13em and "March" moves right 0.09em. At 360, "Doug" moves left 0.09em and "March" moves right 0.1em.
- From 700px up, size the h1 to the canopy's width (about 8.9% of it, minimum 64px) so it stays inside its panel on tablets.
- Panel titles at 1440: 48px on Spaceman, FishSticks, Politweets and Twittertale; 40px on 15th Club, dougmar.ch and TeeTurn. All are 20px at 360.
- Panel metadata (type, year): 17px at 1440, 13px at 360.
- Statement: 28px at 1440, 20px at tablet, 18px at 360, weight 600.
- 39.9°F: 80px at 1440, 28px at 360. 17.9 mph: 40px at 1440. Nav: 40px at 1440, 20px at 360.
- Role: 20px at 1440, 14px at 360, sentence case.

**3. Layout at 1440**
- The hero stage is 850px tall. The canopy is an SVG with viewBox 0 0 1440 850. It spans x 126 to 1348 and y 54 to 796.
- The hub is at (660, 256), up and left of centre, because the umbrella leans into the northwest wind.
- The h1 sits in the front panel, about y 445 to 660, with the role at about y 694.
- The four corners outside the canopy hold the rest. Top left: 17.9 mph and an arrow pointing southeast. Top right: Work over About. Bottom left: 39.9°F, light drizzle. Bottom right: raindrops and the shaft.
- The shaft leaves the front hem at x 860 and runs down and right behind the next section, ending in a yellow J handle at about (1107, 1215).
- The section below has the statement in a 760px column on the left and a 280px list of readings on the right. The shaft passes between them.
- `<SiteCallout />` goes directly under that section, full width and 180px tall. The footer follows.

**3b. Layout at 360 and tablet**
- At 360 the canopy is a second, taller SVG (viewBox 0 0 360 590) with the same panel order. The front panel is widened to hold the 64px name.
- From 700px the wide canopy takes over at 700px tall. From 1100px it is 850px tall.
- Panel labels are HTML links placed by percentage over the SVG. The SVG itself is decorative.

**4. Component character**
- No radius on any box, no shadows, no cards. The only curves are the canopy seams, the concave hems, the cap and the handle.
- Hover underlines the panel title or link, 0.08em thick.
- Each panel link is at least 48px tall.
- The mark sits on an #1C1446 cap at the hub (88px at 1440, 64px at 360), with its white disc centred on the point where the seams meet.

**5. Signals**
- Weather leads. The northwest wind sets which way the canopy tips and where the arrow points. The drizzle gives the drops off the rib tips and the overcast lilac.
- 39.9°F and "Light drizzle" are in the first fold at both widths. 17.9 mph is in the first fold from 700px up. At 360 it appears in the callout only.
- The readings list carries the date, Aldie, Virginia, feels like 30.7°F and humidity 92%.
- No other signals appear.

## Rationale
Today is a plain Monday between holidays with nothing on the scoreboard. What it does have is weather: 39.9°F, light drizzle and a 17.9 mph northwest wind that makes it feel like 30.7. Weather like that calls for one object, and for a golfer it is a big one with eight panels.

Eight panels suit the words exactly. Doug takes the panel nearest the reader, and his seven projects go around clockwise in the order he lists them. The wind decides the drawing. The hub leans northwest, the front panels stretch and the back ones shorten, and the arrow in the corner shows why. His mark already looks like a target seen from above, so it becomes the cap where the seams meet.

The colour is a lilac overcast with raincoat yellow and deep indigo against it, a bright thing carried through a grey day. The shaft runs out from under the canopy, past the statement, and ends in a yellow handle, so the umbrella continues below the first fold. On a phone the canopy is redrawn taller, and the name and every project are on screen before anyone scrolls.
