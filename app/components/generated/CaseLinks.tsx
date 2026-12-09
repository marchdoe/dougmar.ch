import { css } from '../../../styled-system/css'

export function CaseLinks({ stack, liveUrl }: { stack: string[]; liveUrl?: string }) {
  return (
    <div
      className={css({ marginTop: '44px', display: 'flex', flexDirection: 'column', gap: '18px' })}
    >
      {stack.length > 0 && (
        <ul
          className={css({ display: 'flex', flexWrap: 'wrap', rowGap: '8px', columnGap: '10px' })}
        >
          {stack.map((item) => (
            <li
              key={item}
              className={css({
                fontSize: '14px',
                fontVariant: 'small-caps',
                textTransform: 'lowercase',
                letterSpacing: 'wide',
                color: 'textMuted',
                borderWidth: '1px',
                borderStyle: 'solid',
                borderColor: 'border',
                borderRadius: 'sm',
                paddingBlock: '5px',
                paddingInline: '10px',
              })}
            >
              {item}
            </li>
          ))}
        </ul>
      )}
      {liveUrl && (
        <a
          href={liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={css({
            display: 'inline-flex',
            alignItems: 'center',
            alignSelf: 'flex-start',
            minHeight: '44px',
            fontSize: '13px',
            fontWeight: 'bold',
            letterSpacing: '0.05em',
            textTransform: 'uppercase',
            color: 'accent',
            borderBottomWidth: '1px',
            borderBottomStyle: 'solid',
            borderBottomColor: 'accent',
          })}
        >
          Visit the live project ↗
        </a>
      )}
    </div>
  )
}
