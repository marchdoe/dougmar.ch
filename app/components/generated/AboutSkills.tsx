import { css } from '../../../styled-system/css'
import { capabilities, education } from '../../content/timeline'
import { HangingSection } from './HangingSection'

// On the phone these sections run the full page width, with 20px margins.
const grid = css({
  display: 'grid',
  gridTemplateColumns: { base: 'minmax(0, 1fr)', xl: 'minmax(0, 2fr) minmax(0, 1fr)' },
  '& section': {
    paddingLeft: { mdDown: '20px' },
    marginRight: { mdDown: '20px' },
  },
})

const list = css({
  listStyle: 'none',
  marginTop: '0px',
  marginBottom: '0px',
  paddingLeft: '0px',
  display: 'grid',
  gridTemplateColumns: { base: 'minmax(0, 1fr)', md: 'repeat(2, minmax(0, 1fr))' },
  columnGap: '24px',
  rowGap: '8px',
  fontSize: '16px',
  lineHeight: '24px',
  fontWeight: 'bold',
})

const school = css({
  fontFamily: 'display',
  fontWeight: 'bold',
  fontSize: { base: '18px', md: '22px' },
  lineHeight: { base: '25px', md: '30px' },
})

const detail = css({ fontSize: '16px', lineHeight: '24px', color: 'textMuted' })

export function AboutSkills() {
  const details = [education.degree, education.concentration, education.years].filter(Boolean)
  return (
    <div className={grid}>
      <HangingSection title="Capabilities">
        <ul className={list}>
          {capabilities.map((capability) => (
            <li key={capability}>{capability}</li>
          ))}
        </ul>
      </HangingSection>
      <div className={css({ '& > section': { paddingLeft: { xl: '0px' } } })}>
        <HangingSection title="Education">
          <div className={school}>{education.school}</div>
          {details.map((line) => (
            <div key={line} className={detail}>
              {line}
            </div>
          ))}
        </HangingSection>
      </div>
    </div>
  )
}
