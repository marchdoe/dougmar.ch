import type { ReactNode } from 'react'
import { css } from '../../../styled-system/css'

export function Reveal({ label, children }: { label: string; children: ReactNode }) {
  return (
    <section
      aria-label={label}
      className={css({
        paddingTop: '56px',
        paddingInline: { base: '7vw', lg: '6vw' },
        '@supports (animation-timeline: view())': {
          animationName: 'rise',
          animationTimeline: 'view()',
          animationRange: 'entry 0% entry 40%',
          animationFillMode: 'both',
        },
      })}
    >
      {children}
    </section>
  )
}
