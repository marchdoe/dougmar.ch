import { css } from '../../../styled-system/css'
import { identity, personal } from '../../content/about'
import { GlowFigure } from './GlowFigure'
import { PageMark } from './PageMark'

// The source statement carries a long dash; set it as a comma for the copy rule.
const statement = identity.statement.replace(/\s*\u2014\s*/g, ', ')

export function AboutHero() {
  return (
    <section className={css({ position: 'relative', overflow: 'hidden', bg: 'bg' })}>
      <PageMark />
      <div
        className={css({
          paddingTop: 'clamp(96px, 12vw, 140px)',
          paddingBottom: 'clamp(40px, 6vw, 72px)',
          paddingLeft: 'clamp(24px, 6vw, 112px)',
          minHeight: { base: '70vh', lg: '80vh' },
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-end',
          alignItems: 'flex-end',
          textAlign: 'right',
        })}
      >
        <GlowFigure>{personal.holesInOne}</GlowFigure>
        <div
          className={css({
            textStyle: { base: 'sm', xl: 'md' },
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: 'accent',
            marginTop: 'clamp(10px, 1.5vw, 18px)',
            paddingRight: 'clamp(24px, 6vw, 112px)',
            animation: 'wipe 500ms cubic-bezier(0.16, 1, 0.3, 1) both',
            animationDelay: '240ms',
          })}
        >
          holes in one
        </div>
        <h1
          className={css({
            fontFamily: 'body',
            textStyle: { base: 'base', lg: 'lede' },
            fontWeight: 'normal',
            lineHeight: '1.5',
            color: 'text',
            textAlign: 'left',
            marginTop: 'clamp(28px, 5vw, 48px)',
            maxWidth: '50ch',
            marginRight: 'clamp(24px, 6vw, 112px)',
            animation: 'wipe 500ms cubic-bezier(0.16, 1, 0.3, 1) both',
            animationDelay: '0ms',
          })}
        >
          {statement}
        </h1>
      </div>
    </section>
  )
}
