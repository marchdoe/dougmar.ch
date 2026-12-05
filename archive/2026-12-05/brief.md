# 2026-12-05

**Design Brief:** Fuchsia scoreboard broadsheet, three bays on bone, one flooded leader and a stroke between first and third.

## Signals

### Weather
**Location:** Aldie, Virginia
**Conditions:** Overcast
**Feel:** undefined

## Claude's Rationale

The phrase is a fact off a live leaderboard: Scheffler at −15, two men one back at −14, "One shot covers the top three." It is Doug reading a board, concrete and numbered, not a design slogan the last two weeks already wore out. Because the idea is three near-level competitors separated by a stroke, the composition is three equal bays on a horizontal axis, with the leader's bay left-weighted and flooded so "one clear" is visible in color and position before you read a word. The object is the figure, not a statement line, because the score is the news; the phrase drops to a nameplate over the top.

Those blocky scores need a face built like a jersey numeral, so the chassis is Unbounded with Figtree, a wide geometric display that reads as a modern scoreboard and has not shipped recently. The nameplate sets justified across the full board width, the one alignment the type mandate left open and the right one for a two-line broadsheet nameplate flush to both margins. The entrance is none and the ground is static because a scoreboard poster should arrive fully formed; sections below the fold rise in to keep the page from feeling frozen.

The palette is one committed fuchsia on a warm bone field. Green was the expected golf color and the forbidden-overused one, so 322° lands 150° off the recent greens and reads as the heat of a close finish. Light-ground avoids all three explicitly-flagged formulas (drench, dark-void, duotone), keeps the fuchsia from going garish at full drench, and lets the single flooded leader column do the work of "one clear" against a quiet field. The corner header carries a stacked-md lockup, the one lockup not in the recent avoid list, with a numbered nav that rhymes with a board full of numbers.

## Files Changed

- elements/preset.ts
- app/components/Layout.tsx
- app/components/Sidebar.tsx
- app/components/generated/Colophon.tsx
- app/components/generated/Reveal.tsx
- app/components/generated/SectionLabel.tsx
- app/components/generated/ScoreHero.tsx
- app/components/generated/InTheHunt.tsx
- app/components/generated/SignalStrip.tsx
- app/components/generated/FeaturedCard.tsx
- app/components/generated/WorkList.tsx
- app/components/generated/WorkIndex.tsx
- app/components/generated/AboutBand.tsx
- app/components/generated/TimelineList.tsx
- app/components/generated/CapabilityList.tsx
- app/components/generated/EducationIndex.tsx
- app/components/generated/PersonalStrip.tsx
- app/components/generated/CaseHero.tsx
- app/components/generated/CaseLinks.tsx
- app/components/generated/CaseBody.tsx
- app/components/generated/CaseMissing.tsx
- app/routes/index.tsx
- app/routes/about.tsx
- app/routes/work.$slug.tsx
- app/routes/og.tsx
