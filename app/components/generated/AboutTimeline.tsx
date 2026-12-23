import { css } from '../../../styled-system/css'
import { Label } from './Label'
import { joinParts } from './shared'

type Entry = { year: string; role: string; company: string; description: string }

export function AboutTimeline({ entries }: { entries: Entry[] }) {
  return (
    <section className={css({ paddingTop: '6' })}>
      <div
        className={css({
          borderTop: '2px solid',
          borderTopColor: 'borderStrong',
          paddingTop: '2',
          marginBottom: '2',
        })}
      >
        <h2 className={css({ fontFamily: 'display', fontWeight: 'bold', textStyle: 'lg' })}>
          Chronology
        </h2>
      </div>
      <ul className={css({ listStyle: 'none' })}>
        {entries.map((e) => (
          <li
            key={`${e.year}${e.role}${e.company}`}
            className={css({
              display: { base: 'block', md: 'grid' },
              gridTemplateColumns: { md: '200px 1fr', xl: '260px 1fr' },
              columnGap: '24px',
              paddingBlock: '4',
              borderTop: '1px solid',
              borderTopColor: 'border',
            })}
          >
            <div
              className={css({
                fontFamily: 'display',
                fontWeight: 'bold',
                color: 'accent',
                fontSize: { base: 'md', xl: 'lg' },
                lineHeight: '1.1',
                minWidth: '0',
                marginBottom: { base: '2', md: '0' },
              })}
            >
              {e.year}
            </div>
            <div className={css({ minWidth: '0' })}>
              <p
                className={css({
                  fontSize: { base: 'base', md: 'lede' },
                  fontWeight: 'bold',
                  lineHeight: '1.4',
                  maxWidth: '60ch',
                })}
              >
                {joinParts([e.role, e.company], ', ')}
              </p>
              {e.description ? (
                <p
                  className={css({
                    textStyle: 'base',
                    color: 'textMuted',
                    marginTop: '2',
                    maxWidth: '60ch',
                    lineHeight: '1.55',
                  })}
                >
                  {e.description}
                </p>
              ) : null}
            </div>
          </li>
        ))}
      </ul>
      <Label className={css({ display: 'none' })}>end</Label>
    </section>
  )
}
