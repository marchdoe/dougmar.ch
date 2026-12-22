import type { CSSProperties } from 'react'
import { css } from '../../../styled-system/css'
import { identity } from '../../content/about'
import { ChartPosition } from './ChartPosition'
import { positions } from './positions'
import { ScoreCard } from './ScoreCard'

const HEADS = ['Position', '1st', '2nd', '3rd']

const chart = css({
  display: { base: 'flex', md: 'grid' },
  flexDirection: 'column',
  minWidth: '0',
  marginTop: { base: '28px', md: '40px', xl: '0' },
  gridTemplateColumns: { md: '1fr 1fr', xl: '200fr 420fr 320fr 244fr' },
  columnGap: { md: '32px', xl: '0' },
  xl: {
    gridColumn: '2',
    gridTemplateRows: '56px 44px repeat(4, minmax(170px, auto))',
    gridAutoRows: 'minmax(170px, auto)',
  },
})

const title = css({
  display: { base: 'none', xl: 'grid' },
  gridTemplateColumns: '200fr 420fr 564fr',
  gridColumn: '1 / -1',
  gridRow: '1',
  alignItems: 'start',
  fontSize: '14px',
  lineHeight: '1.4',
  fontWeight: 'bold',
  letterSpacing: '0.08em',
  textTransform: 'uppercase',
  color: 'textMuted',
})

const heads = css({ display: { base: 'none', xl: 'contents' } })

const head = css({
  gridRow: '2',
  gridColumn: 'var(--col)',
  alignSelf: 'end',
  paddingBottom: '10px',
  borderBottomStyle: 'solid',
  borderBottomWidth: '3px',
  borderBottomColor: 'borderStrong',
  fontFamily: 'display',
  fontSize: '14px',
  fontWeight: 'bold',
  letterSpacing: '0.1em',
  textTransform: 'uppercase',
  color: 'textMuted',
})

export function DepthChart() {
  const groups = positions()
  return (
    <div className={chart}>
      <div className={title}>
        <span>
          <b className={css({ color: 'text' })}>Depth chart</b>
          <br />
          Tue 22 Dec 2026
        </span>
        <span>{identity.role}</span>
      </div>
      <div className={heads}>
        {HEADS.map((h, i) => (
          <span key={h} style={{ '--col': String(i + 1) } as CSSProperties} className={head}>
            {h}
          </span>
        ))}
      </div>
      {groups.map((g, i) => (
        <ChartPosition
          key={g.name}
          pos={g}
          row={i + 3}
          last={i === groups.length - 1}
          blanks={i < 2 ? 0 : Math.max(0, 3 - g.players.length)}
        />
      ))}
      <ScoreCard />
    </div>
  )
}
