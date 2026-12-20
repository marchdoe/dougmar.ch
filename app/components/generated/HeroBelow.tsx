import { css } from '../../../styled-system/css'
import { identity } from '../../content/about'
import { Conditions } from './Conditions'
import { HeroNav } from './HeroNav'

export function HeroBelow() {
  return (
    <div
      className={css({
        display: { base: 'block', lg: 'grid' },
        gridTemplateColumns: { lg: 'repeat(12, 1fr)' },
        columnGap: { lg: '32px' },
        alignItems: { lg: 'start' },
        marginTop: { base: '44px', lg: '72px' },
      })}
    >
      <div className={css({ gridColumn: { lg: '1 / span 6' } })}>
        <p
          className={css({
            fontSize: { base: '18px', sm: '20px' },
            lineHeight: '1.55',
            maxWidth: { base: '34em', lg: '31em' },
            color: 'text',
          })}
        >
          {identity.statement}
        </p>
      </div>
      <div
        className={css({
          display: { base: 'none', lg: 'block' },
          gridColumn: { lg: '7 / span 3' },
        })}
      >
        <Conditions
          full
          className={css({ gridTemplateColumns: '1fr 1fr', rowGap: '18px', columnGap: '24px' })}
        />
      </div>
      <div
        className={css({
          display: { base: 'none', lg: 'block' },
          gridColumn: { lg: '10 / span 3' },
        })}
      >
        <HeroNav label="Primary, wide" className={css({ width: '100%' })} />
      </div>
    </div>
  )
}
