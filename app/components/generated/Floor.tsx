import type { ReactNode } from 'react'
import { css } from '../../../styled-system/css'

const floor = css({
  display: { base: 'flex', md: 'grid' },
  flexDirection: 'column',
  gap: { base: '40px', md: '20px', xl: '28px' },
  gridTemplateColumns: { md: '46% 1fr', xl: '470px 1fr' },
  alignItems: { md: 'start' },
  paddingTop: { base: '8px', md: '16px', xl: '12px' },
  paddingInline: { base: '16px', md: '24px', xl: '48px' },
  paddingBottom: { base: '56px', md: '72px', xl: '88px' },
})

const statement = css({ paddingTop: { md: '4px' }, paddingRight: { md: '12px' }, minWidth: '0' })

const copy = css({
  fontSize: { base: '18px', xl: '20px' },
  lineHeight: '1.6',
  maxWidth: '36em',
  color: 'text',
})

export function Floor({ children }: { children: ReactNode }) {
  return <div className={floor}>{children}</div>
}

export function Statement({ text }: { text: string }) {
  return (
    <section className={statement}>
      <p className={copy}>{text}</p>
    </section>
  )
}
