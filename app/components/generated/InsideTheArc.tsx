import { css } from '../../../styled-system/css'
import { identity } from '../../content/about'
import { featuredProject, selectedWork } from '../../content/projects'
import { ShotItem } from './ShotItem'

const two = css({
  display: { base: 'block', md: 'grid', xl: 'block' },
  gridTemplateColumns: { md: 'minmax(0, 1fr) minmax(0, 1fr)' },
  gap: { md: '48px' },
  paddingTop: { md: '56px', xl: '0' },
  paddingInline: { md: '48px', xl: '0' },
  paddingBottom: { md: '24px', xl: '0' },
})

const statement = css({
  position: { xl: 'absolute' },
  left: { xl: 'calc(4.3 * var(--ft))' },
  top: { xl: 'calc(3.1 * var(--ft))' },
  width: { xl: 'calc(11.4 * var(--ft))' },
  paddingTop: { base: '40px', md: '0' },
  paddingInline: { base: '20px', md: '0' },
  fontSize: { base: '18px', md: '20px', xl: 'clamp(18px, 1.39vw, 20px)' },
  lineHeight: '1.5',
  fontWeight: '500',
})

const shots = css({
  position: { xl: 'absolute' },
  left: { xl: 'calc(34.6 * var(--ft))' },
  top: { xl: 'calc(3.1 * var(--ft) + 5px)' },
  width: { xl: 'calc(12 * var(--ft))' },
  paddingTop: { base: '44px', md: '0' },
  paddingInline: { base: '20px', md: '0' },
  paddingBottom: { base: '8px', md: '0' },
})

const heading = css({
  fontFamily: 'body',
  fontWeight: '600',
  fontSize: '15px',
  lineHeight: '1.3',
  color: 'textMuted',
})

const list = css({
  marginTop: '8px',
  '& > li:nth-child(2)': { marginLeft: { xl: 'calc(1.8 * var(--ft))' } },
  '& > li:nth-child(3)': { marginLeft: { xl: 'calc(0.8 * var(--ft))' } },
})

const nearTheRim = featuredProject ? [featuredProject, ...selectedWork] : selectedWork

export function InsideTheArc() {
  return (
    <div className={two}>
      <p className={statement}>{identity.statement}</p>
      <section className={shots}>
        <h2 className={heading}>Inside the arc</h2>
        <ol className={list}>
          {nearTheRim.map((project) => (
            <ShotItem key={project.slug} project={project} tone="near" />
          ))}
        </ol>
      </section>
    </div>
  )
}
