import { css } from '../../../styled-system/css'
import { timeline } from '../../content/timeline'
import { SectionHead } from './SectionHead'
import { TimelineRow } from './TimelineRow'

export function TimelineTable() {
  return (
    <section aria-labelledby="exp-h" className={css({ marginTop: { base: '56px', xl: '72px' } })}>
      <SectionHead id="exp-h" title="Experience" note={`${timeline.length} roles`} />
      <ol className={css({ listStyle: 'none', margin: '0px', padding: '0px' })}>
        {timeline.map((e) => (
          <TimelineRow key={`${e.year}-${e.role}-${e.company}`} entry={e} />
        ))}
      </ol>
    </section>
  )
}
