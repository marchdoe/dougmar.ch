import type { ReactNode } from 'react'
import { css } from '../../../styled-system/css'

const head = css({
  fontFamily: 'display',
  fontWeight: 'bold',
  fontSize: '34px',
  lineHeight: '1.05',
  letterSpacing: '-0.01em',
})

export function SectionHead({ children }: { children: ReactNode }) {
  return <h2 className={head}>{children}</h2>
}
