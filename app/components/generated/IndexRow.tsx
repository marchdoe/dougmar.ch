import { css } from '../../../styled-system/css'

type Props = {
  title: string
  href: string
  type: string
  year: number
  body?: string
  linkLabel: string
  featured?: boolean
}

export function IndexRow({ title, href, type, year, body, linkLabel, featured }: Props) {
  return (
    <div
      className={css({
        display: 'grid',
        gridTemplateColumns: { base: 'minmax(0, 1fr)', md: 'minmax(0, 1fr) auto' },
        columnGap: '4',
        rowGap: '1',
        alignItems: 'baseline',
        paddingBlock: 'clamp(16px, 2.4vh, 24px)',
        borderBottomWidth: '1px',
        borderBottomStyle: 'solid',
        borderBottomColor: 'border',
      })}
    >
      <h3
        className={css({
          fontFamily: 'display',
          fontWeight: 'normal',
          textStyle: featured ? '4xl' : '3xl',
          lineHeight: '1',
          letterSpacing: 'tight',
          color: 'text',
          minWidth: '0',
        })}
      >
        <a href={href} className={css({ _hover: { color: 'accent' } })}>
          {title}
        </a>
      </h3>
      <div
        className={css({
          display: 'flex',
          flexWrap: 'wrap',
          gap: '14px',
          alignItems: 'baseline',
          justifySelf: { base: 'start', md: 'end' },
          textStyle: 'sm',
        })}
      >
        <span
          className={css({
            textStyle: '2xs',
            fontWeight: 'bold',
            letterSpacing: 'wider',
            textTransform: 'uppercase',
            color: 'textFaint',
          })}
        >
          {type}
        </span>
        <span
          className={css({
            fontVariantNumeric: 'tabular-nums',
            fontWeight: 'bold',
            color: 'accent',
          })}
        >
          {year}
        </span>
      </div>
      {body ? (
        <p
          className={css({
            gridColumn: '1 / -1',
            maxWidth: '58ch',
            marginTop: '6px',
            textStyle: 'base',
            lineHeight: 'normal',
            color: 'textMuted',
          })}
        >
          {body}
        </p>
      ) : null}
      <a
        href={href}
        className={css({
          gridColumn: '1 / -1',
          justifySelf: 'start',
          display: 'inline-flex',
          alignItems: 'center',
          minHeight: '44px',
          textStyle: '2xs',
          fontWeight: 'bold',
          letterSpacing: 'wide',
          textTransform: 'uppercase',
          color: 'accentAlt',
        })}
      >
        {linkLabel} →
      </a>
    </div>
  )
}
