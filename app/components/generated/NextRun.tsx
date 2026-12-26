import { css } from '../../../styled-system/css'
import { projects } from '../../content/projects'
import { Snow } from './Snow'
import { TrailSymbol } from './TrailSymbol'

const link = css({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  columnGap: '16px',
  rowGap: '8px',
  minHeight: '64px',
  paddingTop: { base: '24px', xl: '32px' },
  borderTop: '3px solid',
  borderTopColor: 'fieldInk',
  _hover: { color: 'fieldInkMuted' },
})

const label = css({
  width: { base: '100%', xl: 'auto' },
  marginRight: { xl: '16px' },
  fontSize: '18px',
  fontWeight: '500',
  color: 'fieldInkMuted',
})

const symbol = css({ height: { base: '24px', xl: '36px' }, width: 'auto' })

const name = css({
  fontFamily: 'display',
  fontWeight: 'normal',
  fontSize: { base: '28px', xl: '40px' },
  lineHeight: '1',
})

export function NextRun({ slug }: { slug: string }) {
  const here = projects.findIndex((project) => project.slug === slug)
  const next = projects[(here + 1) % projects.length]
  if (!next) return null
  return (
    <Snow>
      <a href={`/work/${next.slug}`} className={link}>
        <span className={label}>Next run</span>
        <TrailSymbol type={next.type} className={symbol} />
        <span className={name}>{next.title}</span>
      </a>
    </Snow>
  )
}
