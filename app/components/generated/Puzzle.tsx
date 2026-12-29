import { css } from '../../../styled-system/css'
import { BrandLockup } from '../BrandLockup'
import { ClueNumbers } from './ClueNumbers'
import { PuzzleName } from './PuzzleName'
import { Scores } from './Scores'
import { Word } from './Word'
import { answers } from './answers'

const grid = css({
  position: 'relative',
  marginTop: { base: '12px', sm: '28px', lg: '40px' },
  marginInline: { base: '4px', sm: 'auto' },
  width: { sm: 'calc(var(--c) * 16)' },
  height: { base: 'calc(var(--c) * 31)', sm: 'calc(var(--c) * 18)' },
})

const mark = css({
  position: 'absolute',
  zIndex: 2,
  top: '0',
  left: {
    base: 'calc(var(--c) * 6)',
    sm: 'calc(var(--c) * 14)',
    xl: 'calc(var(--c) * 15)',
  },
  width: { base: 'calc(var(--c) * 2)', xl: 'var(--c)' },
  height: { base: 'calc(var(--c) * 2)', xl: 'var(--c)' },
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  bg: 'surface',
  borderWidth: '1px',
  borderStyle: 'solid',
  borderColor: 'bg',
})

export function Puzzle() {
  return (
    <div data-puzzle="" className={grid}>
      <a href="/" aria-label="Doug March, home" className={mark}>
        <BrandLockup variant="mark-only-md" mode="original" />
      </a>
      <PuzzleName />
      <Word
        text="Work"
        label="Work"
        href="/work"
        tone="nav"
        flow="down"
        at={{ mx: 3, my: 6, x: 3, y: 0 }}
      />
      <Word
        text="About"
        label="About"
        href="/about"
        tone="nav"
        flow="downPhone"
        at={{ mx: 7, my: 10, x: 7, y: 2 }}
      />
      <Scores />
      {answers.map((answer) => (
        <Word
          key={answer.slug}
          text={answer.squares}
          label={answer.title}
          href={answer.href}
          flow={answer.flow}
          at={answer.at}
        />
      ))}
      <ClueNumbers />
    </div>
  )
}
