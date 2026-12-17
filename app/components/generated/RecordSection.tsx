import { css } from '../../../styled-system/css'
import { personal } from '../../content/about'
import { education } from '../../content/timeline'
import { SectionHead } from './SectionHead'
import { StatPanel } from './StatPanel'

export function RecordSection() {
  const schooling = [
    { label: 'School', value: education.school },
    { label: 'Degree', value: education.degree },
    { label: 'Concentration', value: education.concentration },
    { label: 'Years', value: education.years },
  ]
  const offClock = [
    { label: 'Holes in one', value: String(personal.holesInOne) },
    { label: 'Sport', value: personal.sport },
    { label: 'Teams', value: personal.teams.join(', ') },
    { label: 'Current focus', value: personal.currentFocus },
  ]
  return (
    <section
      aria-labelledby="record-head"
      className={css({
        bg: 'bg',
        color: 'text',
        paddingInline: { base: '16px', md: '32px', xl: '56px' },
        paddingBottom: { base: '48px', md: '72px' },
      })}
    >
      <SectionHead id="record-head" title="Record" note="Education and off the clock" />
      <div
        className={css({
          display: 'grid',
          gridTemplateColumns: { base: 'minmax(0, 1fr)', lg: 'repeat(2, minmax(0, 1fr))' },
          gap: '24px',
        })}
      >
        <StatPanel title="Education" rows={schooling} />
        <StatPanel title="Off the clock" rows={offClock} />
      </div>
    </section>
  )
}
