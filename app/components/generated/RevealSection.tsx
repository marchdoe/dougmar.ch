import type { ReactNode } from 'react'
import { css, cx } from '../../../styled-system/css'

const band = css({
  borderTop: '3px solid',
  borderTopColor: 'borderStrong',
  paddingTop: { base: 'clamp(40px, 6vw, 88px)', lg: '88px' },
  paddingBottom: { base: 'clamp(32px, 5vw, 64px)', lg: '64px' },
  paddingInline: { base: '5vw', lg: '6vw' },
  '@supports (animation-timeline: view())': {
    animationName: 'rise',
    animationTimeline: 'view()',
    animationRange: 'entry 0% entry 40%',
    animationFillMode: 'both',
  },
})

const alt = css({ bg: 'bgAlt' })
const plain = css({ bg: 'bg' })

export function RevealSection({
  tone,
  label,
  children,
}: {
  tone: 'alt' | 'plain'
  label: string
  children: ReactNode
}) {
  return (
    <section aria-label={label} className={cx(band, tone === 'alt' ? alt : plain)}>
      {children}
    </section>
  )
}
