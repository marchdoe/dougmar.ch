import { css } from '../../../styled-system/css'
import { identity } from '../../content/about'
import { PrimaryNav } from './PrimaryNav'
import { PuzzleCard } from './PuzzleCard'

const label = {
  fontSize: '13px',
  fontWeight: 'semibold',
  letterSpacing: '0.09em',
  textTransform: 'uppercase',
  color: 'textMuted',
  lineHeight: '1.35',
} as const

export function HomeHero() {
  const words = identity.name.split(' ')
  return (
    <div
      className={css({
        display: { base: 'flex', xl: 'grid' },
        flexDirection: 'column',
        gridTemplateColumns: { xl: 'minmax(0, 1fr) 652px' },
        columnGap: '80px',
        alignItems: { xl: 'start' },
      })}
    >
      <div
        className={css({
          display: { base: 'contents', xl: 'flex' },
          flexDirection: 'column',
          minHeight: { xl: '716px' },
        })}
      >
        <div
          className={css({
            order: 1,
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            minHeight: { base: '20px', xl: '0' },
            paddingTop: { xl: '2px' },
          })}
        >
          <div className={css(label)}>Sunday, 13 December 2026</div>
        </div>
        <h1
          className={css({
            order: 2,
            fontFamily: 'display',
            fontWeight: 'bold',
            fontStyle: 'normal',
            textTransform: 'none',
            textAlign: 'left',
            fontVariationSettings: "'wdth' 118",
            fontSize: { base: '72px', md: '104px', xl: '128px' },
            lineHeight: '0.88',
            letterSpacing: '-0.02em',
            marginTop: { base: '18px', xl: '40px' },
            marginBottom: { base: '12px', xl: '18px' },
            color: 'text',
          })}
        >
          {words.map((w) => (
            <span key={w} className={css({ display: 'block' })}>
              {w}
            </span>
          ))}
        </h1>
        <div className={css(label, { order: 3, fontWeight: 'bold', lineHeight: '1.55' })}>
          {identity.role}
        </div>
        <p
          className={css({
            order: 5,
            marginTop: { base: '24px', xl: '32px' },
            fontSize: { base: '16px', xl: '18px' },
            lineHeight: '1.55',
            maxWidth: { base: '46ch', xl: '34em' },
            color: 'text',
          })}
        >
          {identity.statement}
        </p>
        <PrimaryNav className={css({ order: 6, marginTop: { base: '24px', xl: 'auto' } })} />
      </div>
      <PuzzleCard />
    </div>
  )
}
