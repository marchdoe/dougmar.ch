import { css } from '../../../styled-system/css'

function splitLead(text: string): [string, string] {
  const i = text.indexOf('. ')
  return i > 0 ? [text.slice(0, i + 1), text.slice(i + 2)] : [text, '']
}

export function CaseSection({ label, text }: { label: string; text: string }) {
  const [lead, rest] = splitLead(text)
  return (
    <div
      className={css({
        display: 'grid',
        gridTemplateColumns: { base: '1fr', lg: '5fr 7fr' },
        columnGap: '64px',
        paddingTop: '40px',
      })}
    >
      <div>
        <div
          className={css({
            fontSize: '13px',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            fontWeight: '600',
            color: 'fieldInkMuted',
            marginBottom: '12px',
          })}
        >
          {label}
        </div>
        <p
          className={css({
            fontFamily: 'display',
            fontWeight: 'light',
            fontSize: { base: '24px', lg: '30px' },
            lineHeight: '1.25',
            maxWidth: '22em',
          })}
        >
          {lead}
        </p>
      </div>
      {rest ? (
        <p
          className={css({
            fontSize: { base: '17px', lg: '18px' },
            lineHeight: '1.55',
            maxWidth: '52ch',
            marginTop: { base: '16px', lg: '29px' },
          })}
        >
          {rest}
        </p>
      ) : null}
    </div>
  )
}
