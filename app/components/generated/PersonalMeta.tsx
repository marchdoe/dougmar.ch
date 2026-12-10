import { css } from '../../../styled-system/css'
import { personal } from '../../content/about'
import { SectionLabel } from './SectionLabel'

const lines = [
  { label: 'Holes in one', value: String(personal.holesInOne) },
  { label: 'Sport', value: personal.sport },
  { label: 'Teams', value: personal.teams.join(', ') },
  { label: 'Current focus', value: personal.currentFocus },
].filter((line) => line.value !== '')

export function PersonalMeta() {
  return (
    <section>
      <SectionLabel>Off the clock</SectionLabel>
      <div className={css({ display: 'flex', flexDirection: 'column', gap: '10px' })}>
        {lines.map((line) => (
          <div
            key={line.label}
            className={css({
              fontSize: '14px',
              lineHeight: '1.5',
              color: 'textMuted',
              maxWidth: '50ch',
            })}
          >
            <span className={css({ color: 'text', fontWeight: 'bold' })}>{line.label}: </span>
            {line.value}
          </div>
        ))}
      </div>
    </section>
  )
}
