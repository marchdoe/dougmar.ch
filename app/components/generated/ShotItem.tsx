import { css, cx } from '../../../styled-system/css'
import type { projects } from '../../content/projects'

type Project = (typeof projects)[number]

const link = css({
  display: 'grid',
  gridTemplateColumns: '22px 1fr',
  columnGap: '14px',
  alignItems: 'center',
  minHeight: '44px',
  _hover: {
    '& strong': { color: 'field' },
    '& i': { bg: 'field' },
  },
})

const ring = css({
  width: '22px',
  height: '22px',
  borderRadius: '50%',
  border: '5px solid',
  bg: 'border',
})

const title = css({
  fontFamily: 'display',
  fontWeight: 'bold',
  lineHeight: '1',
  letterSpacing: '-0.01em',
})

const meta = css({
  gridColumn: '2',
  fontStyle: 'normal',
  fontSize: '15px',
  lineHeight: '1.3',
  fontWeight: '500',
  color: 'textMuted',
  marginTop: '3px',
})

// The xl sizes run from the mockup's 1200px value to its 1400px value.
const tones = {
  near: {
    link: css({ paddingBlock: { base: '9px', xl: 'clamp(12px, 1.16vw, 17px)' } }),
    ring: css({ borderColor: 'field' }),
    title: css({ fontSize: { base: '34px', xl: 'clamp(40px, 3.056vw, 44px)' } }),
  },
  deep: {
    link: css({ paddingBlock: '9px' }),
    ring: css({ borderColor: 'accent' }),
    title: css({ fontSize: { base: '3xl', md: '34px', xl: '3xl' } }),
  },
}

export function ShotItem({ project, tone }: { project: Project; tone: 'near' | 'deep' }) {
  const styles = tones[tone]
  return (
    <li>
      <a href={`/work/${project.slug}`} className={cx(link, styles.link)}>
        <i aria-hidden="true" className={cx(ring, styles.ring)} />
        <strong className={cx(title, styles.title)}>{project.title}</strong>
        <em className={meta}>
          {project.type}, {project.year}
        </em>
      </a>
    </li>
  )
}
