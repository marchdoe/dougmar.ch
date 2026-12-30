import type { ReactNode } from 'react'
import { css } from '../../../styled-system/css'

// A face-off circle. The parent sets --ring (outer diameter, stroke included) and
// --ey (how far the corner marks sit from the middle).
export const ringClass = css({
  boxSizing: 'border-box',
  position: 'relative',
  flexShrink: '0',
  width: 'var(--ring)',
  height: 'var(--ring)',
  borderWidth: { base: '8px', sm: '14px', xl: '18px' },
  borderStyle: 'solid',
  borderColor: 'accent',
  borderRadius: 'full',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  textAlign: 'center',
  _before: {
    content: '""',
    boxSizing: 'border-box',
    position: 'absolute',
    top: '50%',
    left: { base: '-20px', sm: '-26px', xl: '-43px' },
    width: { base: '13px', xl: '26px' },
    height: { base: '26px', xl: '52px' },
    marginTop: { base: '-13px', xl: '-26px' },
    borderStyle: 'solid',
    borderColor: 'accent',
    borderTopWidth: { base: '5px', xl: '9px' },
    borderBottomWidth: { base: '5px', xl: '9px' },
    borderLeftWidth: '0px',
    borderRightWidth: '0px',
  },
  _after: {
    content: '""',
    boxSizing: 'border-box',
    position: 'absolute',
    top: '50%',
    right: { base: '-20px', sm: '-26px', xl: '-43px' },
    width: { base: '13px', xl: '26px' },
    height: { base: '26px', xl: '52px' },
    marginTop: { base: '-13px', xl: '-26px' },
    borderStyle: 'solid',
    borderColor: 'accent',
    borderTopWidth: { base: '5px', xl: '9px' },
    borderBottomWidth: { base: '5px', xl: '9px' },
    borderLeftWidth: '0px',
    borderRightWidth: '0px',
  },
})

const corners = [
  {
    id: 'top-left',
    className: css({
      boxSizing: 'border-box',
      position: 'absolute',
      width: { base: '26px', xl: '56px' },
      height: { base: '18px', xl: '34px' },
      borderStyle: 'solid',
      borderColor: 'accent',
      right: { base: 'calc(50% + 14px)', xl: 'calc(50% + 22px)' },
      bottom: 'calc(50% + var(--ey))',
      borderTopWidth: '0px',
      borderLeftWidth: '0px',
      borderRightWidth: { base: '4px', xl: '8px' },
      borderBottomWidth: { base: '4px', xl: '8px' },
    }),
  },
  {
    id: 'top-right',
    className: css({
      boxSizing: 'border-box',
      position: 'absolute',
      width: { base: '26px', xl: '56px' },
      height: { base: '18px', xl: '34px' },
      borderStyle: 'solid',
      borderColor: 'accent',
      left: { base: 'calc(50% + 14px)', xl: 'calc(50% + 22px)' },
      bottom: 'calc(50% + var(--ey))',
      borderTopWidth: '0px',
      borderRightWidth: '0px',
      borderLeftWidth: { base: '4px', xl: '8px' },
      borderBottomWidth: { base: '4px', xl: '8px' },
    }),
  },
  {
    id: 'bottom-left',
    className: css({
      boxSizing: 'border-box',
      position: 'absolute',
      width: { base: '26px', xl: '56px' },
      height: { base: '18px', xl: '34px' },
      borderStyle: 'solid',
      borderColor: 'accent',
      right: { base: 'calc(50% + 14px)', xl: 'calc(50% + 22px)' },
      top: 'calc(50% + var(--ey))',
      borderBottomWidth: '0px',
      borderLeftWidth: '0px',
      borderRightWidth: { base: '4px', xl: '8px' },
      borderTopWidth: { base: '4px', xl: '8px' },
    }),
  },
  {
    id: 'bottom-right',
    className: css({
      boxSizing: 'border-box',
      position: 'absolute',
      width: { base: '26px', xl: '56px' },
      height: { base: '18px', xl: '34px' },
      borderStyle: 'solid',
      borderColor: 'accent',
      left: { base: 'calc(50% + 14px)', xl: 'calc(50% + 22px)' },
      top: 'calc(50% + var(--ey))',
      borderBottomWidth: '0px',
      borderRightWidth: '0px',
      borderLeftWidth: { base: '4px', xl: '8px' },
      borderTopWidth: { base: '4px', xl: '8px' },
    }),
  },
]

export function RingMarks({ children }: { children: ReactNode }) {
  return (
    <>
      {corners.map((corner) => (
        <span key={corner.id} aria-hidden="true" className={corner.className} />
      ))}
      {children}
    </>
  )
}
