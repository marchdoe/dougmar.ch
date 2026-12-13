import type { ReactNode } from 'react'
import { css } from '../../../styled-system/css'
import { identity } from '../../content/about'
import { BrandLockup } from '../BrandLockup'
import { PrimaryNav } from './PrimaryNav'

export function InteriorFrame({ children }: { children: ReactNode }) {
  return (
    <div
      className={css({
        display: 'grid',
        gridTemplateColumns: { base: 'minmax(0, 1fr)', xl: '260px minmax(0, 1fr)' },
        columnGap: '80px',
        rowGap: '32px',
        alignItems: 'start',
        paddingBottom: '48px',
      })}
    >
      <aside className={css({ display: 'flex', flexDirection: 'column', gap: '16px' })}>
        <a
          href="/"
          aria-label={identity.name}
          className={css({
            display: 'inline-flex',
            alignSelf: 'flex-start',
            bg: 'surface',
            borderStyle: 'solid',
            borderWidth: '2px',
            borderColor: 'borderStrong',
            paddingBlock: '10px',
            paddingInline: '14px',
          })}
        >
          <BrandLockup variant="mark-only-md" mode="original" />
        </a>
        <div>
          <div
            className={css({
              fontFamily: 'display',
              fontWeight: 'bold',
              fontVariationSettings: "'wdth' 118",
              fontSize: '28px',
              lineHeight: '1',
              letterSpacing: '-0.015em',
              color: 'text',
            })}
          >
            {identity.name}
          </div>
          <div
            className={css({
              marginTop: '8px',
              fontSize: '13px',
              fontWeight: 'bold',
              letterSpacing: '0.09em',
              textTransform: 'uppercase',
              color: 'textMuted',
            })}
          >
            {identity.role}
          </div>
        </div>
        <PrimaryNav />
      </aside>
      <div className={css({ minWidth: '0' })}>{children}</div>
    </div>
  )
}
