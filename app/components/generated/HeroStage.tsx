import type { ReactNode } from 'react'
import { css } from '../../../styled-system/css'
import { TagStrip } from './TagStrip'

const header = css({
  position: 'relative',
  paddingTop: { base: '18px', md: '28px', xl: '24px' },
  paddingInline: { base: '12px', md: '32px', xl: '48px' },
  paddingBottom: '0',
})

const stage = css({
  display: { base: 'grid', xl: 'flex' },
  justifyItems: { base: 'center', md: 'stretch' },
  gridTemplateColumns: { base: 'minmax(0, 1fr)', md: '340px minmax(0, 1fr)' },
  alignItems: { md: 'center' },
  columnGap: { md: '40px' },
  flexDirection: { xl: 'column' },
  '& > *': { minWidth: '0' },
})

export function HeroStage({
  hideScoresWide,
  children,
}: {
  hideScoresWide?: boolean
  children: ReactNode
}) {
  return (
    <header className={header}>
      <TagStrip hideScoresWide={hideScoresWide} />
      <div className={stage}>{children}</div>
    </header>
  )
}
