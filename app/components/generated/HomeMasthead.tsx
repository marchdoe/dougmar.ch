import { css } from '../../../styled-system/css'
import { identity } from '../../content/about'
import { BrandLockup } from '../BrandLockup'
import { cell, fieldCell, label, labelOnField, markLink, stacked, value } from './styles'

const logoPlace = css({
  minHeight: { base: '112px', xl: '150px' },
  gridColumn: { md: '5 / 7', xl: '9 / 11' },
  gridRow: { md: '1 / 2' },
})

const datePlace = css({
  gridColumn: { md: '5 / 7', xl: '11 / 13' },
  gridRow: { md: '2 / 3', xl: '1 / 2' },
})

const titleCell = css({
  position: 'relative',
  minWidth: '0px',
  bg: 'field',
  color: 'fieldInk',
  gridColumn: { base: '1 / -1', md: '1 / 5', xl: '1 / 9' },
  gridRow: { md: '1 / 3', xl: '1 / 4' },
  minHeight: { base: '236px', md: '380px', xl: '0px' },
  paddingTop: { base: '12px', md: '16px', xl: '18px' },
  paddingBottom: { base: '18px', md: '22px', xl: '28px' },
  paddingInline: { base: '14px', md: '20px', xl: '28px' },
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-between',
})

const tags = css({ display: 'flex', justifyContent: 'space-between', gap: '12px' })

const heading = css({
  fontFamily: 'display',
  textStyle: 'hero',
  fontStyle: 'italic',
  lineHeight: '0.88',
  letterSpacing: 'tight',
  color: 'fieldInk',
  textAlign: 'left',
  marginTop: { base: '28px', xl: '0px' },
})

const word = css({ display: 'block' })
const dateVal = css({ fontSize: 'lg', letterSpacing: 'tight' })
const sub = css({ fontFamily: 'body', fontSize: 'sm', color: 'textMuted', marginTop: '6px' })

export function HomeMasthead() {
  const words = identity.name.split(' ')
  return (
    <>
      <div className={`${fieldCell} ${stacked} ${logoPlace}`}>
        <span className={labelOnField}>Mark</span>
        <a href="/" aria-label="Home" className={markLink}>
          <BrandLockup variant="mark-only-md" mode="original" />
        </a>
      </div>
      <div className={`${cell} ${stacked} ${datePlace}`}>
        <span className={label}>Date</span>
        <div>
          <div className={`${value} ${dateVal}`}>12 Dec 2026</div>
          <div className={sub}>Saturday</div>
        </div>
      </div>
      <div className={titleCell}>
        <div className={tags}>
          <span className={labelOnField}>Title</span>
          <span className={labelOnField}>Sheet 1 of 3</span>
        </div>
        <h1 className={heading}>
          {words.map((w) => (
            <span key={w} className={word}>
              {w}
            </span>
          ))}
        </h1>
      </div>
    </>
  )
}
