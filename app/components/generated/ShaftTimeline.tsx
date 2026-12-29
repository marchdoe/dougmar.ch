import { css } from '../../../styled-system/css'
import { timeline } from '../../content/timeline'
import { SectionHead } from './SectionHead'

type Entry = (typeof timeline)[number]

/** A straight shaft and its J handle. Right edge on a phone, between year and role above it. */
function StraightShaft() {
  return (
    <>
      <div
        aria-hidden="true"
        className={css({
          position: 'absolute',
          top: '0',
          bottom: { base: '90px', md: '140px' },
          left: { base: 'auto', md: '171px', xl: '243px' },
          right: { base: '40px', md: 'auto' },
          width: { base: '7px', md: '10px' },
          bg: 'text',
        })}
      />
      <svg
        className={css({
          position: 'absolute',
          bottom: '0',
          left: { base: 'auto', md: '160px', xl: '232px' },
          right: { base: '-10px', md: 'auto' },
          width: { base: '64px', md: '100px' },
          height: { base: '109px', md: '170px' },
        })}
        viewBox="0 0 100 170"
        fill="none"
        aria-hidden="true"
      >
        <path
          className={css({ stroke: 'accent' })}
          strokeWidth={24}
          strokeLinecap="round"
          d="M16 14V116A32 32 0 0 0 80 116"
        />
      </svg>
    </>
  )
}

function TimelineRow({ entry }: { entry: Entry }) {
  return (
    <li
      className={css({
        display: 'grid',
        gridTemplateColumns: {
          base: 'minmax(0, 1fr)',
          md: '140px minmax(0, 1fr)',
          xl: '200px minmax(0, 1fr)',
        },
        columnGap: { md: '72px', xl: '96px' },
        rowGap: '4px',
        paddingBottom: { base: '24px', md: '32px' },
      })}
    >
      <span
        className={css({
          color: 'textMuted',
          fontWeight: '600',
          fontSize: { base: '14px', md: '16px', xl: '18px' },
          lineHeight: '1.5',
        })}
      >
        {entry.year}
      </span>
      <div>
        <h3
          className={css({
            fontWeight: 'bold',
            fontSize: { base: '16px', md: '20px', xl: '24px' },
            lineHeight: '1.25',
            letterSpacing: '-0.02em',
          })}
        >
          {entry.role}
        </h3>
        <p
          className={css({
            margin: '0',
            fontSize: { base: '16px', xl: '18px' },
            lineHeight: '1.4',
          })}
        >
          {entry.company}
        </p>
        {entry.description ? (
          <p
            className={css({
              color: 'textMuted',
              fontSize: '16px',
              lineHeight: '1.5',
              marginTop: '8px',
              marginBottom: '0',
              maxWidth: '540px',
            })}
          >
            {entry.description}
          </p>
        ) : null}
      </div>
    </li>
  )
}

export function ShaftTimeline() {
  return (
    <section
      className={css({
        boxSizing: 'border-box',
        width: '100%',
        maxWidth: '1600px',
        marginInline: 'auto',
        paddingInline: { base: '16px', md: '32px', xl: '48px' },
        paddingBottom: { base: '56px', md: '80px', xl: '112px' },
      })}
    >
      <SectionHead title="Experience" />
      <div
        className={css({
          position: 'relative',
          marginTop: '24px',
          paddingRight: { base: '64px', md: '0' },
          paddingBottom: { base: '110px', md: '160px' },
        })}
      >
        <StraightShaft />
        <ol className={css({ listStyle: 'none', margin: '0', padding: '0' })}>
          {timeline.map((entry) => (
            <TimelineRow key={`${entry.year} ${entry.role} ${entry.company}`} entry={entry} />
          ))}
        </ol>
      </div>
    </section>
  )
}
