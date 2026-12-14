import type { ReactNode } from 'react'
import { css } from '../../styled-system/css'
import { Sidebar } from './Sidebar'

const frame = css({
  minHeight: '100vh',
  display: 'flex',
  flexDirection: 'column',
  bg: 'bg',
  color: 'text',
  fontFamily: 'body',
})

const content = css({ flex: '1', minWidth: 0 })

export function Layout({ children }: { children: ReactNode }) {
  return (
    <div className={frame}>
      <div className={content}>{children}</div>
      <Sidebar />
    </div>
  )
}
