import { css } from '../../../styled-system/css'
import { projects } from '../../content/projects'
import { InkBand } from './InkBand'

const title = css({
  display: 'block',
  fontFamily: 'display',
  fontWeight: 'bold',
  fontSize: { base: '30px', md: '44px', xl: '56px' },
  lineHeight: { base: '34px', md: '48px', xl: '60px' },
  letterSpacing: '-0.02em',
  color: 'fieldInk',
  _groupHover: {
    textDecoration: 'underline',
    textDecorationThickness: '3px',
    textUnderlineOffset: '5px',
  },
})

const meta = css({
  display: 'block',
  marginTop: '4px',
  fontSize: '15px',
  lineHeight: '20px',
  fontWeight: 'bold',
  color: 'fieldInkMuted',
})

export function NextProject({ slug }: { slug: string }) {
  const index = projects.findIndex((p) => p.slug === slug)
  const next = projects[(index + 1) % projects.length]
  if (!next) return null
  return (
    <InkBand title="Next" cut>
      <a
        href={`/work/${next.slug}`}
        className={`group ${css({ display: 'inline-block', minHeight: '44px' })}`}
      >
        <span className={title}>{next.title}</span>
        <small className={meta}>
          {next.type}, {next.year}
        </small>
      </a>
    </InkBand>
  )
}
