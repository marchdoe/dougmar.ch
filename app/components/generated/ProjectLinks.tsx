import { css } from '../../../styled-system/css'

type ProjectLink = { label: string; url?: string }

const row = css({ display: 'flex', flexWrap: 'wrap', gap: '12px' })

const link = css({
  display: 'inline-flex',
  alignItems: 'center',
  minHeight: '48px',
  paddingInline: '20px',
  bg: 'accent',
  color: 'accentText',
  fontWeight: '600',
  fontSize: '17px',
  '&:hover': { bg: 'text', color: 'surface' },
})

export function ProjectLinks({ links }: { links: ProjectLink[] }) {
  const live = links.filter((item) => item.url)
  if (live.length === 0) return null
  return (
    <div className={row}>
      {live.map((item) => (
        <a key={item.label} href={item.url} className={link}>
          {item.label}
        </a>
      ))}
    </div>
  )
}
