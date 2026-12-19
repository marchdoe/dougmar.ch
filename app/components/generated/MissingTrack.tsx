import { css } from '../../../styled-system/css'
import { BrandLockup } from '../BrandLockup'
import { interiorLinks, TopBar } from './TopBar'

export function MissingTrack() {
  return (
    <section className={css({ paddingBottom: '96px' })}>
      <TopBar label="Not found" links={interiorLinks} />
      <div
        className={css({
          paddingInline: { base: '16px', md: '32px', xl: '64px' },
          paddingTop: '48px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          gap: '24px',
        })}
      >
        <div className={css({ bg: 'field', color: 'fieldInk', padding: '16px' })}>
          <BrandLockup variant="mark-only-md" mode="original" roleLine />
        </div>
        <h1
          className={css({
            fontFamily: 'display',
            fontWeight: 'bold',
            fontSize: { base: '40px', xl: '72px' },
            lineHeight: '1',
            letterSpacing: '-0.03em',
          })}
        >
          No track by that name
        </h1>
        <a
          href="/work"
          className={css({
            display: 'inline-flex',
            alignItems: 'center',
            minHeight: '44px',
            fontWeight: '700',
            textDecoration: 'underline',
            textUnderlineOffset: '4px',
            textDecorationThickness: '2px',
          })}
        >
          Back to the work
        </a>
      </div>
    </section>
  )
}
