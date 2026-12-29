import type { ReactNode } from 'react'
import { css } from '../../../styled-system/css'

const head = css({
  marginTop: '0',
  marginBottom: '14px',
  fontFamily: 'display',
  fontWeight: 'bold',
  fontSize: '26px',
  lineHeight: '1.15',
})

export function Head({ children }: { children: ReactNode }) {
  return <h2 className={head}>{children}</h2>
}
