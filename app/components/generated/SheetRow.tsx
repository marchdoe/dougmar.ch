import type { ReactNode } from 'react'
import { css, cx } from '../../../styled-system/css'
import { type Ground, groundClass } from './grounds'

const row = css({
  borderTop: '3px solid',
  borderTopColor: 'borderStrong',
  display: 'grid',
  gridTemplateColumns: { base: 'minmax(0, 1fr)', md: 'minmax(0, 4fr) minmax(0, 8fr)' },
  columnGap: '32px',
  rowGap: '16px',
  paddingTop: { base: '32px', xl: '40px' },
  paddingBottom: { base: '32px', xl: '44px' },
  paddingInline: { base: '16px', md: '28px', xl: '32px' },
})

const heading = css({
  fontFamily: 'display',
  fontWeight: 'normal',
  textTransform: 'uppercase',
  fontSize: '40px',
  lineHeight: '1',
})

type SheetRowProps = { head: string; ground?: Ground; children: ReactNode }

export function SheetRow({ head, ground = 'bg', children }: SheetRowProps) {
  return (
    <section className={cx(row, groundClass[ground])}>
      <h2 className={heading}>{head}</h2>
      <div className={css({ minWidth: '0' })}>{children}</div>
    </section>
  )
}
