import { css } from '../../../styled-system/css'

// Non-breaking spaces keep the middle dot glued to both neighbours,
// so a wrapped line never opens or closes on the separator.
export const DOT = '\u00A0·\u00A0'

export const capClass = css({
  fontFamily: 'body',
  fontSize: '13px',
  fontWeight: '700',
  letterSpacing: '0.09em',
  textTransform: 'uppercase',
  lineHeight: '1.3',
})

export const h2Class = css({
  fontFamily: 'display',
  fontWeight: '800',
  fontSize: { base: '36px', xl: '48px' },
  lineHeight: '1',
  letterSpacing: '-0.025em',
})

export const sectionClass = css({
  borderTop: '3px solid',
  borderTopColor: 'borderStrong',
  paddingInline: { base: '16px', md: '32px', xl: '64px' },
  paddingBlock: { base: '40px', md: '56px', xl: '96px' },
  display: 'grid',
  gridTemplateColumns: { base: 'minmax(0, 1fr)', xl: '360px minmax(0, 1fr)' },
  columnGap: '64px',
  rowGap: { base: '24px', xl: '0' },
})
