import type { ReactNode } from 'react'
import { css } from '../../../styled-system/css'

export function RevealSection({ children, id }: { children: ReactNode; id?: string }) {
  return (
    <section
      id={id}
      className={css({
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
