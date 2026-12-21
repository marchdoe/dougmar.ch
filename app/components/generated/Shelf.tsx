import type { ReactNode } from 'react'
import { css } from '../../../styled-system/css'

const shelf = css({
  paddingBottom: '20px',
  '& + &': {
    borderTop: '12px solid',
    borderTopColor: 'borderStrong',
    paddingTop: '28px',
  },
})

const label = css({
  fontSize: '14px',
  fontWeight: '700',
  letterSpacing: '0.1em',
  textTransform: 'uppercase',
  color: 'textFaint',
  marginBottom: '14px',
})

export function Shelf({ label: name, children }: { label: string; children: ReactNode }) {
  return (
    <div className={shelf}>
      <div className={label}>{name}</div>
      {children}
    </div>
  )
}
