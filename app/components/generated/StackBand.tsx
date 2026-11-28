import { css } from '../../../styled-system/css'

// accent fails 4.5:1 on dark surface; accentAlt carries the saffron there
const link = css({
  display: 'inline-flex',
  alignItems: 'center',
  minHeight: '44px',
  textStyle: 'sm',
  letterSpacing: 'wide',
  textTransform: 'uppercase',
  fontWeight: 'bold',
  color: { base: 'accentAlt', _light: 'accent' },
  borderBottomWidth: '2px',
  borderBottomStyle: 'solid',
  borderColor: { base: 'accentAlt', _light: 'accent' },
  _hover: { color: 'text', borderColor: 'text' },
})

type Props = { stack?: string[]; liveUrl?: string; githubUrl?: string }

export function StackBand({ stack, liveUrl, githubUrl }: Props) {
  const items = stack ?? []
  return (
    <section
      className={css({
        bg: 'surface',
        color: 'text',
        paddingBlock: 'clamp(32px, 5vw, 72px)',
        paddingInline: '6vw',
        display: { base: 'block', md: 'grid' },
        gridTemplateColumns: { md: 'repeat(12, 1fr)' },
        columnGap: { md: 'clamp(16px, 2vw, 32px)' },
      })}
    >
      <h2
        className={css({
          gridColumn: { md: '1 / 6' },
          fontFamily: 'display',
          fontWeight: 'bold',
          textTransform: 'uppercase',
          textStyle: '2xl',
          marginBottom: { base: '16px', md: '0' },
        })}
      >
        Stack
      </h2>
      <div className={css({ gridColumn: { md: '6 / 13' } })}>
        <ul
          className={css({
            listStyle: 'none',
            margin: '0',
            padding: '0',
            display: 'flex',
            flexWrap: 'wrap',
            columnGap: '20px',
            rowGap: '8px',
          })}
        >
          {items.map((s) => (
            <li
              key={s}
              className={css({
                textStyle: 'sm',
                fontVariant: 'small-caps',
                textTransform: 'lowercase',
                letterSpacing: 'wide',
                color: 'textMuted',
              })}
            >
              {s}
            </li>
          ))}
        </ul>
        <div
          className={css({ display: 'flex', flexWrap: 'wrap', columnGap: '6', marginTop: '16px' })}
        >
          {liveUrl ? (
            <a href={liveUrl} className={link}>
              Visit the live site →
            </a>
          ) : null}
          {githubUrl ? (
            <a href={githubUrl} className={link}>
              Source on GitHub →
            </a>
          ) : null}
        </div>
      </div>
    </section>
  )
}
