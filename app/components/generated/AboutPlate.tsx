import { css } from '../../../styled-system/css'
import { identity } from '../../content/about'
import { Plate } from './Plate'

export function AboutPlate() {
  return (
    <section
      className={css({
        bg: 'bg',
        paddingTop: 'clamp(40px, 7vh, 88px)',
        paddingBottom: 'clamp(40px, 8vh, 96px)',
        paddingInline: 'clamp(24px, 6vw, 112px)',
      })}
    >
      <Plate label="Specimen No. 03" attribution={identity.name}>
        <h1
          className={css({
            fontFamily: 'display',
            fontStyle: 'italic',
            fontWeight: 'normal',
            textStyle: { base: 'lg', md: 'xl' },
            lineHeight: 'snug',
            textAlign: 'center',
            color: 'text',
            maxWidth: '34ch',
            marginInline: 'auto',
            animation: 'rise 500ms cubic-bezier(0.16, 1, 0.3, 1) both',
            animationDelay: '0ms',
          })}
        >
          {identity.statement}
        </h1>
      </Plate>
    </section>
  )
}
