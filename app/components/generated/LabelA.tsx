import type { ReactNode } from 'react'
import { css } from '../../../styled-system/css'
import { BrandLockup } from '../BrandLockup'
import { Spindle } from './Spindle'

export function LabelA({
  midLeft,
  midRight,
  children,
}: {
  midLeft: string
  midRight: string
  children: ReactNode
}) {
  return (
    <div
      className={css({
        position: 'relative',
        width: 'var(--lw)',
        height: 'var(--lw)',
        borderRadius: 'full',
        bg: 'accent',
        color: 'accentText',
        display: 'grid',
        gridTemplateRows: '1fr var(--mid) 1fr',
        gridTemplateColumns: '100%',
        textAlign: 'center',
      })}
    >
      <div
        className={css({
          gridRow: '1',
          gridColumn: '1',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-end',
          alignItems: 'center',
          paddingBottom: 'calc(var(--h) * 0.86 + 6px)',
        })}
      >
        <BrandLockup variant="mark-only-md" mode="original" roleLine />
      </div>
      <h1
        className={css({
          gridRow: '1 / 4',
          gridColumn: '1',
          display: 'grid',
          gridTemplateRows: '1fr var(--mid) 1fr',
          fontFamily: 'display',
          fontWeight: 'bold',
          fontStyle: 'normal',
          textTransform: 'none',
          textAlign: 'center',
          fontSize: 'var(--h)',
          lineHeight: '0.86',
          letterSpacing: '-0.035em',
          fontVariationSettings: '"opsz" 96',
        })}
      >
        <span className={css({ display: 'block', gridRow: '1', alignSelf: 'end' })}>Doug</span>{' '}
        <span className={css({ display: 'block', gridRow: '3', alignSelf: 'start' })}>March</span>
      </h1>
      <Spindle tone="a" left={midLeft} right={midRight} />
      <div
        className={css({
          gridRow: '3',
          gridColumn: '1',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          paddingTop: 'calc(var(--h) * 0.86 + 8px)',
        })}
      >
        {children}
      </div>
    </div>
  )
}
