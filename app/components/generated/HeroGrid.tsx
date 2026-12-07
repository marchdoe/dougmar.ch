import type { ReactNode } from 'react'
import { css } from '../../../styled-system/css'

export function HeroGrid({
  plate,
  stratum,
  label,
}: {
  plate: ReactNode
  stratum: ReactNode
  label: string
}) {
  return (
    <section
      className={css({
        position: 'relative',
        display: { base: 'flex', lg: 'grid' },
        flexDirection: 'column',
        gridTemplateColumns: { lg: 'minmax(0, 1.1fr) minmax(0, 2fr)' },
        alignItems: { lg: 'stretch' },
        minHeight: { base: '92vh', lg: '88vh' },
      })}
    >
      <div
        className={css({
          order: { base: 1, lg: 2 },
          minWidth: '0',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-end',
          textAlign: 'right',
          paddingTop: { base: '118px', lg: '64px' },
          paddingBottom: '48px',
          paddingInline: 'clamp(20px, 6vw, 112px)',
        })}
      >
        {plate}
      </div>
      <aside
        aria-label={label}
        className={css({
          order: { base: 2, lg: 1 },
          minWidth: '0',
          bg: 'field',
          color: 'fieldInk',
          display: 'flex',
          flexDirection: 'column',
          gap: '26px',
          justifyContent: { lg: 'space-between' },
          paddingTop: { base: '40px', lg: '118px' },
          paddingBottom: '44px',
          paddingInline: 'clamp(20px, 6vw, 112px)',
          borderTopStyle: 'solid',
          borderTopColor: 'fieldBorder',
          borderTopWidth: { base: '1px', lg: '0' },
          borderRightStyle: 'solid',
          borderRightColor: 'fieldBorder',
          borderRightWidth: { base: '0', lg: '1px' },
        })}
      >
        {stratum}
      </aside>
    </section>
  )
}
