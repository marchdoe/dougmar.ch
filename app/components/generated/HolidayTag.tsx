import { css } from '../../../styled-system/css'

/* border-box keeps the 460px width inclusive of the tag's own padding. */
const tag = css({
  boxSizing: 'border-box',
  position: { base: 'relative', xl: 'absolute' },
  zIndex: '3',
  justifySelf: 'end',
  marginTop: { base: '14px', md: '24px', xl: '0px' },
  marginBottom: { base: '18px', md: '26px', xl: '0px' },
  marginRight: { base: 'var(--rail)', xl: '0px' },
  right: { xl: 'var(--rail)' },
  top: { xl: '44px' },
  width: { xl: 'min(460px, 32vw)' },
  paddingTop: { base: '9px', md: '12px', xl: '20px' },
  paddingRight: { base: '14px', md: '20px', xl: '28px' },
  paddingBottom: { base: '10px', md: '14px', xl: '22px' },
  paddingLeft: { base: '32px', md: '40px', xl: '60px' },
  bg: 'field',
  color: 'fieldInk',
  clipPath: {
    base: 'polygon(16px 0, 100% 0, 100% 100%, 16px 100%, 0 calc(100% - 16px), 0 16px)',
    xl: 'polygon(32px 0, 100% 0, 100% 100%, 32px 100%, 0 calc(100% - 32px), 0 32px)',
  },
  _before: {
    content: '""',
    position: 'absolute',
    left: { base: '11px', xl: '22px' },
    top: '50%',
    width: { base: '10px', xl: '18px' },
    height: { base: '10px', xl: '18px' },
    marginTop: { base: '-5px', xl: '-9px' },
    borderRadius: '50%',
    bg: 'bg',
  },
})

const day = css({
  display: 'block',
  fontFamily: 'display',
  fontWeight: 'bold',
  fontSize: { base: '20px', md: '28px', xl: 'clamp(46px, 3.9vw, 56px)' },
  lineHeight: { base: '1.2', xl: '1.1' },
  letterSpacing: { base: '-0.015em', xl: '-0.045em' },
  color: 'accent',
})

const signals = css({
  display: 'flex',
  gap: { base: '10px', xl: '0px' },
  justifyContent: { xl: 'space-between' },
  marginTop: { xl: '14px' },
  paddingTop: { xl: '12px' },
  borderTopWidth: { base: '0px', xl: '2px' },
  borderTopStyle: 'solid',
  borderTopColor: 'fieldBorder',
  fontSize: { base: '13px', md: '15px', xl: '18px' },
  lineHeight: '1.3',
  fontWeight: '600',
})

export function HolidayTag() {
  return (
    <div className={tag}>
      <b className={day}>Christmas</b>
      <div className={signals}>
        <span>Fri 25 Dec 2026</span>
        <span>29.5°F, clear</span>
      </div>
    </div>
  )
}
