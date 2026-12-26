import { css } from '../../../styled-system/css'
import { capabilities, education } from '../../content/timeline'
import { SectionHead, Snow } from './Snow'

const layout = css({
  display: 'grid',
  gridTemplateColumns: { base: 'minmax(0, 1fr)', xl: 'minmax(0, 7fr) minmax(0, 5fr)' },
  columnGap: '64px',
  rowGap: '56px',
})

const list = css({
  display: 'grid',
  gridTemplateColumns: { base: 'minmax(0, 1fr)', xl: 'repeat(2, minmax(0, 1fr))' },
  columnGap: '32px',
  margin: '0',
  marginTop: '20px',
  padding: '0',
  listStyle: 'none',
})

const item = css({
  paddingBlock: '10px',
  fontSize: '18px',
  lineHeight: '1.45',
  borderTop: '1px solid',
  borderTopColor: 'fieldBorder',
})

const school = css({
  margin: '0',
  marginTop: '20px',
  fontFamily: 'display',
  fontWeight: 'normal',
  fontSize: { base: '20px', xl: '24px' },
  lineHeight: '1.25',
})

const detail = css({ margin: '0', marginTop: '8px', fontSize: '18px', lineHeight: '1.45' })

const studies = [education.degree, education.concentration, education.years].filter(
  (line) => line !== ''
)

export function AboutSkills() {
  return (
    <Snow>
      <div className={layout}>
        <div>
          <SectionHead>Capabilities</SectionHead>
          <ul className={list}>
            {capabilities.map((capability) => (
              <li key={capability} className={item}>
                {capability}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <SectionHead>Education</SectionHead>
          <p className={school}>{education.school}</p>
          {studies.map((line) => (
            <p key={line} className={detail}>
              {line}
            </p>
          ))}
        </div>
      </div>
    </Snow>
  )
}
