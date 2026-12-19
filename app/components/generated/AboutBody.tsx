import { css, cx } from '../../../styled-system/css'
import { identity } from '../../content/about'
import { capabilities, timeline } from '../../content/timeline'
import { capClass, h2Class, sectionClass } from './cap'

type Entry = (typeof timeline)[number]

export function NotesSection() {
  return (
    <section className={sectionClass}>
      <div className={cx(capClass, css({ color: 'textMuted' }))}>Liner notes</div>
      <p
        className={css({
          fontSize: { base: '16px', md: '18px' },
          lineHeight: '1.6',
          maxWidth: '36em',
        })}
      >
        {identity.statement}
      </p>
    </section>
  )
}

function TimelineRow({ entry, index }: { entry: Entry; index: number }) {
  return (
    <li
      className={css({
        display: 'grid',
        gridTemplateColumns: { base: '34px minmax(0, 1fr)', md: '56px minmax(0, 1fr) 200px' },
        gridTemplateAreas: { base: '"no year" "no body"', md: '"no body year"' },
        columnGap: '16px',
        rowGap: '4px',
        alignItems: 'baseline',
        paddingBlock: { base: '14px', xl: '18px' },
        borderBottom: '1px solid',
        borderBottomColor: 'borderStrong',
        fontSize: '16px',
      })}
    >
      <span
        className={css({
          gridArea: 'no',
          fontWeight: '700',
          fontSize: { base: '14px', xl: '16px' },
          color: 'textMuted',
        })}
      >
        {String(index + 1).padStart(2, '0')}
      </span>
      <span
        className={css({
          gridArea: 'year',
          color: 'textMuted',
          fontWeight: '700',
          fontFamily: { base: 'body', md: 'display' },
          fontSize: { base: '14px', md: '20px' },
          letterSpacing: { base: '0.06em', md: '-0.01em' },
          textTransform: { base: 'uppercase', md: 'none' },
          textAlign: { base: 'left', md: 'right' },
        })}
      >
        {entry.year}
      </span>
      <div className={css({ gridArea: 'body', minWidth: '0' })}>
        <div
          className={css({
            fontFamily: { base: 'body', md: 'display' },
            fontWeight: '700',
            fontSize: { base: '16px', md: '28px', xl: '32px' },
            lineHeight: '1.15',
            letterSpacing: { base: 'normal', md: '-0.02em' },
          })}
        >
          {entry.role}
        </div>
        <div
          className={css({
            fontSize: { base: '16px', md: '18px' },
            color: 'textMuted',
            marginTop: '4px',
          })}
        >
          {entry.company}
        </div>
        {entry.description ? (
          <p
            className={css({
              fontSize: '16px',
              lineHeight: '1.6',
              maxWidth: '34em',
              marginTop: '8px',
            })}
          >
            {entry.description}
          </p>
        ) : null}
      </div>
    </li>
  )
}

export function CareerSection() {
  return (
    <section className={sectionClass}>
      <div>
        <h2 className={h2Class}>Career</h2>
        <div
          className={cx(capClass, css({ color: 'textMuted', marginTop: '12px' }))}
        >{`${timeline.length} tracks`}</div>
      </div>
      <ol
        className={css({
          listStyle: 'none',
          borderTop: '3px solid',
          borderTopColor: 'borderStrong',
        })}
      >
        {timeline.map((entry, index) => (
          <TimelineRow
            key={`${entry.year}-${entry.company}-${entry.role}`}
            entry={entry}
            index={index}
          />
        ))}
      </ol>
    </section>
  )
}

export function CapabilitiesSection() {
  return (
    <section className={sectionClass}>
      <h2 className={h2Class}>Capabilities</h2>
      <ul
        className={css({
          listStyle: 'none',
          display: 'grid',
          gridTemplateColumns: { base: 'minmax(0, 1fr)', md: 'repeat(2, minmax(0, 1fr))' },
          columnGap: '32px',
          borderTop: '3px solid',
          borderTopColor: 'borderStrong',
        })}
      >
        {capabilities.map((item) => (
          <li
            key={item}
            className={css({
              fontFamily: 'body',
              fontSize: '16px',
              paddingBlock: '12px',
              borderBottom: '1px solid',
              borderBottomColor: 'borderStrong',
            })}
          >
            {item}
          </li>
        ))}
      </ul>
    </section>
  )
}
