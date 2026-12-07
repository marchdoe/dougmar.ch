import { css } from '../../../styled-system/css'
import { identity } from '../../content/about'
import { timeline } from '../../content/timeline'
import { Label } from './Label'

type Entry = (typeof timeline)[number]

function TimelineRow({ entry }: { entry: Entry }) {
  const who = [entry.role, entry.company].filter(Boolean).join(', ')
  return (
    <li
      className={css({
        display: 'grid',
        gridTemplateColumns: { base: '1fr', lg: '120px minmax(0, 1fr)' },
        columnGap: '5',
        rowGap: '1',
        paddingBlock: '12px',
        borderBottomWidth: '1px',
        borderBottomStyle: 'solid',
        borderBottomColor: 'border',
        textAlign: 'left',
        textStyle: 'base',
      })}
    >
      <span
        className={css({
          color: 'accent',
          fontWeight: 'bold',
          textStyle: 'sm',
          fontVariantNumeric: 'tabular-nums',
        })}
      >
        {entry.year}
      </span>
      <span className={css({ display: 'block', minWidth: '0' })}>
        <span className={css({ display: 'block', color: 'text', textStyle: 'base' })}>{who}</span>
        {entry.description ? (
          <span
            className={css({
              display: 'block',
              color: 'textMuted',
              textStyle: 'sm',
              maxWidth: '60ch',
              marginTop: '1',
            })}
          >
            {entry.description}
          </span>
        ) : null}
      </span>
    </li>
  )
}

export function AboutPlate() {
  return (
    <>
      <Label
        className={css({
          color: 'textFaint',
          marginBottom: '14px',
          animation: 'wipe 500ms cubic-bezier(0.16, 1, 0.3, 1) both',
          animationDelay: '80ms',
        })}
      >
        About
      </Label>
      <h1
        className={css({
          fontFamily: 'display',
          fontWeight: 'bold',
          fontVariant: 'small-caps',
          letterSpacing: 'wide',
          fontSize: { base: '26px', lg: '44px' },
          lineHeight: 'tight',
          color: 'text',
          textAlign: 'right',
          animation: 'wipe 500ms cubic-bezier(0.16, 1, 0.3, 1) both',
          animationDelay: '0ms',
        })}
      >
        {identity.name}
      </h1>
      <p
        className={css({
          marginTop: '18px',
          textStyle: 'lede',
          lineHeight: 'normal',
          color: 'textMuted',
          maxWidth: '46ch',
          textAlign: 'left',
          animation: 'wipe 500ms cubic-bezier(0.16, 1, 0.3, 1) both',
          animationDelay: '160ms',
        })}
      >
        {identity.statement}
      </p>
      <div
        className={css({
          width: '100%',
          marginTop: '34px',
          borderTopWidth: '1px',
          borderTopStyle: 'solid',
          borderTopColor: 'borderStrong',
        })}
      >
        <Label
          className={css({
            textAlign: 'right',
            color: 'textFaint',
            paddingTop: '14px',
            paddingBottom: '8px',
          })}
        >
          Record
        </Label>
        <ul>
          {timeline.map((entry) => (
            <TimelineRow key={`${entry.year}${entry.role}${entry.company}`} entry={entry} />
          ))}
        </ul>
      </div>
    </>
  )
}
