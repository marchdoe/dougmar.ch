import { css } from '../../../styled-system/css'
import { identity } from '../../content/about'
import { Bracketed } from './Bracketed'
import { type SpecRow, SpecList } from './SpecList'

const DAY: SpecRow[] = [
  { label: 'Proof', value: 'Thursday, 24 December' },
  { label: 'Place', value: 'Aldie, Virginia' },
  { label: 'Air', value: '62.3°F, light drizzle' },
  { label: 'Humidity', value: '99%' },
  { label: 'Daylight', value: '07:32–16:48' },
  { label: 'Christmas', value: 'Tomorrow' },
  { label: 'Pistons', value: 'L 102–129', red: true },
]

export function HomeBody() {
  return (
    <section
      className={css({
        marginTop: { base: '40px', xl: '36px' },
        display: 'grid',
        gridTemplateColumns: {
          base: '1fr',
          md: 'minmax(0, 7fr) minmax(0, 5fr)',
          xl: 'repeat(12, minmax(0, 1fr))',
        },
        gap: { base: '32px', md: '48px', xl: '24px' },
        alignItems: { md: 'start' },
      })}
    >
      <div className={css({ gridColumn: { xl: '1 / span 7' } })}>
        <Bracketed>
          <p
            className={css({
              margin: '0px',
              fontSize: { base: '19px', md: '20px', xl: '22px' },
              lineHeight: { base: '1.55', xl: '1.5' },
              maxWidth: '48ch',
            })}
          >
            {identity.statement}
          </p>
          <span
            className={css({
              display: 'block',
              marginTop: '10px',
              fontFamily: 'display',
              fontSize: '13px',
              lineHeight: '1.3',
              letterSpacing: '0.04em',
              color: 'accent',
            })}
          >
            <span className={css({ fontStyle: 'italic', fontWeight: 'bold' })}>stet.</span> Measure
            held, as drawn
          </span>
        </Bracketed>
      </div>
      <div className={css({ gridColumn: { xl: '9 / span 4' } })}>
        <SpecList rows={DAY} />
      </div>
    </section>
  )
}
