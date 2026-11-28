import { css } from '../../../styled-system/css'
import { capabilities, timeline } from '../../content/timeline'
import { SectionHead } from './SectionHead'

type Entry = (typeof timeline)[number]

function TimelineRow({ entry }: { entry: Entry }) {
  const heading = [entry.role, entry.company].filter((s) => s !== '').join(', ')
  return (
    <li
      className={css({
        display: { base: 'block', md: 'grid' },
        gridTemplateColumns: { md: '200px 1fr' },
        columnGap: '32px',
        paddingBlock: 'clamp(16px, 2.5vw, 32px)',
        borderBottomWidth: '1px',
        borderBottomStyle: 'solid',
        borderColor: 'fieldBorder',
        _first: { borderTopWidth: '1px', borderTopStyle: 'solid' },
      })}
    >
      <div
        className={css({
          fontFamily: 'display',
          fontWeight: 'bold',
          fontVariantNumeric: 'tabular-nums',
          textStyle: { base: 'sm', md: 'lg' },
          color: 'fieldInk',
        })}
      >
        {entry.year}
      </div>
      <div>
        <div
          className={css({
            fontFamily: 'body',
            fontWeight: 'semibold',
            textStyle: { base: 'base', md: 'lg' },
            color: 'fieldInk',
            marginTop: { base: '4px', md: '0' },
          })}
        >
          {heading}
        </div>
        {entry.description ? (
          <p
            className={css({
              margin: '0',
              marginTop: '8px',
              textStyle: 'base',
              maxWidth: '62ch',
              color: 'fieldInk',
            })}
          >
            {entry.description}
          </p>
        ) : null}
      </div>
    </li>
  )
}

export function TimelineSection() {
  return (
    <section
      className={css({
        bg: 'field',
        color: 'fieldInk',
        paddingTop: 'clamp(28px, 4vw, 52px)',
        paddingBottom: 'clamp(44px, 6vw, 80px)',
        paddingRight: '6vw',
        paddingLeft: { base: '6vw', md: 'calc(6vw + 40px)' },
        '@supports (animation-timeline: view())': {
          animationName: 'rise',
          animationTimeline: 'view()',
          animationRange: 'entry 0% entry 40%',
          animationFillMode: 'both',
        },
      })}
    >
      <SectionHead heading="Experience" note="2006 to present" />
      <ol className={css({ listStyle: 'none', margin: '0', padding: '0' })}>
        {timeline.map((e) => (
          <TimelineRow key={`${e.year}-${e.company}-${e.role}`} entry={e} />
        ))}
      </ol>
      <SectionHead heading="Capabilities" note="What the work draws on" spaced />
      <ul
        className={css({
          listStyle: 'none',
          margin: '0',
          padding: '0',
          display: 'flex',
          flexWrap: 'wrap',
          columnGap: '24px',
          rowGap: '8px',
        })}
      >
        {capabilities.map((c) => (
          <li
            key={c}
            className={css({
              fontFamily: 'body',
              fontVariant: 'small-caps',
              textTransform: 'lowercase',
              letterSpacing: 'wide',
              textStyle: 'sm',
              fontWeight: 'semibold',
              color: 'fieldInk',
            })}
          >
            {c}
          </li>
        ))}
      </ul>
    </section>
  )
}
