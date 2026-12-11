import { css } from '../../../styled-system/css'
import { PageMark } from './PageMark'

export function WorkTitle({ title }: { title: string }) {
  return (
    <header
      className={css({
        bg: 'bg',
        display: 'flex',
        flexDirection: 'column',
        paddingTop: { base: '28px', lg: '40px' },
        paddingInline: { base: '5vw', lg: '6vw' },
        paddingBottom: { base: '32px', lg: '48px' },
      })}
    >
      <PageMark />
      <h1
        className={css({
          fontFamily: 'display',
          textTransform: 'uppercase',
          fontWeight: 'normal',
          textAlign: 'right',
          color: 'text',
          fontSize: { base: 'clamp(32px, 9.5vw, 72px)', lg: 'clamp(72px, 9vw, 140px)' },
          lineHeight: '0.9',
          letterSpacing: '-0.015em',
          marginTop: { base: '24px', lg: '48px' },
          animation: 'wipe 500ms cubic-bezier(0.16, 1, 0.3, 1) both',
          animationDelay: '0ms',
        })}
      >
        {title}
      </h1>
    </header>
  )
}
