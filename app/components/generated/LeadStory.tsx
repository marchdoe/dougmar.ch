import { css } from '../../../styled-system/css'
import { Label } from './Label'

const results = [
  { team: 'Red Wings', score: '6\u20133', league: 'NHL' },
  { team: 'Pistons', score: '127\u2013117', league: 'NBA' },
]

const standings = [
  { pos: '1', name: 'Rico Hoey', score: '\u221214' },
  { pos: '2', name: 'Adrien Dumont de Chassart', score: '\u221213' },
  { pos: '3', name: 'Matthew Watkins', score: '\u221211' },
]

const firstCls = css({
  paddingTop: { base: '8px', md: '12px' },
  paddingBottom: '14px',
  borderTopWidth: { base: '1px', md: '0' },
  borderTopStyle: 'solid',
  borderTopColor: 'border',
  minWidth: '0',
})

const secondCls = css({
  paddingTop: { base: '8px', md: '12px' },
  paddingBottom: '14px',
  borderTopWidth: { base: '1px', md: '0' },
  borderTopStyle: 'solid',
  borderTopColor: 'border',
  borderLeftWidth: { base: '0', md: '1px' },
  borderLeftStyle: 'solid',
  borderLeftColor: 'border',
  paddingLeft: { base: '0', md: '32px', xl: '36px' },
  minWidth: '0',
})

const td = css({
  paddingBlock: '4px',
  borderBottom: '1px solid',
  borderBottomColor: 'border',
  color: 'textMuted',
})

function Results() {
  return results.map((r, i) => (
    <div key={r.team} className={i === 0 ? firstCls : secondCls}>
      <div className={css({ display: 'flex', alignItems: 'center', gap: '10px' })}>
        <span
          className={css({
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '26px',
            height: '26px',
            flex: 'none',
            bg: 'accent',
            color: 'accentText',
            fontWeight: 'bold',
            textStyle: 'xs',
          })}
        >
          W
        </span>
        <span
          className={css({
            fontFamily: 'display',
            fontWeight: 'bold',
            fontStyle: 'italic',
            textStyle: 'xl',
            lineHeight: '1.1',
          })}
        >
          {r.team}
        </span>
      </div>
      {/* mockup sets the score at 56px at 360 and 120px at 1440, under the nameplate */}
      <span
        className={css({
          display: 'block',
          fontFamily: 'display',
          fontWeight: 'bold',
          fontSize: { base: '56px', xl: '120px' },
          lineHeight: '0.95',
          letterSpacing: 'tight',
          fontVariantNumeric: 'lining-nums tabular-nums',
          whiteSpace: 'nowrap',
          color: 'accent',
          marginTop: '4px',
        })}
      >
        {r.score}
      </span>
      <Label block className={css({ marginTop: '8px' })}>
        {r.league}
      </Label>
    </div>
  ))
}

export function LeadStory() {
  return (
    <section
      aria-label="Last night"
      className={css({
        paddingTop: { base: '14px', xl: '24px' },
        paddingBottom: { base: '28px', xl: '30px' },
        paddingRight: { base: '0', xl: '36px' },
        borderBottomWidth: { base: '1px', xl: '0' },
        borderBottomStyle: 'solid',
        borderBottomColor: 'borderStrong',
        borderRightWidth: { base: '0', xl: '1px' },
        borderRightStyle: 'solid',
        borderRightColor: 'borderStrong',
        gridColumn: { md: '1 / -1', xl: '1 / span 8' },
        display: { base: 'block', md: 'grid' },
        gridTemplateColumns: { md: '1fr 1fr', xl: '1fr 1.55fr' },
        columnGap: { md: '32px', xl: '0' },
        minWidth: '0',
      })}
    >
      <div
        className={css({
          display: 'flex',
          flexWrap: 'wrap',
          rowGap: '4px',
          columnGap: '14px',
          marginBottom: { base: '10px', md: '14px' },
          gridColumn: { md: '1 / -1' },
        })}
      >
        <Label red>Sports</Label>
        <Label>Tuesday night, final</Label>
      </div>
      <Results />
      <div
        className={css({
          marginTop: '18px',
          borderTop: '2px solid',
          borderTopColor: 'borderStrong',
          paddingTop: '10px',
          gridColumn: { md: '1 / -1' },
        })}
      >
        <h3
          className={css({
            fontFamily: 'body',
            textStyle: 'xs',
            fontWeight: 'bold',
            letterSpacing: 'wider',
            textTransform: 'uppercase',
            color: 'text',
            marginBottom: '6px',
            lineHeight: '1.3',
          })}
        >
          Golf · PGA Tour Q-School, final
        </h3>
        <table className={css({ width: '100%', borderCollapse: 'collapse', textStyle: 'sm' })}>
          <tbody>
            {standings.map((s) => (
              <tr key={s.pos}>
                <td
                  className={css({
                    paddingBlock: '4px',
                    borderBottom: '1px solid',
                    borderBottomColor: 'border',
                    width: '2.2em',
                    color: 'textFaint',
                    fontWeight: 'bold',
                  })}
                >
                  {s.pos}
                </td>
                <td className={td}>{s.name}</td>
                <td
                  className={css({
                    paddingBlock: '4px',
                    borderBottom: '1px solid',
                    borderBottomColor: 'border',
                    textAlign: 'right',
                    fontWeight: 'bold',
                    color: 'text',
                    fontVariantNumeric: 'tabular-nums',
                  })}
                >
                  {s.score}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
