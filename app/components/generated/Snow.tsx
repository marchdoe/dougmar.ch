import type { ReactNode } from 'react'
import { css } from '../../../styled-system/css'

const ground = css({ bg: 'field', color: 'fieldInk' })

const inner = css({
  maxWidth: '1440px',
  marginInline: 'auto',
  paddingInline: { base: '20px', xl: '64px' },
  paddingBlock: { base: '36px', xl: '56px' },
})

const heading = css({
  fontFamily: 'display',
  fontWeight: 'normal',
  textStyle: 'xl',
})

export function Snow({ children }: { children: ReactNode }) {
  return (
    <section className={ground}>
      <div className={inner}>{children}</div>
    </section>
  )
}

export function SectionHead({ children }: { children: ReactNode }) {
  return <h2 className={heading}>{children}</h2>
}
