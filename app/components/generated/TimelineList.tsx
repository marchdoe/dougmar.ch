import { css } from '../../../styled-system/css'
import { timeline } from '../../content/timeline'
import { Reveal } from './Reveal'
import { SectionLabel } from './SectionLabel'

type Entry = (typeof timeline)[number]

function TimelineRow({ entry }: { entry: Entry }) {
  return (
    <div
      className={css({
        display: 'grid',
        gridTemplateColumns: { base: '1fr', md: '140px 1fr' },
        columnGap: '24px',
        rowGap: '6px',
        paddingBlock: '20px',
        borderTopWidth: '1px',
        borderTopStyle: 'solid',
        borderTopColor: 'border',
        _last: {
          borderBottomWidth: '1px',
          borderBottomStyle: 'solid',
          borderBottomColor: 'border',
        },
      })}
    >
      <div
        className={css({
          fontFamily: 'display',
          fontWeight: 'bold',
          fontSize: 'sm',
          // dark scheme: accent sits under 4.5:1 on bg, accentAlt clears it
          color: { base: 'accent', _dark: 'accentAlt' },
          paddingTop: { md: '6px' },
        })}
      >
        {entry.year}
      </div>
      <div>
        <div
          className={css({
            fontFamily: 'display',
            fontWeight: 'bold',
            fontSize: { base: 'base', md: 'xl' },
            lineHeight: 'snug',
            textTransform: 'uppercase',
            letterSpacing: '0.01em',
          })}
        >
          {entry.role}
        </div>
        <div
          className={css({
            marginTop: '4px',
            fontSize: '13px',
            fontWeight: 'bold',
            letterSpacing: '0.09em',
            textTransform: 'uppercase',
            color: 'textMuted',
          })}
        >
          {entry.company}
        </div>
        {entry.description ? (
          <p
            className={css({
              marginTop: '12px',
              fontSize: 'base',
              maxWidth: '60ch',
              color: 'text',
            })}
          >
            {entry.description}
          </p>
        ) : null}
      </div>
    </div>
  )
}

export function TimelineList() {
  return (
    <Reveal label="Experience">
      <div
        className={css({
          paddingTop: { base: '48px', md: '72px' },
          paddingBottom: '8px',
          paddingInline: { base: '24px', md: '5vw' },
        })}
      >
        <SectionLabel>Experience</SectionLabel>
        {timeline.map((entry) => (
          <TimelineRow key={`${entry.year}-${entry.role}-${entry.company}`} entry={entry} />
        ))}
      </div>
    </Reveal>
  )
}
