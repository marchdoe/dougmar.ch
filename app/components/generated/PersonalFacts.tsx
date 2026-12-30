import { css } from '../../../styled-system/css'
import { personal } from '../../content/about'
import { Rail } from './Rail'

const facts = [
  { caption: 'Sport', value: personal.sport },
  { caption: 'Teams', value: personal.teams.join(', ') },
  { caption: 'Current focus', value: personal.currentFocus },
]

const caption = css({
  fontSize: { base: '14px', xl: '16px' },
  fontWeight: '600',
  lineHeight: '1.35',
  color: 'textMuted',
  marginTop: '6px',
})

export function PersonalFacts() {
  return (
    <section aria-label="Off the clock">
      <Rail>
        <div
          className={css({
            display: 'grid',
            gridTemplateColumns: {
              base: 'minmax(0, 1fr)',
              sm: 'minmax(0, 1fr) minmax(0, 1fr)',
              xl: 'repeat(4, minmax(0, 1fr))',
            },
            columnGap: '40px',
            rowGap: '32px',
            alignItems: 'end',
            paddingTop: { base: '8px', xl: '16px' },
          })}
        >
          <div>
            <div
              className={css({
                fontFamily: 'display',
                fontSize: { base: '72px', sm: '88px', xl: 'clamp(96px, 8.4vw, 120px)' },
                lineHeight: '1.1',
                color: 'accent',
              })}
            >
              {personal.holesInOne}
            </div>
            <div className={caption}>Holes in one</div>
          </div>
          {facts.map((fact) => (
            <div key={fact.caption}>
              <div
                className={css({
                  textStyle: 'xl',
                  fontFamily: 'display',
                  lineHeight: '1.2',
                  color: 'accent',
                })}
              >
                {fact.value}
              </div>
              <div className={caption}>{fact.caption}</div>
            </div>
          ))}
        </div>
      </Rail>
    </section>
  )
}
