import type { ReactNode } from 'react'
import { css } from '../../../styled-system/css'

// Pole #968A86 (ash.400) has no semantic token; textFaint (ash.300) is the nearest.
const pole = css({
  height: '6px',
  bg: 'textFaint',
  marginInline: '-6px',
  borderRadius: 'sm',
  flex: 'none',
})

const nameHang = css({
  position: 'relative',
  display: 'flex',
  flexDirection: 'column',
  paddingTop: { base: '18px', md: '26px', xl: '34px' },
  flex: { md: '0 0 46%', xl: '0 0 470px' },
  _before: {
    content: '""',
    position: 'absolute',
    top: '0',
    left: '14%',
    width: '2px',
    height: { base: '18px', md: '26px', xl: '34px' },
    bg: 'borderStrong',
  },
  _after: {
    content: '""',
    position: 'absolute',
    top: '0',
    right: '14%',
    width: '2px',
    height: { base: '18px', md: '26px', xl: '34px' },
    bg: 'borderStrong',
  },
})

const caseHang = css({
  position: 'relative',
  display: 'flex',
  flexDirection: 'column',
  paddingTop: { base: '18px', md: '26px', xl: '34px' },
  flex: { md: '0 0 70%', xl: '0 0 760px' },
  _before: {
    content: '""',
    position: 'absolute',
    top: '0',
    left: '14%',
    width: '2px',
    height: { base: '18px', md: '26px', xl: '34px' },
    bg: 'borderStrong',
  },
  _after: {
    content: '""',
    position: 'absolute',
    top: '0',
    right: '14%',
    width: '2px',
    height: { base: '18px', md: '26px', xl: '34px' },
    bg: 'borderStrong',
  },
})

export function WideHang({ children, wide }: { children: ReactNode; wide?: boolean }) {
  return (
    <div className={wide ? caseHang : nameHang}>
      <div className={pole} />
      {children}
    </div>
  )
}
