import type { CSSProperties, ReactNode } from 'react'
import { css } from '../../../styled-system/css'

type Props = {
  href: string
  title: string
  year: number
  label: string
  offset: number
  children?: ReactNode
}

const titleBase = css({
  display: 'block',
  gridColumn: { md: 'var(--s, 1) / 9' },
  fontFamily: 'display',
  fontWeight: 'normal',
  textTransform: 'uppercase',
  lineHeight: '0.92',
  letterSpacing: '-0.005em',
  color: 'fieldInk',
  _hover: { color: 'fieldInkMuted' },
})

const sizeShort = css({
  fontSize: {
    base: 'clamp(2rem, 8.5vw, 128px)',
    md: 'clamp(2rem, 6.4vw, 104px)',
    xl: 'clamp(2rem, 8.5vw, 122px)',
  },
})

const sizeLong = css({
  fontSize: { base: 'clamp(2rem, 8.5vw, 128px)', md: 'clamp(2rem, 6.4vw, 104px)' },
})

export function WorkRow({ href, title, year, label, offset, children }: Props) {
  const long = title.length > 8
  return (
    <li
      style={{ '--s': String(offset) } as CSSProperties}
      className={css({
        display: { base: 'block', md: 'grid' },
        gridTemplateColumns: { md: 'repeat(12, 1fr)' },
        columnGap: { md: 'clamp(16px, 2vw, 32px)' },
        alignItems: 'baseline',
        paddingBlock: { base: 'clamp(16px, 2.5vh, 30px)', md: 'clamp(26px, 3.6vh, 52px)' },
        borderBottomWidth: '1px',
        borderBottomStyle: 'solid',
        borderColor: 'fieldBorder',
        _first: { borderTopWidth: '1px', borderTopStyle: 'solid' },
      })}
    >
      <a href={href} className={`${titleBase} ${long ? sizeLong : sizeShort}`}>
        {title}
      </a>
      <div
        className={css({
          display: 'flex',
          flexWrap: 'wrap',
          flexDirection: { base: 'row', md: 'column' },
          gridColumn: { md: '9 / 13' },
          alignSelf: { md: 'center' },
          marginTop: { base: '14px', md: '0' },
          rowGap: '8px',
          columnGap: '22px',
          textStyle: 'sm',
          letterSpacing: 'wide',
          textTransform: 'uppercase',
          color: 'fieldInk',
        })}
      >
        <span
          className={css({
            color: 'fieldInk',
            fontWeight: 'semibold',
            fontVariantNumeric: 'tabular-nums',
          })}
        >
          {year}
        </span>
        <span>{label}</span>
      </div>
      {children ? (
        <div className={css({ gridColumn: { md: 'var(--s, 1) / 10' } })}>{children}</div>
      ) : null}
    </li>
  )
}
