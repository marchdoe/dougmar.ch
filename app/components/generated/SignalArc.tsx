import type { CSSProperties, ReactNode } from 'react'
import { css } from '../../../styled-system/css'

type ChipProps = { label: string; step: string; win: boolean; children: ReactNode }

const figCls = css({
  fontFamily: 'display',
  fontWeight: 'bold',
  fontSize: { base: '26px', lg: '40px' },
  lineHeight: '1',
  color: 'fieldInk',
  fontVariantNumeric: 'tabular-nums',
})

// Tag and change figures sit on the 12px floor at 360 rather than a fraction
// of the 26px figure, which landed under 12px.
const tagCls = css({
  fontSize: { base: '12px', lg: '18px' },
  fontFamily: 'body',
  fontWeight: 'bold',
  letterSpacing: 'wide',
  verticalAlign: '0.5em',
  marginLeft: '7px',
})

const changeCls = css({
  fontSize: { base: '12px', lg: '18px' },
  verticalAlign: '0.5em',
})

function Chip({ label, step, win, children }: ChipProps) {
  return (
    <div
      style={{ '--step': step } as CSSProperties}
      className={css({
        flex: { base: '1 1 42%', lg: 'none' },
        marginLeft: { base: '0', lg: 'var(--step)' },
        borderWidth: '1px',
        borderStyle: 'solid',
        borderColor: 'fieldBorder',
        borderBottomWidth: win ? '2px' : '1px',
        borderBottomColor: win ? 'accentAlt' : 'fieldBorder',
        borderRadius: 'sm',
        paddingBlock: '8px',
        paddingInline: '12px',
      })}
    >
      <span
        className={css({
          display: 'block',
          marginBottom: '5px',
          fontVariant: 'small-caps',
          textTransform: 'lowercase',
          letterSpacing: 'wide',
          fontSize: '2xs',
          color: 'fieldInk',
        })}
      >
        {label}
      </span>
      <span className={figCls}>{children}</span>
    </div>
  )
}

export function SignalArc() {
  return (
    <div
      role="group"
      aria-label="Today's signals"
      className={css({
        display: 'flex',
        flexFlow: { base: 'row wrap', lg: 'column nowrap' },
        alignItems: { base: 'stretch', lg: 'flex-start' },
        alignSelf: { base: 'stretch', lg: 'flex-end' },
        gap: { base: '8px', lg: '12px' },
        marginTop: { base: '28px', lg: 'auto' },
        maxWidth: { lg: '560px' },
      })}
    >
      <Chip label="Pistons · final" step="0px" win>
        112–99<span className={tagCls}>W</span>
      </Chip>
      <Chip label="Lions · final" step="48px" win={false}>
        35–39<span className={tagCls}>L</span>
      </Chip>
      <Chip label="SPY · close" step="96px" win={false}>
        732.92 <span className={changeCls}>▲0.63%</span>
      </Chip>
      <div
        className={css({
          flex: '1 1 100%',
          marginLeft: { base: '0', lg: '144px' },
          borderLeftWidth: '2px',
          borderLeftStyle: 'solid',
          borderLeftColor: 'accentAlt',
          paddingBlock: '4px',
          paddingLeft: '15px',
        })}
      >
        <q
          className={css({
            fontFamily: 'display',
            fontStyle: 'italic',
            fontSize: 'lg',
            lineHeight: 'snug',
            color: 'fieldInk',
          })}
        >
          There is just work to be done.
        </q>
        <span
          className={css({
            display: 'block',
            marginTop: '7px',
            fontSize: '2xs',
            fontVariant: 'small-caps',
            letterSpacing: 'wide',
            color: 'fieldInk',
          })}
        >
          Ryan Holiday
        </span>
      </div>
    </div>
  )
}
