import type { ReactNode } from 'react'
import { css, cx } from '../../../styled-system/css'
import { personal } from '../../content/about'

const disc = css({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  textAlign: 'center',
  boxSizing: 'border-box',
  width: { base: '280px', md: '208px', lg: '280px' },
  minHeight: { base: '280px', md: '208px', lg: '280px' },
  padding: { base: '36px', md: '22px', lg: '36px' },
  borderRadius: '50%',
  textStyle: 'base',
  lineHeight: '1.35',
})

const bone = css({ bg: 'field', color: 'fieldInk' })
const ink = css({ bg: 'borderStrong', color: 'text' })
const sky = css({ bg: 'accent', color: 'accentText' })

const label = css({
  textStyle: 'lg',
  fontFamily: 'display',
  fontWeight: 'bold',
  lineHeight: '1.1',
  marginBottom: '6px',
})

function Hung({ tone, children }: { tone: string; children: ReactNode }) {
  return (
    <div className={css({ display: 'flex', flexDirection: 'column', alignItems: 'center' })}>
      <span
        aria-hidden="true"
        className={css({
          width: '2px',
          height: { base: '48px', lg: '72px' },
          bg: 'borderStrong',
        })}
      />
      <div className={cx(disc, tone)}>{children}</div>
    </div>
  )
}

export function AboutDiscs() {
  return (
    <section
      aria-label="Off the clock"
      className={css({
        display: 'flex',
        flexDirection: { base: 'column', md: 'row', lg: 'column' },
        alignItems: { base: 'center', md: 'flex-start', lg: 'center' },
        justifyContent: { md: 'space-between', lg: 'flex-start' },
        marginTop: { base: '64px', lg: '0' },
        borderTop: { base: '8px solid', lg: '0 solid' },
        borderTopColor: 'borderStrong',
      })}
    >
      <Hung tone={bone}>
        <div
          className={css({
            fontFamily: 'display',
            fontWeight: 'bold',
            fontSize: { base: '112px', md: '80px', lg: '112px' },
            lineHeight: '0.9',
          })}
        >
          {personal.holesInOne}
        </div>
        <div className={css({ fontWeight: 'bold' })}>holes in one</div>
        <div>{personal.sport}</div>
      </Hung>
      <Hung tone={ink}>
        <div className={label}>Teams</div>
        {personal.teams.map((team) => (
          <div key={team}>{team}</div>
        ))}
      </Hung>
      <Hung tone={sky}>
        <div className={label}>Current focus</div>
        <div>{personal.currentFocus}</div>
      </Hung>
    </section>
  )
}
