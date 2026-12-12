import { css } from '../../../styled-system/css'
import { identity } from '../../content/about'
import { SheetNav, homeSheets } from './SheetNav'
import { label } from './styles'

const notes = css({
  position: 'relative',
  minWidth: '0px',
  bg: 'bg',
  color: 'text',
  gridColumn: { base: '1 / -1', md: '1 / 5', xl: '1 / 7' },
  gridRow: { xl: '4 / 6' },
  paddingTop: { base: '12px', md: '16px', xl: '20px' },
  paddingBottom: { base: '20px', md: '24px', xl: '28px' },
  paddingInline: { base: '14px', md: '20px', xl: '28px' },
})

const para = css({
  fontFamily: 'body',
  fontSize: { base: 'lede', xl: 'md' },
  lineHeight: '1.55',
  maxWidth: '62ch',
})

const num = css({
  fontFamily: 'display',
  fontWeight: 'bold',
  fontSize: 'sm',
  color: 'textMuted',
  marginRight: '6px',
})

const navPlace = css({
  gridColumn: { base: '1 / -1', md: '5 / 7', xl: '7 / 9' },
  gridRow: { xl: '4 / 6' },
})

export function HomeNotes() {
  return (
    <>
      <div className={notes}>
        <span className={label}>Notes</span>
        <p className={para}>
          <span className={num}>1.</span>
          {identity.statement}
        </p>
      </div>
      <SheetNav sheets={homeSheets} className={navPlace} />
    </>
  )
}
