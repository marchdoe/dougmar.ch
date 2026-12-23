import { css } from '../../../styled-system/css'
import { Label } from './Label'
import { joinParts } from './shared'

type Personal = { holesInOne: number; sport: string; teams: string[]; currentFocus: string }
type Education = { school: string; degree: string; concentration: string; years: string }

export function AboutFacts({ personal, education }: { personal: Personal; education: Education }) {
  const rows: Array<[string, string]> = [
    ['Sport', personal.sport],
    ['Teams', personal.teams.join(', ')],
    ['Current focus', personal.currentFocus],
    ['School', education.school],
    ['Degree', joinParts([education.degree, education.concentration], ', ')],
    ['Years', education.years],
  ]
  return (
    <aside aria-label="Figures">
      <div
        className={css({ borderTop: '4px solid', borderTopColor: 'borderStrong', paddingTop: '3' })}
      >
        <div
          className={css({
            fontFamily: 'display',
            fontWeight: 'bold',
            textStyle: '5xl',
            lineHeight: '0.9',
            color: 'accent',
          })}
        >
          {String(personal.holesInOne)}
        </div>
        <Label block className={css({ marginTop: '2' })}>
          Holes in one
        </Label>
      </div>
      <dl className={css({ marginTop: '5' })}>
        {rows
          .filter((r) => r[1])
          .map((r) => (
            <div
              key={r[0]}
              className={css({
                borderTop: '1px solid',
                borderTopColor: 'border',
                paddingBlock: '3',
              })}
            >
              <dt>
                <Label>{r[0]}</Label>
              </dt>
              <dd className={css({ textStyle: 'base', color: 'text', marginTop: '1' })}>{r[1]}</dd>
            </div>
          ))}
      </dl>
    </aside>
  )
}
