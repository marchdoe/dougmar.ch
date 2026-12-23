import type { ReactNode } from 'react'
import { css } from '../../styled-system/css'
import { Sidebar } from './Sidebar'

export function Layout({ children }: { children: ReactNode }) {
  return (
    <div
      className={css({
        bg: 'bg',
        color: 'text',
        fontFamily: 'body',
        textStyle: 'base',
        lineHeight: '1.55',
        minHeight: '100vh',
      })}
    >
      <div
        className={css({
          maxWidth: '1440px',
          marginInline: 'auto',
          paddingInline: { base: '18px', md: '32px', xl: '40px' },
        })}
      >
        <div className={css({ minWidth: '0' })}>{children}</div>
        <Sidebar />
      </div>
    </div>
  )
}
