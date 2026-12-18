import { css, cx } from '../../../styled-system/css'
import { lbl } from './styles'
import { splitLead } from './text'

export function NarrativeSection({ label, text }: { label: string; text: string }) {
  const parts = splitLead(text)
  return (
    <section className={css({ paddingTop: '48px' })}>
      <h2 className={cx(lbl, css({ color: 'fieldInkMuted', marginBottom: '16px' }))}>{label}</h2>
      <p
        className={css({
          fontFamily: 'display',
          fontSize: { base: '28px', xl: '40px' },
          lineHeight: '1.1',
          color: 'fieldInk',
          maxWidth: '22em',
          marginBottom: '16px',
        })}
      >
        {parts.lead}
      </p>
      {parts.rest ? (
        <p
          className={css({
            fontSize: '17px',
            lineHeight: '1.55',
            maxWidth: '60ch',
            color: 'fieldInk',
          })}
        >
          {parts.rest}
        </p>
      ) : null}
    </section>
  )
}
