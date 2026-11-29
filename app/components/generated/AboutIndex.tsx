import { css } from '../../../styled-system/css'
import { personal } from '../../content/about'
import { education } from '../../content/timeline'

type Item = { label: string; value: string }

function IndexBlock({ title, items }: { title: string; items: Item[] }) {
  return (
    <div>
      <h2
        className={css({
          fontSize: '13px',
          letterSpacing: 'widest',
          textTransform: 'uppercase',
          color: 'textFaint',
          fontWeight: 'bold',
          marginBottom: '14px',
        })}
      >
        {title}
      </h2>
      <dl
        className={css({
          borderTopWidth: '1px',
          borderTopStyle: 'solid',
          borderTopColor: 'borderStrong',
        })}
      >
        {items
          .filter((item) => item.value !== '')
          .map((item) => (
            <div
              key={item.label}
              className={css({
                display: 'grid',
                gridTemplateColumns: { base: '1fr', sm: '160px 1fr' },
                columnGap: '16px',
                rowGap: '2px',
                paddingBlock: '10px',
                borderBottomWidth: '1px',
                borderBottomStyle: 'solid',
                borderBottomColor: 'border',
              })}
            >
              <dt
                className={css({ fontSize: '13px', color: 'textFaint', letterSpacing: '0.04em' })}
              >
                {item.label}
              </dt>
              <dd className={css({ fontSize: '15px', color: 'text', maxWidth: '48ch' })}>
                {item.value}
              </dd>
            </div>
          ))}
      </dl>
    </div>
  )
}

export function AboutIndex() {
  const schooling: Item[] = [
    { label: 'School', value: education.school },
    { label: 'Degree', value: education.degree },
    { label: 'Concentration', value: education.concentration },
    { label: 'Years', value: education.years },
  ]
  const offCourse: Item[] = [
    { label: 'Holes in one', value: String(personal.holesInOne) },
    { label: 'Sport', value: personal.sport },
    { label: 'Teams', value: personal.teams.join(', ') },
    { label: 'Current focus', value: personal.currentFocus },
  ]
  return (
    <section
      className={css({
        bg: 'bg',
        paddingTop: { base: '32px', lg: '48px' },
        paddingBottom: { base: '56px', lg: '96px' },
        paddingInline: { base: '28px', lg: '6vw' },
        display: 'grid',
        gridTemplateColumns: { base: '1fr', lg: '1fr 1fr' },
        columnGap: '5vw',
        rowGap: '40px',
        '@supports (animation-timeline: view())': {
          animationName: 'rise',
          animationTimeline: 'view()',
          animationRange: 'entry 0% entry 40%',
          animationFillMode: 'both',
        },
      })}
    >
      <IndexBlock title="Education" items={schooling} />
      <IndexBlock title="Off the clock" items={offCourse} />
    </section>
  )
}
