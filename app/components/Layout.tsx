import type { ReactNode } from 'react'
import { css } from '../../styled-system/css'
import { TreeDefs } from './generated/Trees'
import { Sidebar } from './Sidebar'

const shell = css({
  minHeight: '100vh',
  bg: 'bg',
  color: 'text',
  fontFamily: 'body',
  fontSize: '16px',
  lineHeight: '1.55',
})

export function Layout({ children }: { children: ReactNode }) {
  return (
    <div className={shell}>
      <TreeDefs />
      <main>{children}</main>
      <Sidebar />
    </div>
  )
}
