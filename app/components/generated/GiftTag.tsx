import type { ReactNode } from 'react'
import { css } from '../../../styled-system/css'

const tag = css({
  position: 'relative',
  alignSelf: 'start',
  minWidth: '0px',
  height: '100%',
  paddingTop: { base: '24px', xl: '32px' },
  paddingBottom: { base: '26px', xl: '34px' },
  paddingRight: { base: '18px', xl: '32px' },
  paddingLeft: { base: '44px', xl: '64px' },
  bg: 'field',
  color: 'fieldInk',
  clipPath: {
    base: 'polygon(24px 0, 100% 0, 100% 100%, 24px 100%, 0 calc(100% - 24px), 0 24px)',
    xl: 'polygon(32px 0, 100% 0, 100% 100%, 32px 100%, 0 calc(100% - 32px), 0 32px)',
  },
  _before: {
    content: '""',
    position: 'absolute',
    left: { base: '15px', xl: '23px' },
    top: '50%',
    width: { base: '14px', xl: '18px' },
    height: { base: '14px', xl: '18px' },
    marginTop: { base: '-7px', xl: '-9px' },
    borderRadius: '50%',
    bg: 'bg',
  },
})

export function GiftTag({ children }: { children: ReactNode }) {
  return <div className={tag}>{children}</div>
}
