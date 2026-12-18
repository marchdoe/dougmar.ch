import { css } from '../../../styled-system/css'
import { personal } from '../../content/about'
import { lbl } from './styles'

const facts = [
  { label: 'Holes in one', value: String(personal.holesInOne), big: true },
  { label: 'Plays', value: personal.sport, big: false },
  { label: 'Teams', value: personal.teams.join(' / '), big: false },
  { label: 'Current focus', value: personal.currentFocus, big: false },
]

const bigClass = css({
  fontFamily: 'display',
  fontSize: { base: '72px', md: '96px' },
  lineHeight: '0.82',
  color: 'accentAlt',
  fontVariantNumeric: 'lining-nums',
})
const valueClass = css({
  fontFamily: 'display',
  fontSize: '20px',
  lineHeight: '1.15',
  color: 'fieldInk',
})

export function AboutFacts() {
  return (
    <div
      className={css({
        display: 'grid',
        gridTemplateColumns: { base: 'minmax(0, 1fr) minmax(0, 1fr)', md: 'minmax(0, 1fr)' },
        gap: '16px',
      })}
    >
      {facts.map((fact) => (
        <div
          key={fact.label}
          className={css({ display: 'flex', flexDirection: 'column', gap: '6px', minWidth: '0' })}
        >
          <span className={lbl}>
            <span className={css({ color: 'fieldInkMuted' })}>{fact.label}</span>
          </span>
          <span className={fact.big ? bigClass : valueClass}>{fact.value}</span>
        </div>
      ))}
    </div>
  )
}
