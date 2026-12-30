import { css } from '../../../styled-system/css'
import { identity } from '../../content/about'
import { Rail } from './Rail'

export function AboutIntro() {
  return (
    <Rail>
      <div
        className={css({
          display: 'grid',
          gridTemplateColumns: {
            base: 'minmax(0, 1fr)',
            xl: 'minmax(0, 7fr) minmax(0, 5fr)',
          },
          gap: { base: '28px', xl: '64px' },
          paddingBottom: { base: '48px', xl: '84px' },
        })}
      >
        <p
          className={css({
            fontSize: { base: '18px', xl: '22px' },
            lineHeight: { base: '1.55', xl: '1.5' },
            maxWidth: '54ch',
          })}
        >
          {identity.statement}
        </p>
        <h2
          className={css({
            textStyle: '2xl',
            fontFamily: 'display',
            fontWeight: 'normal',
            lineHeight: '1.12',
          })}
        >
          {identity.role}
        </h2>
      </div>
    </Rail>
  )
}
