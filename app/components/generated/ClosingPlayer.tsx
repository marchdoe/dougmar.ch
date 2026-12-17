import { css } from '../../../styled-system/css'
import { chapterList, yearSpan } from './chapters'
import { Controls } from './Controls'
import { Track } from './Track'

export function ClosingPlayer() {
  const { min, max } = yearSpan(chapterList())
  return (
    <nav
      aria-label="Pages"
      className={css({
        bg: 'surface',
        borderTop: '1px solid',
        borderTopColor: 'border',
        paddingTop: { base: '22px', md: '26px' },
        paddingBottom: { base: '16px', md: '18px' },
        paddingInline: { base: '16px', md: '32px', xl: '56px' },
      })}
    >
      <Track ticks={[]} />
      <Controls time={`${max} / ${min}`} />
    </nav>
  )
}
