import { css } from '../../../styled-system/css'

const btn = css({
  minHeight: '44px',
  minWidth: '44px',
  display: 'inline-flex',
  alignItems: 'center',
  paddingInline: { base: '12px', md: '18px' },
  borderWidth: '1px',
  borderStyle: 'solid',
  borderColor: 'text',
  fontWeight: 'bold',
  fontSize: 'sm',
  letterSpacing: 'wider',
  textTransform: 'uppercase',
  color: 'text',
  flex: 'none',
  _hover: { bg: 'accent', color: 'accentText', borderColor: 'accent' },
})

export function Controls({ time }: { time: string }) {
  return (
    <div
      className={css({
        display: 'flex',
        alignItems: 'center',
        gap: { base: '6px', md: '8px' },
        marginTop: '12px',
      })}
    >
      <span
        aria-hidden="true"
        className={css({
          width: '44px',
          height: '44px',
          display: 'grid',
          placeItems: 'center',
          borderWidth: '1px',
          borderStyle: 'solid',
          borderColor: 'text',
          flex: 'none',
        })}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 16 16"
          className={css({ width: '16px', height: '16px', fill: 'text' })}
        >
          <path d="M3 1.5v13l11-6.5z" />
        </svg>
      </span>
      <span
        className={css({
          fontFamily: 'display',
          fontWeight: 'bold',
          fontStyle: 'italic',
          fontSize: { base: '15px', md: '16px' },
          color: 'text',
          marginRight: 'auto',
          paddingLeft: '4px',
          whiteSpace: 'nowrap',
        })}
      >
        {time}
      </span>
      <span
        className={css({
          display: { base: 'none', md: 'inline-block' },
          fontSize: '2xs',
          fontWeight: 'bold',
          letterSpacing: 'wider',
          textTransform: 'uppercase',
          borderWidth: '1px',
          borderStyle: 'solid',
          borderColor: 'textFaint',
          color: 'textFaint',
          paddingBlock: '2px',
          paddingInline: '6px',
        })}
      >
        Replay
      </span>
      <a href="/work" className={btn}>
        Work
      </a>
      <a href="/about" className={btn}>
        About
      </a>
    </div>
  )
}
