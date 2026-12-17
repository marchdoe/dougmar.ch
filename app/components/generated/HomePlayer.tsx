import type { CSSProperties } from 'react'
import { css } from '../../../styled-system/css'
import { type Chapter, chapterList, markFor, pct, yearSpan } from './chapters'
import { Controls } from './Controls'
import { Track } from './Track'

const markLeft = css({
  position: 'absolute',
  bottom: '0',
  left: 'var(--x)',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
})
const markRight = css({
  position: 'absolute',
  bottom: '0',
  left: 'var(--x)',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-end',
  transform: 'translateX(-100%)',
})
const markLink = css({
  display: 'flex',
  alignItems: 'baseline',
  gap: '8px',
  whiteSpace: 'nowrap',
  minHeight: '28px',
  paddingBlock: '4px',
  fontFamily: 'display',
  fontStyle: 'italic',
  fontWeight: 'bold',
  fontSize: '20px',
  lineHeight: '1',
  color: 'text',
  _hover: { color: 'accent' },
})

function Mark({ chapter, min, max }: { chapter: Chapter; min: number; max: number }) {
  const m = markFor(chapter.project.slug)
  const vars = { '--x': pct(chapter.project.year, min, max), '--stem': m.stem } as CSSProperties
  return (
    <div style={vars} className={m.right ? markRight : markLeft}>
      <a href={`/work/${chapter.project.slug}`} className={markLink}>
        <i
          className={css({
            fontStyle: 'normal',
            fontFamily: 'body',
            fontWeight: 'bold',
            fontSize: '2xs',
            letterSpacing: 'wider',
            color: 'accent',
          })}
        >
          {chapter.n}
        </i>
        {chapter.project.title}
      </a>
      <span className={css({ width: '2px', height: 'var(--stem)', bg: 'textMuted' })} />
    </div>
  )
}

export function HomePlayer() {
  const chapters = chapterList()
  const { min, max } = yearSpan(chapters)
  const mid = chapters[0]?.project.year ?? min
  const ticks = [...new Set(chapters.map((c) => c.project.year))]
    .filter((y) => y !== min && y !== max)
    .map((y) => ({ key: String(y), x: pct(y, min, max) }))
  return (
    <nav
      aria-label="Main"
      className={css({
        bg: 'surface',
        borderTop: '1px solid',
        borderTopColor: 'border',
        paddingTop: { base: '14px', md: '18px', xl: '0' },
        paddingBottom: { base: '16px', md: '18px', xl: '20px' },
        paddingInline: { base: '16px', md: '32px', xl: '56px' },
      })}
    >
      <div
        className={css({
          display: { base: 'none', xl: 'block' },
          position: 'relative',
          height: '104px',
        })}
      >
        {chapters.map((c) => (
          <Mark key={c.project.slug} chapter={c} min={min} max={max} />
        ))}
      </div>
      <div className={css({ marginTop: { base: '6px', xl: '0' } })}>
        <Track ticks={ticks} />
      </div>
      <div
        aria-hidden="true"
        className={css({
          position: 'relative',
          height: '18px',
          fontSize: '2xs',
          fontWeight: 'bold',
          letterSpacing: 'wider',
          color: 'textFaint',
          marginTop: '8px',
        })}
      >
        <span className={css({ position: 'absolute', top: '0', left: '0' })}>{min}</span>
        <span
          style={{ '--x': pct(mid, min, max) } as CSSProperties}
          className={css({
            position: 'absolute',
            top: '0',
            left: 'var(--x)',
            transform: 'translateX(-50%)',
          })}
        >
          {mid}
        </span>
        <span className={css({ position: 'absolute', top: '0', right: '0' })}>{max}</span>
      </div>
      <Controls time={`${max} / ${min}`} />
    </nav>
  )
}
