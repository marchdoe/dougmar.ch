# Signals Brief — 2027-01-01

## Hero Copy
Doug March

## Hero Rationale
It is New Year's Day and Doug's last name is a month, so the page is a 2027 wall calendar and his name is the heading of March. Seven projects fill the seven months from June to December, which finishes the year with nothing left over. Recent nights drew single objects or scenes, such as a gap chart, a rink, a crossword and an umbrella. This is a dated grid in turquoise, holiday red and white, and its first fold is three month sheets of different widths.

## Composition
columns: irregular-twelve
axis: horizontal
symmetry: right-weighted
hero_zone: edge-bound
density: dense
rhythm: syncopated
shell_posture: folded-into-hero
field_ratio: balanced
collapse: stack
hero_object: statement

## Composition Rationale
The months run in order, but they don't get equal space. March takes half the first row because it is Doug's name, June takes half the second because Spaceman is the founding work, and the other six projects share two even rows. The statement sits beside April and May, which run as one unbroken string of days with no gap between the months.

## Mobile
carrier: The January sheet in red beside February, then the March sheet with Doug's name as its heading, full width.
first_fold: January 2027 with New Year's Day and the big 1, February with Work and About, then the h1 "Doug March" at full width, the role, the March dates and the mark after the 31st.
order: January and February side by side, March with the name, role and mark, temperature and score band, statement, April and May, June Spaceman, July FishSticks, August 15th Club, September dougmar.ch, October TeeTurn, November Politweets, December Twittertale, callout, footer
hero_step_360: hero
nav_360: Work and About stacked at 52px in the February sheet, each a full-width target 50px tall.

## Chassis
bebas-plex

## Visual Specification
1. Color. One scheme that does not flip.
- Page ground `bg` #2FCFC5. It carries February, April, July, August, September and the statement.
- `surface` #FFFFFF: March, May, October, November, December.
- `accent` #C4122F with `accentText` #FFFFFF: the whole January sheet, the circled days, and the Sunday column on March, October, November and December.
- `field` #04191A with `fieldInk` #66DED5 and `fieldInkMuted` #9DEDE6: June (Spaceman) and the footer.
- `bgAlt` #C9F6F1: the callout.
- `text` #04191A. `textFaint` #0A4B49 for weekday letters. `borderStrong` #04191A for the 3px rules.
- All grounds are flat, with no grain and no pattern.

2. Typography. Bebas Neue for display, IBM Plex Sans for body.
- h1: the hero step, 160px at 1440 and about 85px at 360, on one line, line-height .78.
- Spaceman: 160px at 1440. The "1" of January 1 is also 160px. Other project titles are 100px at 1440, and all project titles are about 80px at 360.
- Work and About: 112px at 1440, 52px at 360.
- March dates: 56px at 1440, 32px at 360. June dates 32px. Other dates 24 to 26px at 1440.
- "New Year's Day": about 48px. Month names: 40px at 1440, 28px at 360.
- Signal figures: 40px.
- Role: Plex 600, 26px at 1440, 17px at 360.
- Statement: Plex 500, 22px at 1440 with 1.55 leading, 19px at 360.
- Type and year labels: Plex 600, 17px at 1440, 15px at 360. Signal captions 14px. Weekday letters 14px, 12px at 360.
- Titles keep Doug's spelling in the markup. Bebas Neue draws them as capitals.

3. Layout. Twelve columns at 1440, full bleed, no gutters. The sheets touch.
- Row one is about 646px tall. January spans columns 1 to 3, February 4 to 6, March 7 to 12. The h1 sits at the top of March, at x 760.
- The role is on its own line under the h1, then the March grid.
- The mark stands alone in the empty Saturday cell after March 31, 48px tall, about 400px below the name. At 360 it sits at the right end of that same last row. No name is set beside or under it.
- Work and About are at the foot of February. The temperature and the Red Wings score are at the foot of January.
- Row two: the statement and a continuous April to May run in columns 1 to 6, June (Spaceman) in columns 7 to 12.
- Row three: July, August, September. Row four: October, November, December. Each spans four columns.
- The callout is full width between December and the footer, about 180px tall at 1440 and 280px at 360.
- The footer holds "Ashburn, Virginia", Work, About and the email. It does not repeat the name.
- At 700px: January beside February, March full width, the statement beside April and May, June full width, then months in pairs.

4. Component character. Radius 0 on every sheet. The only rounds are the circled days: 36px, and 50px on June at 1440. Rules are 3px solid `borderStrong` between sheets. No shadows. Each project sheet is one link, and hover underlines its title. Work and About underline on hover. Focus is a 3px currentColor outline set inside the sheet.

5. Signals. The lead is the holiday: "New Year's Day" is printed in the first week of January beside an oversized 1, on the Friday, and it floods the sheet red. Also in January: 31.6°F, smoky haze, Aldie, Virginia, and the Red Wings' 3–5 loss on Thu 31 Dec. Every month is drawn with its real 2027 weekdays.

## Rationale
Today is January 1, and a holiday beats every other signal. The thing people do on New Year's Day is hang a new calendar. Doug's last name is one of the twelve months, and that made the choice. His name doesn't sit above the calendar as a title. It is the March heading, and his role, the dates and his mark fill out the sheet below it.

The rest of the words fit the year. January is today, in red, with the holiday printed in the first week and last night's 3–5 and this morning's 31.6°F at the foot. February holds the two links. The statement about closing the gap sits beside April and May, which run together with no gap between them. Then seven projects take the seven months left. Each one has a day circled for its year, so Spaceman is June 18 for 2018 and the two 2008 experiments are both on the 8th.

The colour is a printed wall calendar: turquoise, white and ink, with red where calendars use it, for the holiday and Sundays. The type is Bebas Neue for names and dates and IBM Plex Sans for anything you read as a sentence. The mark takes the empty cell after March 31, well away from the name, so it stands alone.
