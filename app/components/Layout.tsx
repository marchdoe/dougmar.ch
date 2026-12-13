import type { ReactNode } from 'react'
import { css } from '../../styled-system/css'
import { Sidebar } from './Sidebar'

export function Layout({ children }: { children: ReactNode }) {
  return (
    <div
      className={css({
        minHeight: '100vh',
        bg: 'bg',
        color: 'text',
        fontFamily: 'body',
        fontSize: '16px',
        lineHeight: '1.55',
        paddingInline: { base: '16px', md: '40px', xl: '64px' },
        paddingTop: { base: '20px', md: '32px', xl: '44px' },
      })}
    >
      <div>{children}</div>
      <Sidebar />
    </div>
  )
}
