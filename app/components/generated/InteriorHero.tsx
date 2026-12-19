import type { ReactNode } from 'react'
import { css } from '../../../styled-system/css'

export function InteriorHero({
  top,
  record,
  rail,
}: {
  top: ReactNode
  record: ReactNode
  rail: ReactNode
}) {
  return (
    <section
      className={css({
        position: 'relative',
        overflow: 'hidden',
        display: { base: 'flex', xl: 'grid' },
        flexDirection: 'column',
        gridTemplateColumns: { xl: '360px minmax(0, 1fr)' },
        paddingLeft: { xl: '64px' },
        minHeight: { xl: '900px' },
      })}
    >
      <div
        className={css({
          display: { base: 'contents', xl: 'flex' },
          flexDirection: 'column',
          gap: '48px',
          gridColumn: { xl: '1' },
          gridRow: { xl: '1' },
          paddingTop: { xl: '60px' },
          paddingBottom: { xl: '64px' },
          position: { xl: 'relative' },
          zIndex: { xl: '2' },
        })}
      >
        <div className={css({ order: { base: '1', xl: '0' } })}>{top}</div>
        <div
          className={css({
            order: { base: '3', xl: '0' },
            paddingTop: { base: '22px', md: '36px', xl: '0' },
            paddingInline: { base: '16px', md: '32px', xl: '0' },
            paddingBottom: { base: '40px', md: '56px', xl: '0' },
          })}
        >
          {rail}
        </div>
      </div>
      <div
        className={css({
          order: { base: '2', xl: '0' },
          gridColumn: { xl: '2' },
          gridRow: { xl: '1' },
          position: 'relative',
          minHeight: { xl: '900px' },
        })}
      >
        {record}
      </div>
    </section>
  )
}
