import { css } from '../../../styled-system/css'
import { personal } from '../../content/about'
import { SectionHead, Snow } from './Snow'

const figures = [
  { value: personal.holesInOne, label: 'holes in one', detail: personal.sport },
  { value: personal.teams.length, label: 'teams', detail: personal.teams.join(', ') },
]

const layout = css({
  display: 'grid',
  gridTemplateColumns: {
    base: 'minmax(0, 1fr)',
    xl: 'minmax(0, 1fr) minmax(0, 1fr) minmax(0, 1.4fr)',
  },
  columnGap: '64px',
  rowGap: '40px',
  paddingTop: { base: '32px', xl: '40px' },
  borderTop: '3px solid',
  borderTopColor: 'fieldInk',
})

const number = css({
  display: 'block',
  fontFamily: 'display',
  fontWeight: 'normal',
  fontSize: { base: '88px', xl: '128px' },
  lineHeight: '0.9',
})

const label = css({
  display: 'block',
  marginTop: '12px',
  fontFamily: 'display',
  fontWeight: 'normal',
  fontSize: '24px',
  lineHeight: '1.2',
})

const detail = css({
  margin: '0',
  marginTop: '8px',
  maxWidth: '50ch',
  fontSize: '18px',
  lineHeight: '1.55',
  color: 'fieldInkMuted',
})

export function PersonalFacts() {
  return (
    <Snow>
      <div className={layout}>
        {figures.map((figure) => (
          <div key={figure.label}>
            <span className={number}>{figure.value}</span>
            <span className={label}>{figure.label}</span>
            <p className={detail}>{figure.detail}</p>
          </div>
        ))}
        <div>
          <SectionHead>Current focus</SectionHead>
          <p className={detail}>{personal.currentFocus}</p>
        </div>
      </div>
    </Snow>
  )
}
