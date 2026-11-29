import { css } from '../../../styled-system/css'
import { identity } from '../../content/about'
import { BrandLockup } from '../BrandLockup'

export function AboutMasthead() {
  return (
    <section
      className={css({
        bg: 'bg',
        color: 'text',
        paddingTop: { base: '40px', lg: '96px' },
        paddingBottom: { base: '56px', lg: '96px' },
        paddingInline: { base: '28px', lg: '6vw' },
        display: 'grid',
        gridTemplateColumns: { base: '1fr', lg: '1fr 2fr' },
        rowGap: '48px',
        columnGap: '5vw',
        alignItems: 'start',
      })}
    >
      <BrandLockup variant="stacked-md" mode="original" />
      <div>
        <div
          className={css({
            fontSize: '13px',
            letterSpacing: 'widest',
            textTransform: 'uppercase',
            color: 'textFaint',
            fontWeight: 'bold',
            marginBottom: '24px',
          })}
        >
          About {identity.name}
        </div>
        <h1
          className={css({
            fontFamily: 'display',
            fontWeight: 'light',
            fontSize: 'clamp(22px, 2.4vw, 34px)',
            lineHeight: '1.3',
            letterSpacing: '-0.005em',
            color: { base: 'text', _light: 'field' },
            maxWidth: '34ch',
          })}
        >
          {identity.statement}
        </h1>
      </div>
    </section>
  )
}
