import type { ReactNode } from 'react'
import { css, cx } from '../../../styled-system/css'

const labelBase = css({
  display: 'block',
  fontFamily: 'body',
  fontWeight: 'bold',
  textStyle: 'xs',
  textTransform: 'lowercase',
  fontVariantCaps: 'all-small-caps',
  letterSpacing: 'wider',
})

export function Label({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cx(labelBase, className)}>{children}</div>
}
