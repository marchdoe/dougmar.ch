import { css } from '../../../styled-system/css'
import { identity } from '../../content/about'

const rotation = ['Radiohead', 'Guided by Voices', 'The War on Drugs']

export function Colophon() {
  return (
    <footer
      className={css({
        bg: 'bgAlt',
        borderTopWidth: '1px',
        borderTopStyle: 'solid',
        borderTopColor: 'borderStrong',
        paddingTop: 'clamp(40px, 7vh, 80px)',
        paddingBottom: 'clamp(48px, 8vh, 88px)',
        paddingInline: 'clamp(24px, 6vw, 112px)',
      })}
    >
      <div
        className={css({
          display: 'grid',
          gridTemplateColumns: { base: '1fr', md: '1.4fr 1fr' },
          alignItems: 'start',
          gap: '5',
        })}
      >
        <div>
          <div
            className={css({
              fontFamily: 'display',
              fontWeight: 'bold',
              textStyle: 'xl',
              letterSpacing: 'tight',
              color: 'text',
            })}
          >
            {identity.name}
          </div>
          <p
            className={css({
              marginTop: '2',
              textStyle: 'sm',
              lineHeight: 'loose',
              color: 'textMuted',
              maxWidth: '48ch',
            })}
          >
            {identity.role}
          </p>
          <p className={css({ marginTop: '1', textStyle: 'sm', color: 'textFaint' })}>
            Aldie, Virginia · MMXXVI
          </p>
          <a
            href={`mailto:${identity.email}`}
            className={css({
              display: 'inline-flex',
              alignItems: 'center',
              minHeight: '44px',
              textStyle: 'sm',
              color: 'accentAlt',
              textDecoration: 'underline',
              textUnderlineOffset: '4px',
            })}
          >
            {identity.email}
          </a>
        </div>
        <div className={css({ textStyle: 'sm', lineHeight: 'loose', color: 'textMuted' })}>
          <span
            className={css({
              display: 'block',
              textStyle: '2xs',
              fontWeight: 'bold',
              letterSpacing: 'wider',
              textTransform: 'uppercase',
              color: 'accent',
              marginBottom: '2',
            })}
          >
            On rotation
          </span>
          {rotation.map((band) => (
            <span key={band} className={css({ display: 'block' })}>
              {band}
            </span>
          ))}
        </div>
      </div>
    </footer>
  )
}
