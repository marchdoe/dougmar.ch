import type { ReactNode } from 'react'
import { css } from '../../../styled-system/css'

type Props = { label: string; id?: string; children: ReactNode }

export function Reveal({ label, id, children }: Props) {
  return (
    <section
      id={id}
      aria-label={label}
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
