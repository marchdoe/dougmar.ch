import type { ReactNode } from 'react'
import { css } from '../../../styled-system/css'

const section = css({
  marginTop: { base: '56px', md: '72px' },
  marginRight: { base: '16px', md: '32px', xl: '48px' },
  borderTop: '2px solid',
  borderTopColor: 'accent',
  paddingTop: '10px',
  paddingLeft: { base: '18px', md: '28px', xl: '72px' },
})

const head = css({
  marginBottom: '12px',
  fontFamily: 'display',
  fontWeight: 'bold',
  fontSize: { base: '26px', md: '32px' },
  lineHeight: { base: '32px', md: '40px' },
  letterSpacing: '-0.02em',
  color: 'text',
})

// A head hung under a cobalt rule that starts at the bar edge.
export function HangingSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className={section}>
      <h2 className={head}>{title}</h2>
      {children}
    </section>
  )
}
