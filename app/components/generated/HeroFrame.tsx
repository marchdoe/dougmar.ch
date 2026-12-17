import { css } from '../../../styled-system/css'
import { identity } from '../../content/about'
import { Caption } from './Caption'
import { HomePlayer } from './HomePlayer'

export function HeroFrame() {
  return (
    <section
      className={css({
        bg: 'bg',
        color: 'text',
        display: 'flex',
        flexDirection: 'column',
        minHeight: { xl: '726px' },
      })}
    >
      <div
        className={css({
          flex: '1',
          display: 'flex',
          flexDirection: 'column',
          paddingInline: { base: '16px', md: '32px', xl: '56px' },
          paddingBottom: { base: '28px', md: '40px', xl: '36px' },
        })}
      >
        <div
          className={css({
            marginTop: { base: '28px', md: '48px', xl: 'auto' },
            order: { xl: '2' },
          })}
        >
          <div>
            <h1
              className={css({
                display: { base: 'block', md: 'inline-block' },
                bg: 'field',
                color: 'fieldInk',
                fontFamily: 'display',
                fontStyle: 'italic',
                fontWeight: 'bold',
                textTransform: 'uppercase',
                textAlign: 'left',
                textStyle: '5xl',
                fontSize: { md: '96px', xl: '160px' },
                lineHeight: '0.92',
                letterSpacing: '-0.015em',
                borderLeft: '10px solid',
                borderLeftColor: 'accent',
                paddingTop: { base: '14px', md: '18px', xl: '20px' },
                paddingBottom: { base: '12px', md: '14px' },
                paddingLeft: { base: '14px', md: '22px', xl: '30px' },
                paddingRight: { base: '16px', md: '26px', xl: '40px' },
                animation: 'wipe 500ms cubic-bezier(0.16, 1, 0.3, 1) both',
                animationDelay: '0ms',
              })}
            >
              Doug March
            </h1>
          </div>
          <div
            className={css({
              display: 'inline-block',
              bg: 'surface',
              color: 'text',
              marginLeft: '10px',
              fontSize: { base: '13px', md: '15px', xl: '16px' },
              fontWeight: 'bold',
              letterSpacing: '0.09em',
              textTransform: 'uppercase',
              paddingBlock: { base: '9px', md: '10px', xl: '12px' },
              paddingInline: { base: '14px', md: '18px', xl: '22px' },
              lineHeight: '1.3',
              animation: 'wipe 500ms cubic-bezier(0.16, 1, 0.3, 1) both',
              animationDelay: '80ms',
            })}
          >
            {identity.role}
          </div>
        </div>
        <Caption
          text={identity.statement}
          className={css({
            marginTop: { base: '22px', md: '40px', xl: '16px' },
            order: { xl: '1' },
            alignSelf: { xl: 'flex-end' },
            width: { xl: '560px' },
            animation: 'wipe 500ms cubic-bezier(0.16, 1, 0.3, 1) both',
            animationDelay: '160ms',
          })}
        />
      </div>
      <HomePlayer />
    </section>
  )
}
