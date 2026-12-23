import type { ReactNode } from 'react'
import { css, cx } from '../../../styled-system/css'

const faint = css({
  fontFamily: 'body',
  textStyle: 'xs',
  fontWeight: 'bold',
  letterSpacing: 'wider',
  textTransform: 'uppercase',
  color: 'textFaint',
  lineHeight: '1.3',
})

const red = css({
  fontFamily: 'body',
  textStyle: 'xs',
  fontWeight: 'bold',
  letterSpacing: 'wider',
  textTransform: 'uppercase',
  color: 'accent',
  lineHeight: '1.3',
})

const blockCls = css({ display: 'block' })

type LabelProps = {
  children: ReactNode
  red?: boolean
  block?: boolean
  className?: string
}

export function Label({ children, red: isRed = false, block = false, className }: LabelProps) {
  return (
    <span className={cx(isRed ? red : faint, block ? blockCls : undefined, className)}>
      {children}
    </span>
  )
}
