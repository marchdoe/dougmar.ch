import type { CSSProperties, ReactNode } from 'react'
import { css, cx } from '../../../styled-system/css'
import { tiles, wordType } from './Tiles'

const wrap = css({
  width: '100%',
  maxWidth: '1536px',
  marginInline: 'auto',
  paddingInline: { base: '20px', sm: '32px', lg: '48px' },
  paddingTop: { base: '44px', lg: '64px' },
})

// --n is the count of squares in the title, so the longest one still fits its line.
const title = css({
  '--c': {
    base: 'min(calc((100vw - 40px) / var(--n)), 44px)',
    sm: 'min(calc((100vw - 80px) / var(--n)), 72px)',
    lg: 'min(calc((100vw - 112px) / var(--n)), 96px)',
  },
  margin: '0',
  columnGap: 'var(--c)',
})

const word = css({ display: 'flex', flex: 'none' })

const standfirst = css({
  marginTop: { base: '20px', lg: '28px' },
  marginBottom: '0',
  fontFamily: 'display',
  fontWeight: 'bold',
  fontSize: 'clamp(26px, 2.3vw, 32px)',
  lineHeight: '1.2',
  fontVariantNumeric: 'lining-nums',
})

export function PageTitle({ title: text, children }: { title: string; children: ReactNode }) {
  return (
    <div className={wrap}>
      <h1 className={cx(wordType, title)} style={{ '--n': text.length } as CSSProperties}>
        {text.split(' ').map((part) => (
          <span key={part} className={word}>
            {tiles(part, 'name')}
          </span>
        ))}
      </h1>
      <p className={standfirst}>{children}</p>
    </div>
  )
}
