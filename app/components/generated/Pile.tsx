import { css } from '../../../styled-system/css'
import { projects } from '../../content/projects'
import { WrappedBox } from './WrappedBox'
import { WRAPS } from './wraps'

const head = css({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'baseline',
  paddingInline: 'var(--rail)',
  paddingTop: { base: '64px', xl: '88px' },
  paddingBottom: { base: '20px', xl: '28px' },
})

const heading = css({
  fontFamily: 'display',
  fontWeight: 'bold',
  fontSize: { base: '22px', md: '36px', xl: '48px' },
  lineHeight: '1.1',
  letterSpacing: '-0.03em',
})

const span = css({
  fontSize: { base: '15px', xl: '18px' },
  fontWeight: '600',
  color: 'textMuted',
})

const pile = css({
  display: 'grid',
  gridTemplateColumns: {
    base: 'minmax(0, 1fr)',
    md: 'repeat(6, minmax(0, 1fr))',
    xl: 'repeat(12, minmax(0, 1fr))',
  },
  gridAutoRows: { xl: '108px' },
  gap: { base: '12px', md: '14px', xl: '16px' },
  paddingInline: 'var(--rail)',
  marginBottom: { base: '72px', xl: '104px' },
})

const boxes = WRAPS.flatMap((wrap) => {
  const project = projects.find((entry) => entry.slug === wrap.slug)
  return project ? [{ wrap, project }] : []
})

export function Pile() {
  return (
    <>
      <div className={head}>
        <h2 className={heading}>Projects</h2>
        <p className={span}>2008–2026</p>
      </div>
      <div className={pile}>
        {boxes.map(({ wrap, project }) => (
          <WrappedBox
            key={wrap.slug}
            wrap={wrap}
            title={project.title}
            type={project.type}
            year={project.year}
          />
        ))}
      </div>
    </>
  )
}
