import type { ReactNode } from 'react'
import { css } from '../../../styled-system/css'

const open = css({
  bg: 'surface',
  borderLeft: '3px solid',
  borderLeftColor: 'borderStrong',
  borderRight: '3px solid',
  borderRightColor: 'borderStrong',
  borderBottom: '3px solid',
  borderBottomColor: 'borderStrong',
  paddingTop: { base: '28px', md: '32px', xl: '40px' },
  paddingInline: { base: '16px', md: '28px', xl: '40px' },
  paddingBottom: { base: '12px', xl: '16px' },
})

const framed = css({
  bg: 'surface',
  border: '3px solid',
  borderColor: 'borderStrong',
  paddingTop: { base: '28px', md: '32px' },
  paddingInline: { base: '16px', md: '28px' },
  paddingBottom: '12px',
})

export function Cabinet({ closed, children }: { closed?: boolean; children: ReactNode }) {
  return <div className={closed ? framed : open}>{children}</div>
}
