import { css } from '../../../styled-system/css'

export const lbl = css({
  fontFamily: 'body',
  fontSize: '12px',
  fontWeight: 'bold',
  letterSpacing: '0.12em',
  textTransform: 'uppercase',
  lineHeight: '1.3',
})

export const shell = css({
  boxSizing: 'border-box',
  paddingInline: { base: '12px', md: '32px', xl: '48px' },
  maxWidth: '1440px',
  marginInline: 'auto',
  width: '100%',
})

export const shellTop = css({
  paddingTop: { base: '16px', md: '32px', xl: '40px' },
})

export const shellFoot = css({
  paddingBottom: { base: '56px', md: '72px', xl: '96px' },
})

export const ticketGrid = css({
  position: 'relative',
  display: 'grid',
  gridTemplateColumns: {
    base: 'minmax(0, 1fr)',
    md: 'minmax(0, 1fr) 240px',
    xl: 'minmax(0, 1fr) 340px',
  },
  color: 'fieldInk',
})

export const ticketBody = css({
  bg: 'field',
  color: 'fieldInk',
  position: 'relative',
  minWidth: '0',
  display: 'flex',
  flexDirection: 'column',
  paddingTop: { base: '22px', md: '32px', xl: '36px' },
  paddingBottom: { base: '24px', md: '32px', xl: '40px' },
  paddingInline: { base: '20px', md: '40px', xl: '56px' },
})

export const stripList = css({
  listStyle: 'none',
  bg: 'field',
  color: 'fieldInk',
})

export const stripItem = css({
  borderTopWidth: '2px',
  borderTopStyle: 'dashed',
  borderTopColor: 'fieldBorder',
  _first: { borderTopWidth: '0' },
})
