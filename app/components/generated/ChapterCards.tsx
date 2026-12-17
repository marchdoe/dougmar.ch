import { css, cx } from '../../../styled-system/css'
import type { Chapter } from './chapters'

const tones = {
  dark: {
    box: css({ bg: 'surface', borderColor: 'border' }),
    n: css({ color: 'accent' }),
    yr: css({ bg: 'field', color: 'fieldInk' }),
  },
  cream: {
    box: css({ bg: 'field', borderColor: 'field' }),
    n: css({ color: 'fieldInk' }),
    yr: css({ bg: 'surface', color: 'text' }),
  },
  gold: {
    box: css({ bg: 'accent', borderColor: 'accent' }),
    n: css({ color: 'accentText' }),
    yr: css({ bg: 'surface', color: 'text' }),
  },
}

function toneFor(c: Chapter) {
  if (c.project.depth === 'lightweight') return tones.dark
  return c.project.type.toLowerCase() === 'founder' ? tones.cream : tones.gold
}

const thumbBase = css({
  position: 'relative',
  display: 'flex',
  alignItems: 'flex-start',
  borderWidth: '1px',
  borderStyle: 'solid',
  paddingBlock: { base: '6px', md: '10px' },
  paddingInline: { base: '8px', md: '12px' },
})
const thumbPlain = css({ aspectRatio: '16/9' })
const thumbFeature = css({ aspectRatio: { base: '16/9', xl: '3.71/1' } })
const numBase = css({
  fontFamily: 'display',
  fontStyle: 'italic',
  fontWeight: 'bold',
  lineHeight: '1',
})
const numPlain = css({ fontSize: { base: '26px', md: '48px' } })
const numFeature = css({ fontSize: { base: '26px', md: '96px', xl: '128px' } })
const yrBase = css({
  position: 'absolute',
  right: { base: '6px', md: '10px' },
  bottom: { base: '6px', md: '10px' },
  fontSize: { base: '2xs', md: 'xs' },
  fontWeight: 'bold',
  letterSpacing: '0.04em',
  paddingBlock: { base: '1px', md: '2px' },
  paddingInline: { base: '5px', md: '7px' },
  lineHeight: '1.4',
})
const typeLabel = css({
  display: 'block',
  marginTop: '6px',
  fontSize: 'xs',
  fontWeight: 'bold',
  letterSpacing: '0.09em',
  textTransform: 'uppercase',
  color: 'textMuted',
})
const titleBase = css({
  fontFamily: 'display',
  fontStyle: 'italic',
  fontWeight: 'bold',
  lineHeight: '1.02',
  letterSpacing: '-0.01em',
  color: 'text',
})
const textCol = css({ minWidth: '0' })
const hover = css({
  minHeight: '44px',
  color: 'text',
  _hover: { color: 'text' },
  '&:hover h3': { color: 'accent' },
  '&:hover [data-thumb]': {
    outlineWidth: '3px',
    outlineStyle: 'solid',
    outlineColor: 'accent',
    outlineOffset: '3px',
  },
})

function Thumb({ chapter, feature }: { chapter: Chapter; feature: boolean }) {
  const tone = toneFor(chapter)
  return (
    <div data-thumb="" className={cx(thumbBase, tone.box, feature ? thumbFeature : thumbPlain)}>
      <span className={cx(numBase, tone.n, feature ? numFeature : numPlain)}>{chapter.n}</span>
      <span className={cx(yrBase, tone.yr)}>{chapter.project.year}</span>
    </div>
  )
}

export function FeatureCard({ chapter }: { chapter: Chapter }) {
  return (
    <li className={css({ minWidth: '0', gridColumn: { md: '1 / -1', xl: 'span 2' } })}>
      <a
        href={`/work/${chapter.project.slug}`}
        className={cx(
          hover,
          css({
            display: 'grid',
            gridTemplateColumns: {
              base: '96px minmax(0, 1fr)',
              md: 'minmax(0, 1.2fr) minmax(0, 1fr)',
              xl: 'minmax(0, 1fr)',
            },
            gap: { base: '12px', md: '28px', xl: '12px' },
            alignItems: { base: 'center', md: 'end', xl: 'start' },
          })
        )}
      >
        <Thumb chapter={chapter} feature />
        <div className={textCol}>
          <h3
            className={cx(titleBase, css({ fontSize: { base: '22px', md: '48px', xl: '56px' } }))}
          >
            {chapter.project.title}
          </h3>
          <span className={typeLabel}>{chapter.project.type}</span>
        </div>
      </a>
    </li>
  )
}

export function ChapterCard({ chapter }: { chapter: Chapter }) {
  return (
    <li className={css({ minWidth: '0' })}>
      <a
        href={`/work/${chapter.project.slug}`}
        className={cx(
          hover,
          css({
            display: 'grid',
            gridTemplateColumns: { base: '96px minmax(0, 1fr)', md: 'minmax(0, 1fr)' },
            gap: { base: '12px', md: '12px' },
            alignItems: { base: 'center', md: 'start' },
          })
        )}
      >
        <Thumb chapter={chapter} feature={false} />
        <div className={textCol}>
          <h3
            className={cx(titleBase, css({ fontSize: { base: '22px', md: '32px', xl: '34px' } }))}
          >
            {chapter.project.title}
          </h3>
          <span className={typeLabel}>{chapter.project.type}</span>
        </div>
      </a>
    </li>
  )
}
