import { css } from '../../../styled-system/css'
import { education } from '../../content/timeline'
import { SheetRow } from './SheetRow'

const school = css({ fontSize: '22px', lineHeight: '1.4', fontWeight: '600' })
const line = css({ fontSize: '18px', lineHeight: '1.55' })

export function EducationSheet() {
  const lines = [education.degree, education.concentration, education.years].filter(Boolean)
  return (
    <SheetRow head="Education" ground="surface">
      <div className={school}>{education.school}</div>
      {lines.map((text) => (
        <div key={text} className={line}>
          {text}
        </div>
      ))}
    </SheetRow>
  )
}
