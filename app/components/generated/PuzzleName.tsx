import { css, cx } from '../../../styled-system/css'
import { identity } from '../../content/about'
import { Word, placed, spot } from './Word'

// The heading's box spans both words; each word is placed inside it.
const nameBox = css({
  margin: '0',
  width: { base: 'calc(var(--c) * 5)', sm: 'calc(var(--c) * 10)' },
  height: { base: 'calc(var(--c) * 5)', sm: 'var(--c)' },
})

const role = css({
  margin: '0',
  fontFamily: 'display',
  fontWeight: 'bold',
  fontSize: { base: '23px', sm: 'clamp(17px, 2.2vw, 34px)' },
  lineHeight: '1.08',
  maxWidth: { base: 'calc(var(--c) * 4.5)', sm: 'calc(var(--c) * 2.85)' },
  transform: { sm: 'translateY(-100%)' },
})

// The paragraph holds its own transform, so the entrance runs on the text inside it.
const roleText = css({
  display: 'block',
  animation: 'settle 500ms cubic-bezier(0.16, 1, 0.3, 1) both',
  animationDelay: '80ms',
})

const day = css({
  margin: '0',
  fontSize: { base: '14px', sm: '12px', lg: '15px' },
  lineHeight: '1.35',
  fontWeight: '500',
  color: 'textMuted',
  animation: 'settle 500ms cubic-bezier(0.16, 1, 0.3, 1) both',
  animationDelay: '160ms',
})

const wideBreak = css({ display: { base: 'none', sm: 'inline' } })

export function PuzzleName() {
  return (
    <>
      <h1 className={cx(placed, nameBox)} style={spot({ mx: 0, my: 0, x: 2, y: 5 })}>
        <Word text="Doug" tone="name" at={{ mx: 0, my: 0, x: 0, y: 0 }} />{' '}
        <Word text="March" tone="name" at={{ mx: 0, my: 4, x: 5, y: 0 }} />
      </h1>
      <p className={cx(placed, role)} style={spot({ mx: 1.35, my: 2.15, x: 4.12, y: 4.82 })}>
        <span className={roleText}>{identity.role.replace('& ', '&\u00a0')}</span>
      </p>
      <p className={cx(placed, day)} style={spot({ mx: 1.35, my: 1.4, x: 0, y: 1.25 })}>
        Tuesday
        <br className={wideBreak} /> 29 Dec
        <br className={wideBreak} /> 2026
      </p>
    </>
  )
}
