import { css } from '../../../styled-system/css'
import { experiments } from '../../content/projects'
import { ShotItem } from './ShotItem'

const deep = css({
  paddingTop: { base: '20px', md: '24px', xl: '0' },
  paddingInline: { base: '20px', md: '48px', xl: '0' },
})

const heading = css({
  position: { xl: 'absolute' },
  left: { xl: '0' },
  right: { xl: '0' },
  top: { xl: 'calc(30.6 * var(--ft))' },
  textAlign: { xl: 'center' },
  fontFamily: 'body',
  fontWeight: '600',
  fontSize: '15px',
  lineHeight: '1.3',
  color: 'textMuted',
})

const list = css({
  display: { base: 'block', md: 'grid', xl: 'block' },
  gridTemplateColumns: { md: 'repeat(3, auto)' },
  justifyContent: { md: 'space-between' },
  '& > li': { position: { xl: 'absolute' } },
  '& > li:nth-child(1)': {
    left: { xl: 'calc(4.3 * var(--ft))' },
    top: { xl: 'calc(35.6 * var(--ft))' },
  },
  '& > li:nth-child(2)': {
    left: { xl: 'calc(19.4 * var(--ft))' },
    top: { xl: 'calc(32.6 * var(--ft))' },
  },
  '& > li:nth-child(3)': {
    left: { xl: 'calc(34.6 * var(--ft))' },
    top: { xl: 'calc(35.6 * var(--ft))' },
  },
})

export function FromDeep() {
  return (
    <section className={deep}>
      <h2 className={heading}>From deep</h2>
      <ol className={list}>
        {experiments.map((project) => (
          <ShotItem key={project.slug} project={project} tone="deep" />
        ))}
      </ol>
    </section>
  )
}
