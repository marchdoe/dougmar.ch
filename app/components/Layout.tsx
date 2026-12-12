import type { ReactNode } from 'react'
import { css } from '../../styled-system/css'
import { FootStrip } from './generated/FootStrip'
import { Sidebar } from './Sidebar'

const sheet = css({
  position: 'relative',
  bg: 'bg',
  color: 'text',
  fontFamily: 'body',
  fontSize: 'base',
  paddingTop: { base: '34px', md: '40px', xl: '44px' },
  paddingInline: { base: '10px', md: '38px', xl: '44px' },
  paddingBottom: { base: '10px', md: '40px', xl: '44px' },
})

const main = css({ position: 'relative', minWidth: '0px' })

export function Layout({ children }: { children: ReactNode }) {
  return (
    <div className={sheet}>
      <Sidebar />
      <main className={main}>{children}</main>
      <FootStrip />
    </div>
  )
}
