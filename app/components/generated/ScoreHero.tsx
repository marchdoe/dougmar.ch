import { css, cx } from '../../../styled-system/css'

const bay = css({
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  gap: '4px',
  paddingTop: { base: '30px', md: '48px' },
  paddingBottom: { base: '34px', md: '56px' },
})

const rowTop = css({ display: 'flex', alignItems: 'baseline', gap: '12px' })

const pos = css({ fontFamily: 'display', fontWeight: 'bold', fontSize: '18px', lineHeight: '1' })

const thru = css({
  fontSize: '13px',
  fontWeight: 'bold',
  letterSpacing: '0.1em',
  textTransform: 'uppercase',
})

const chaser = css({
  bg: 'bg',
  color: 'text',
  borderTopWidth: { base: '1px', md: '0' },
  borderTopStyle: 'solid',
  borderTopColor: 'border',
  borderLeftWidth: { base: '0', md: '1px' },
  borderLeftStyle: 'solid',
  paddingLeft: { base: '24px', md: '24px', lg: '36px' },
})

const midEdge = css({
  borderLeftColor: 'fieldBorder',
  paddingRight: { base: '24px', md: '24px', lg: '36px' },
})
const lastEdge = css({ borderLeftColor: 'border', paddingRight: { base: '24px', md: '5vw' } })

function LeaderBay() {
  return (
    <div
      className={cx(
        bay,
        css({
          bg: 'field',
          color: 'fieldInk',
          paddingLeft: { base: '24px', md: '5vw' },
          paddingRight: { base: '24px', md: '36px' },
        })
      )}
    >
      <div className={rowTop}>
        <span className={cx(pos, css({ color: 'fieldInkMuted' }))}>1</span>
        <span
          className={css({
            fontFamily: 'display',
            fontWeight: 'bold',
            fontSize: 'clamp(22px, 6vw, 32px)',
            textTransform: 'uppercase',
            letterSpacing: '0.01em',
            lineHeight: '1',
            color: 'fieldInk',
          })}
        >
          Scheffler
        </span>
      </div>
      <div
        className={css({
          fontFamily: 'display',
          fontWeight: 'bold',
          lineHeight: '0.86',
          letterSpacing: '-0.01em',
          marginTop: '8px',
          marginBottom: '4px',
          fontSize: 'clamp(88px, 12vw, 160px)',
          color: 'fieldInk',
        })}
      >
        {'\u2212'}15
      </div>
      <span className={cx(thru, css({ color: 'fieldInkMuted' }))}>Albany, Bahamas</span>
    </div>
  )
}

type ChaserProps = { rank: string; name: string; score: string; holes: string; last: boolean }

function ChaserBay({ rank, name, score, holes, last }: ChaserProps) {
  return (
    <div className={cx(bay, chaser, last ? lastEdge : midEdge)}>
      <div className={rowTop}>
        <span className={cx(pos, css({ color: 'textFaint' }))}>{rank}</span>
        <span
          className={css({
            fontFamily: 'display',
            fontWeight: 'bold',
            fontSize: { base: 'clamp(22px, 6vw, 32px)', md: 'clamp(16px, 2vw, 30px)' },
            textTransform: 'uppercase',
            letterSpacing: '0.01em',
            lineHeight: '1',
            color: 'text',
          })}
        >
          {name}
        </span>
      </div>
      <div
        className={css({
          fontFamily: 'display',
          fontWeight: 'bold',
          lineHeight: '0.86',
          letterSpacing: '-0.01em',
          marginTop: '8px',
          marginBottom: '4px',
          fontSize: { base: 'clamp(54px, 9vw, 104px)', md: 'clamp(48px, 6.5vw, 104px)' },
          color: 'accent',
        })}
      >
        {'\u2212'}
        {score}
      </div>
      <span className={cx(thru, css({ color: 'textMuted' }))}>{holes}</span>
    </div>
  )
}

export function ScoreHero() {
  return (
    <section
      className={css({
        display: { base: 'block', md: 'grid' },
        gridTemplateColumns: { md: '1.5fr 0.75fr 0.75fr' },
        gridTemplateRows: { md: 'auto 56vh' },
        columnGap: '0',
      })}
    >
      <div
        className={css({
          gridColumn: { md: '1 / -1' },
          bg: 'field',
          color: 'fieldInk',
          paddingTop: { base: '34px', md: '40px' },
          paddingBottom: { base: '40px', md: '56px' },
          paddingInline: { base: '24px', md: '5vw' },
        })}
      >
        <div
          className={css({
            fontFamily: 'body',
            fontWeight: 'bold',
            fontSize: '12px',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color: 'fieldInkMuted',
            marginBottom: '16px',
          })}
        >
          Hero World Challenge · Albany · In Progress
        </div>
        <h1
          className={css({
            fontFamily: 'display',
            fontWeight: 'bold',
            textTransform: 'uppercase',
            letterSpacing: '0.005em',
            lineHeight: { base: '1.05', md: '1.04' },
            fontSize: { base: 'clamp(28px, 8.5vw, 58px)', md: 'clamp(34px, 4.6vw, 60px)' },
            maxWidth: { md: '22ch' },
            color: 'fieldInk',
            textAlign: 'left',
          })}
        >
          <span className={css({ display: 'block' })}>One shot covers</span>
          <span className={css({ display: 'block' })}>the top three</span>
        </h1>
      </div>
      <LeaderBay />
      <ChaserBay rank="T2" name="Burns" score="14" holes="In progress" last={false} />
      <ChaserBay rank="T2" name="Schauffele" score="14" holes="In progress" last />
    </section>
  )
}
