import { css } from '../../../styled-system/css'

const strip = css({
  display: 'flex',
  flexWrap: 'wrap',
  justifyContent: 'space-between',
  rowGap: '2px',
  columnGap: '16px',
  fontSize: '12px',
  fontWeight: '600',
  letterSpacing: '0.1em',
  textTransform: 'uppercase',
  color: 'textMuted',
  paddingInline: { base: '4px', md: '0' },
  paddingBottom: { base: '12px', md: '16px', xl: '10px' },
})

const lead = css({ color: 'accent', fontWeight: '700', marginRight: '8px' })
const scoresWideHidden = css({ display: { base: 'inline', xl: 'none' } })
const scoresShown = css({ display: 'inline' })

export function TagStrip({ hideScoresWide }: { hideScoresWide?: boolean }) {
  return (
    <div className={strip}>
      <span>
        <b className={lead}>Game ball</b>Monday, Dec. 21, 2026
      </span>
      <span className={hideScoresWide ? scoresWideHidden : scoresShown}>
        Red Wings 4–1 W · Pistons 115–118 L
      </span>
    </div>
  )
}
