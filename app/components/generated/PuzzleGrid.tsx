import type { CSSProperties } from 'react'
import { css } from '../../../styled-system/css'

const COLS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L']

const ROWS = [
  { id: '1', letters: 'TWITTERTALEQ', mask: '111111111110' },
  { id: '2', letters: 'ZRBFNV1LOAYP', mask: '000100100001' },
  { id: '3', letters: 'GDMIKH5XEPDO', mask: '010100100001' },
  { id: '4', letters: 'JOWSURTCIFYL', mask: '010100100001' },
  { id: '5', letters: 'RUNHBOHEVGLI', mask: '010100100001' },
  { id: '6', letters: 'MGASPACEMANT', mask: '010111111111' },
  { id: '7', letters: 'YMKTXHLQDSUW', mask: '010100100001' },
  { id: '8', letters: 'PAWIJCUZIOKE', mask: '010100100001' },
  { id: '9', letters: 'LRRCNABGVBKE', mask: '010100100001' },
  { id: '10', letters: 'MCYKXPHDQJST', mask: '010100000001' },
  { id: '11', letters: 'UHWSCFIOZELS', mask: '010100000001' },
  { id: '12', letters: 'ARNGTEETURNV', mask: '000011111110' },
]

const PILLS = [
  { r: '2', c: '2 / span 11' },
  { r: '7', c: '5 / span 8' },
  { r: '13', c: '6 / span 7' },
  { r: '3 / span 10', c: '5' },
  { r: '3 / span 8', c: '8' },
  { r: '4 / span 9', c: '3' },
  { r: '3 / span 10', c: '13' },
]

const cols = css({
  display: 'grid',
  gridTemplateColumns: {
    base: '18px repeat(12, minmax(0, 1fr))',
    md: '24px repeat(12, minmax(0, 1fr))',
  },
})
const lab = css({
  fontSize: { base: '12px', xl: '13px' },
  fontWeight: 'semibold',
  color: 'textFaint',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
})
const head = css({ height: { base: '20px', md: '24px' } })
const cellBase = {
  aspectRatio: '1 / 1',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontSize: { base: '14px', sm: '15px', md: '19px', xl: '22px' },
  lineHeight: '1',
  position: 'relative',
  zIndex: '1',
} as const
const plain = css(cellBase, { fontWeight: 'medium', color: 'border' })
const found = css(cellBase, { fontWeight: 'bold', color: 'text' })
const pill = css({
  borderStyle: 'solid',
  borderWidth: { base: '2px', md: '3px' },
  borderColor: 'accent',
  borderRadius: 'full',
  margin: { base: '1px', md: '2px', xl: '3px' },
  gridRow: 'var(--pr)',
  gridColumn: 'var(--pc)',
})

export function PuzzleGrid() {
  return (
    <div className={css({ position: 'relative' })}>
      <div className={cols} aria-hidden="true">
        <span className={head} />
        {COLS.map((c) => (
          <span key={c} className={`${lab} ${head}`}>
            {c}
          </span>
        ))}
        {ROWS.flatMap((row) => [
          <span key={`l${row.id}`} className={lab}>
            {row.id}
          </span>,
          ...COLS.map((c, i) => (
            <span key={`${row.id}${c}`} className={row.mask[i] === '1' ? found : plain}>
              {row.letters[i]}
            </span>
          )),
        ])}
      </div>
      <div
        aria-hidden="true"
        className={css({
          position: 'absolute',
          inset: '0',
          display: 'grid',
          pointerEvents: 'none',
          gridTemplateColumns: {
            base: '18px repeat(12, minmax(0, 1fr))',
            md: '24px repeat(12, minmax(0, 1fr))',
          },
          gridTemplateRows: {
            base: '20px repeat(12, minmax(0, 1fr))',
            md: '24px repeat(12, minmax(0, 1fr))',
          },
        })}
      >
        {PILLS.map((p) => (
          <span
            key={`${p.r}-${p.c}`}
            className={pill}
            style={{ '--pr': p.r, '--pc': p.c } as CSSProperties}
          />
        ))}
      </div>
    </div>
  )
}
