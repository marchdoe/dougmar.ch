import { css, cx } from '../../../styled-system/css'
import { experiments, featuredProject, selectedWork } from '../../content/projects'
import { IndexGroup } from './IndexGroup'
import { reveal } from './reveal'

export function WorkIndex() {
  const work = featuredProject ? [featuredProject, ...selectedWork] : selectedWork
  const workRows = work.map((project) => ({ project, href: `/work/${project.slug}` }))
  const experimentRows = experiments.map((project) => ({
    project,
    href: project.externalUrl ?? `/work/${project.slug}`,
  }))
  return (
    <section
      id="work"
      className={cx(
        reveal,
        css({
          bg: 'bg',
          paddingBlock: 'clamp(56px, 9vw, 120px)',
          paddingInline: 'clamp(24px, 6vw, 112px)',
          borderTopWidth: '1px',
          borderTopStyle: 'solid',
          borderTopColor: 'border',
        })
      )}
    >
      <h2
        className={css({
          textStyle: 'md',
          letterSpacing: '0.04em',
          color: 'textFaint',
          marginBottom: 'clamp(28px, 4vw, 44px)',
        })}
      >
        The index: {work.length} projects, {experiments.length} experiments
      </h2>
      <div
        className={css({
          display: 'flex',
          flexDirection: 'column',
          rowGap: 'clamp(32px, 4vw, 48px)',
        })}
      >
        <IndexGroup label="Selected work" rows={workRows} />
        <IndexGroup label="Experiments" rows={experimentRows} />
      </div>
    </section>
  )
}
