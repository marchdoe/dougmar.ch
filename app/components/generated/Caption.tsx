import { css } from '../../../styled-system/css'

export function Caption({ text, className }: { text: string; className?: string }) {
  return (
    <div className={className}>
      <span
        className={css({
          display: 'inline-block',
          fontSize: '2xs',
          fontWeight: 'bold',
          letterSpacing: 'wider',
          borderWidth: '1px',
          borderStyle: 'solid',
          borderColor: 'textMuted',
          color: 'textMuted',
          paddingBlock: '1px',
          paddingInline: '6px',
          marginBottom: '10px',
          lineHeight: '1.4',
        })}
      >
        CC
      </span>
      <p
        className={css({
          fontSize: { base: '15px', md: '18px', xl: '19px' },
          lineHeight: { base: '1.75', xl: '1.72' },
          fontWeight: 'normal',
          maxWidth: '50ch',
          paddingInline: '8px',
          marginInline: '-8px',
        })}
      >
        <span
          className={css({
            bg: 'surface',
            color: 'text',
            paddingBlock: '3px',
            paddingInline: '8px',
            boxDecorationBreak: 'clone',
          })}
        >
          {text}
        </span>
      </p>
    </div>
  )
}
