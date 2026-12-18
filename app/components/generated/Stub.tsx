import type { ReactNode } from 'react'
import { css, cx } from '../../../styled-system/css'

const frame = css({
  order: { base: '-1', md: '0' },
  position: 'relative',
  bg: 'field',
  color: 'fieldInk',
  minWidth: '0',
  paddingTop: { base: '16px', md: '28px' },
  paddingBottom: { base: '18px', md: '28px' },
  paddingInline: { base: '20px', md: '24px' },
  borderBottomWidth: { base: '2px', md: '0' },
  borderBottomStyle: 'dashed',
  borderBottomColor: 'fieldBorder',
  borderLeftWidth: { base: '0', md: '2px' },
  borderLeftStyle: 'dashed',
  borderLeftColor: 'fieldBorder',
})

const tilted = css({
  paddingTop: { xl: '36px' },
  paddingBottom: { xl: '32px' },
  paddingInline: { xl: '32px' },
  borderLeftWidth: { xl: '0' },
  transform: { xl: 'translate(20px, 14px) rotate(1.8deg)' },
  transformOrigin: '0 0',
})

const notch = css({
  position: 'absolute',
  width: '24px',
  height: '24px',
  borderRadius: 'full',
  bg: 'bg',
})
const n1 = css({
  left: { base: '-12px', md: '-13px' },
  bottom: { base: '-13px', md: 'auto' },
  top: { md: '-12px' },
})
const n2 = css({
  right: { base: '-12px', md: 'auto' },
  bottom: { base: '-13px', md: '-12px' },
  left: { md: '-13px' },
})
const hideXl = css({ display: { xl: 'none' } })

export function Stub({ children, tilt }: { children: ReactNode; tilt?: boolean }) {
  const notchClass = tilt ? cx(notch, hideXl) : notch
  return (
    <div className={tilt ? cx(frame, tilted) : frame}>
      {children}
      <span aria-hidden="true" className={cx(notchClass, n1)} />
      <span aria-hidden="true" className={cx(notchClass, n2)} />
    </div>
  )
}
