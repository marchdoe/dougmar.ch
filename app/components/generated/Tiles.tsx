import { css, cx } from '../../../styled-system/css'

export type Tone = 'plain' | 'nav' | 'name' | 'lions' | 'wings'

// One square. Its size is --c, set by whatever places the word.
const tile = css({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  flex: 'none',
  width: 'var(--c)',
  height: 'var(--c)',
  paddingTop: { base: '.09em', lg: '.15em' },
  borderWidth: { base: '1px', lg: '1.5px' },
  borderStyle: 'solid',
  borderColor: 'bg',
})

const tones: Record<Tone, string> = {
  plain: css({ bg: 'surface', color: 'text' }),
  nav: css({
    bg: 'bg',
    color: 'text',
    boxShadow: { base: 'inset 0 0 0 2px', lg: 'inset 0 0 0 3px' },
  }),
  name: css({ bg: 'text', color: 'surface' }),
  lions: css({ bg: 'accent', color: 'accentText' }),
  wings: css({ bg: 'field', color: 'fieldInk' }),
}

// The dash in a score is drawn as a bar in the tile's own ink.
const scoreBar = css({
  _before: { content: '""', display: 'block', width: '.5em', borderTop: '.1em solid' },
})

export const wordType = css({
  display: 'flex',
  fontFamily: 'display',
  fontWeight: 'bold',
  fontSize: 'calc(var(--c) * .88)',
  lineHeight: '1',
  letterSpacing: '0',
  textTransform: 'uppercase',
  fontVariantNumeric: 'lining-nums',
})

export const tileHover = css({
  '&:hover > span': { bg: 'bgAlt', color: 'text' },
})

export function tiles(text: string, tone: Tone) {
  const squares = Array.from(text, (char, at) => ({ id: `${at}-${char}`, char }))
  return squares.map(({ id, char }) =>
    char === '-' ? (
      <span key={id} className={cx(tile, tones[tone], scoreBar)} />
    ) : (
      <span key={id} className={cx(tile, tones[tone])}>
        {char}
      </span>
    )
  )
}
