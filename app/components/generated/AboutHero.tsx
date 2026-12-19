import { education, timeline } from '../../content/timeline'
import { personal } from '../../content/about'
import { DiscInterior } from './Discs'
import { InteriorHero } from './InteriorHero'
import { LabelA } from './LabelA'
import { RailList } from './RailList'
import { Score } from './Score'
import { interiorLinks, TopBar } from './TopBar'

function creditFacts() {
  return [
    { label: 'Education', value: education.school },
    {
      label: 'Degree',
      value: [education.degree, education.concentration].filter((part) => part !== '').join(', '),
    },
    { label: 'Years', value: education.years },
    { label: 'Holes in one', value: String(personal.holesInOne) },
    { label: 'Sport', value: personal.sport },
    { label: 'Teams', value: personal.teams.join(', ') },
    { label: 'Current focus', value: personal.currentFocus },
  ]
}

export function AboutHero() {
  return (
    <InteriorHero
      top={<TopBar label="About" links={interiorLinks} />}
      record={
        <DiscInterior>
          <LabelA midLeft="Side A" midRight="45 rpm">
            <Score tone="a" label="Tracks" value={String(timeline.length)} />
          </LabelA>
        </DiscInterior>
      }
      rail={<RailList facts={creditFacts()} />}
    />
  )
}
