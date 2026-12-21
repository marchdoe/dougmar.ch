import { experiments, projects } from '../../content/projects'
import { Band } from './Band'
import { BallGrid } from './BallGrid'
import { Cabinet } from './Cabinet'
import { Shelf } from './Shelf'

export function TrophyCase() {
  const full = projects.filter((p) => p.depth === 'full')
  const years = projects.map((p) => p.year)
  const first = Math.min(...years)
  const last = Math.max(...years)
  return (
    <Band id="work-h" title="Work" note={`${projects.length} balls, ${first} to ${last}`}>
      <Cabinet>
        <Shelf label="Top shelf">
          <BallGrid items={full} />
        </Shelf>
        <Shelf label="Experiments">
          <BallGrid items={experiments} />
        </Shelf>
      </Cabinet>
    </Band>
  )
}
