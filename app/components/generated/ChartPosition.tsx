import type { CSSProperties } from 'react'
import { css, cx } from '../../../styled-system/css'
import type { Position } from './positions'

type Proj = Position['players'][number]

const ORD = ['1st', '2nd', '3rd']

const rowRule = css({ xl: { borderBottomWidth: '1px', borderBottomColor: 'border' } })
const lastRule = css({ xl: { borderBottomWidth: '3px', borderBottomColor: 'borderStrong' } })

const sectionCls = css({ display: { base: 'block', xl: 'contents' }, paddingTop: '26px' })

const head = css({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'baseline',
  fontFamily: 'display',
  fontWeight: 'bold',
  fontSize: { base: '24px', xl: 'clamp(20px, 1.7vw, 24px)' },
  lineHeight: '1.1',
  paddingBottom: { base: '10px', xl: '26px' },
  borderBottomStyle: 'solid',
  borderBottomWidth: '3px',
  borderBottomColor: 'borderStrong',
  xl: {
    gridColumn: '1',
    gridRow: 'var(--row)',
    alignSelf: 'stretch',
    flexDirection: 'column',
    justifyContent: 'flex-end',
    alignItems: 'flex-start',
  },
})

const count = css({
  display: { base: 'inline', xl: 'none' },
  fontFamily: 'body',
  fontSize: '13px',
  fontWeight: 'bold',
  letterSpacing: '0.08em',
  textTransform: 'uppercase',
  color: 'textMuted',
})

const cell = css({
  display: 'block',
  paddingTop: '14px',
  paddingBottom: '14px',
  borderBottomStyle: 'solid',
  borderBottomWidth: '1px',
  borderBottomColor: 'border',
  minWidth: '0',
  xl: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'flex-end',
    paddingTop: '0',
    paddingBottom: '24px',
    paddingRight: '20px',
    gridColumn: 'var(--col)',
    gridRow: 'var(--row)',
  },
})

const meta = css({
  display: 'block',
  fontSize: '13px',
  fontWeight: 'bold',
  letterSpacing: '0.08em',
  textTransform: 'uppercase',
  color: 'textMuted',
  marginBottom: '4px',
})
const dep = css({ display: { base: 'inline', xl: 'none' } })
const name = css({
  display: 'block',
  fontFamily: 'display',
  fontWeight: 'bold',
  lineHeight: '1',
  letterSpacing: '-0.015em',
})
const sizes = [
  css({ fontSize: { base: '40px', xl: 'clamp(40px, 4.4vw, 64px)' }, color: 'text' }),
  css({ fontSize: { base: '32px', xl: 'clamp(30px, 2.9vw, 44px)' }, color: 'borderStrong' }),
  css({ fontSize: { base: '26px', xl: 'clamp(24px, 2.15vw, 32px)' }, color: 'borderStrong' }),
]
const blank = css({
  display: { base: 'none', xl: 'block' },
  borderBottomStyle: 'solid',
  gridColumn: 'var(--col)',
  gridRow: 'var(--row)',
})

function Cell({ p, depth, rule }: { p: Proj; depth: number; rule: string }) {
  return (
    <a
      href={`/work/${p.slug}`}
      style={{ '--col': String(depth + 2) } as CSSProperties}
      className={cx(cell, rule)}
    >
      <span className={meta}>
        <span className={dep}>{ORD[depth] ?? `${depth + 1}th`} · </span>
        {p.year}
      </span>
      <span className={cx(name, sizes[depth] ?? sizes[2])}>{p.title}</span>
    </a>
  )
}

type Props = { pos: Position; row: number; last: boolean; blanks: number }

export function ChartPosition({ pos, row, last, blanks }: Props) {
  const rule = last ? lastRule : rowRule
  return (
    <section style={{ '--row': String(row) } as CSSProperties} className={sectionCls}>
      <h2 className={cx(head, rule)}>
        {pos.name} <small className={count}>{pos.players.length} deep</small>
      </h2>
      {pos.players.map((p, i) => (
        <Cell key={p.slug} p={p} depth={i} rule={rule} />
      ))}
      {Array.from({ length: blanks }, (_, i) => (
        <div
          key={`blank-${i}`}
          aria-hidden="true"
          style={{ '--col': String(pos.players.length + i + 2) } as CSSProperties}
          className={cx(blank, rule)}
        />
      ))}
    </section>
  )
}
