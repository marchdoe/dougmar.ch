import { css, cx } from '../../../styled-system/css'

const paragraph = css({ lineHeight: '1.55', maxWidth: '50ch', '& + &': { marginTop: '16px' } })
const body = css({ fontSize: '18px' })
const opening = css({ fontSize: '22px', fontWeight: '500' })

type ProseProps = { text: string; lead?: boolean }

export function Prose({ text, lead = false }: ProseProps) {
  return (
    <div className={css({ display: 'flex', flexDirection: 'column', gap: '16px' })}>
      {text.split('\n\n').map((part, index) => (
        <p key={part} className={cx(paragraph, lead && index === 0 ? opening : body)}>
          {part}
        </p>
      ))}
    </div>
  )
}
