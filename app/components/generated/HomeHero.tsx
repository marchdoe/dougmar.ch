import { css } from '../../../styled-system/css'
import { SignalStamp } from './SignalStamp'

const slot = {
  golf: css({ gridColumn: { md: '1 / 4' }, gridRow: { md: '1' } }),
  weather: css({ gridColumn: { md: '1 / 4' }, gridRow: { md: '2' } }),
  daylight: css({ gridColumn: { md: '1 / 4' }, gridRow: { md: '3' } }),
  lions: css({ gridColumn: { md: '10 / 13' }, gridRow: { md: '1' }, textAlign: { md: 'right' } }),
  moon: css({ gridColumn: { md: '10 / 13' }, gridRow: { md: '2' }, textAlign: { md: 'right' } }),
  market: css({ gridColumn: { md: '10 / 13' }, gridRow: { md: '3' }, textAlign: { md: 'right' } }),
}

const stamps = [
  { label: 'Hero World Challenge · Final', values: ['Scheffler −22', 'Young −20'], cls: slot.golf },
  { label: 'NFL · 6 Dec', values: ['Lions win 20–12'], cls: slot.lions },
  { label: 'Aldie, VA', values: ['Sunny · 44°F'], cls: slot.weather },
  { label: 'Moon', values: ['New moon · 0%'], cls: slot.moon },
  { label: 'Daylight', values: ['9h 20m of light'], cls: slot.daylight },
  { label: 'Market', values: ['SPY 721.14 ▾0.95%'], cls: slot.market },
]

const stampPlace = css({ marginBottom: { base: '4', md: '0' }, alignSelf: { md: 'start' } })

export function HomeHero() {
  return (
    <section
      className={css({
        position: 'relative',
        bg: 'bg',
        paddingInline: { base: '4', md: '6', xl: '8' },
        paddingTop: { base: '2', md: '5' },
        paddingBottom: { base: '6', md: '7' },
        display: { base: 'flex', md: 'grid' },
        flexDirection: 'column',
        gridTemplateColumns: { md: 'repeat(12, minmax(0, 1fr))' },
        gridTemplateRows: { md: 'repeat(3, minmax(0, 1fr))' },
        columnGap: { md: '4' },
        minHeight: { md: '60vh' },
      })}
    >
      <div
        className={css({
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          alignSelf: 'center',
          marginBottom: { base: '6', md: '0' },
          gridColumn: { md: '4 / 10', xl: '3 / 11' },
          gridRow: { md: '1 / 4' },
        })}
      >
        {/* mockup sets the quote at 94px at 1440 */}
        <h1
          className={css({
            fontFamily: 'display',
            fontWeight: 'normal',
            textStyle: { base: '2xl', md: '3xl', xl: '4xl' },
            fontSize: { xl: '94px' },
            lineHeight: 'tight',
            textTransform: 'lowercase',
            textAlign: 'center',
            color: 'text',
            maxWidth: { base: 'none', md: '16ch' },
            marginInline: 'auto',
            animation: 'rise 500ms cubic-bezier(0.16, 1, 0.3, 1) both',
            animationDelay: '0ms',
          })}
        >
          Normality is a paved road: It's comfortable to walk, but no flowers grow on it.
        </h1>
        <span
          aria-hidden="true"
          className={css({
            display: 'block',
            width: '14px',
            height: '14px',
            borderRadius: 'full',
            bg: 'accent',
            marginTop: { base: '3', md: '5' },
            marginBottom: { base: '2', md: '4' },
            animation: 'rise 500ms cubic-bezier(0.16, 1, 0.3, 1) both',
            animationDelay: '80ms',
          })}
        />
        <p
          className={css({
            fontFamily: 'display',
            fontWeight: 'bold',
            fontVariant: 'small-caps',
            textTransform: 'lowercase',
            textStyle: { base: 'md', md: 'xl' },
            letterSpacing: 'wide',
            color: 'accent',
            animation: 'rise 500ms cubic-bezier(0.16, 1, 0.3, 1) both',
            animationDelay: '160ms',
          })}
        >
          Vincent van Gogh
        </p>
      </div>
      {stamps.map((s) => (
        <div key={s.label} className={s.cls}>
          <SignalStamp label={s.label} values={s.values} className={stampPlace} />
        </div>
      ))}
    </section>
  )
}
