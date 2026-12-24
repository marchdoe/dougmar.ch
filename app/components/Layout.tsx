import type { ReactNode } from 'react'
import { css } from '../../styled-system/css'
import { SiteFoot } from './generated/SiteFoot'
import { Sidebar } from './Sidebar'

const cropTopLeft = css({
  position: 'absolute',
  width: '12px',
  height: '12px',
  top: { base: '-12px', md: '-20px', xl: '-24px' },
  left: { base: '-12px', md: '-22px', xl: '-26px' },
  borderTop: '1.5px solid',
  borderTopColor: 'borderStrong',
  borderLeft: '1.5px solid',
  borderLeftColor: 'borderStrong',
  pointerEvents: 'none',
})

const cropTopRight = css({
  position: 'absolute',
  width: '12px',
  height: '12px',
  top: { base: '-12px', md: '-20px', xl: '-24px' },
  right: { base: '-12px', md: '-22px', xl: '-26px' },
  borderTop: '1.5px solid',
  borderTopColor: 'borderStrong',
  borderRight: '1.5px solid',
  borderRightColor: 'borderStrong',
  pointerEvents: 'none',
})

export function Layout({ children }: { children: ReactNode }) {
  return (
    <div
      className={css({
        boxSizing: 'border-box',
        '& *': { boxSizing: 'border-box' },
        '& *::before': { boxSizing: 'border-box' },
        '& *::after': { boxSizing: 'border-box' },
        bg: 'bg',
        color: 'text',
        fontFamily: 'body',
        fontSize: '16px',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        overflowX: 'clip',
      })}
    >
      <div
        className={css({
          boxSizing: 'border-box',
          width: '100%',
          maxWidth: '1440px',
          marginInline: 'auto',
          flex: '1',
          paddingTop: { base: '20px', md: '40px', xl: '44px' },
          paddingInline: { base: '20px', md: '40px', xl: '48px' },
        })}
      >
        <div className={css({ position: 'relative', paddingTop: '6px' })}>
          <span aria-hidden="true" className={cropTopLeft} />
          <span aria-hidden="true" className={cropTopRight} />
          <Sidebar />
          <main className={css({ minWidth: '0px' })}>{children}</main>
        </div>
      </div>
      <SiteFoot />
    </div>
  )
}
