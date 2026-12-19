import { CaseRail } from './CaseRail'
import { DiscInterior } from './Discs'
import { InteriorHero } from './InteriorHero'
import { interiorLinks, TopBar } from './TopBar'
import { TrackLabel } from './TrackLabel'
import type { Track } from './tracks'

export function WorkHero({ track }: { track: Track }) {
  return (
    <InteriorHero
      top={<TopBar label={track.no} links={interiorLinks} />}
      record={
        <DiscInterior>
          <TrackLabel track={track} />
        </DiscInterior>
      }
      rail={<CaseRail track={track} />}
    />
  )
}
