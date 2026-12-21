import { css } from '../../../styled-system/css'
import { capabilities } from '../../content/timeline'
import { Band } from './Band'
import { Cabinet } from './Cabinet'
import { EducationCells } from './EducationCells'
import { PersonalBalls } from './PersonalBalls'
import { Shelf } from './Shelf'

const chips = css({ display: 'flex', flexWrap: 'wrap', gap: '10px', listStyle: 'none' })
const chip = css({
  fontSize: '14px',
  fontWeight: '600',
  letterSpacing: '0.08em',
  textTransform: 'uppercase',
  color: 'text',
  bg: 'bg',
  border: '2px solid',
  borderColor: 'borderStrong',
  paddingBlock: '8px',
  paddingInline: '12px',
})

export function AboutShelves() {
  return (
    <Band id="shelf-h" title="Shelf" note={`${capabilities.length} capabilities`}>
      <Cabinet>
        <Shelf label="Capabilities">
          <ul className={chips}>
            {capabilities.map((c) => (
              <li key={c} className={chip}>
                {c}
              </li>
            ))}
          </ul>
        </Shelf>
        <Shelf label="Education">
          <EducationCells />
        </Shelf>
        <Shelf label="Personal">
          <PersonalBalls />
        </Shelf>
      </Cabinet>
    </Band>
  )
}
