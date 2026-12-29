import { css, cx } from '../../../styled-system/css'
import { type Place, Word, placed, spot } from './Word'

const caption = css({
  margin: '0',
  fontSize: { base: '14px', sm: '12px', lg: '15px' },
  lineHeight: '1.35',
  fontWeight: '500',
  color: 'textMuted',
  whiteSpace: 'nowrap',
})

function Caption({ at, text }: { at: Place; text: string }) {
  return (
    <p className={cx(placed, caption)} style={spot(at)}>
      {text}
    </p>
  )
}

export function Scores() {
  return (
    <>
      <Word text="RedWings" tone="wings" at={{ mx: 0, my: 6, x: 0, y: 0 }} />
      <Word text="6-2" tone="wings" at={{ mx: 5, my: 8, x: 9, y: 0 }} />
      <Caption text="Won Monday, NHL" at={{ mx: 5, my: 9.1, x: 9, y: 1.12 }} />
      <Word text="Lions" tone="lions" at={{ mx: 0, my: 11, x: 4, y: 7 }} />
      <Word text="17-10" tone="lions" at={{ mx: 0, my: 13, x: 10, y: 7 }} />
      <Caption text="Won Monday, NFL" at={{ mx: 0, my: 12.25, x: 10, y: 8.12 }} />
    </>
  )
}
