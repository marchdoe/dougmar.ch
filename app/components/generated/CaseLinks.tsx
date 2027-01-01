import { css } from '../../../styled-system/css'
import type { CaseProject } from './months'
import { SheetRow } from './SheetRow'

const list = css({ display: 'flex', flexWrap: 'wrap', columnGap: '28px', rowGap: '4px' })

const link = css({
  display: 'inline-flex',
  alignItems: 'center',
  minHeight: '44px',
  fontSize: '18px',
  fontWeight: '600',
  textDecoration: 'underline',
  textDecorationColor: 'accent',
  textDecorationThickness: '2px',
  textUnderlineOffset: '5px',
})

export function CaseLinks({ project }: { project: CaseProject }) {
  const links = [
    { label: `Visit ${project.title}`, url: project.liveUrl ?? project.externalUrl },
    { label: 'Code on GitHub', url: project.githubUrl },
    { label: 'All work', url: '/work' },
  ].filter((entry) => entry.url)
  return (
    <SheetRow head="Links" ground="surface">
      <div className={list}>
        {links.map((entry) => (
          <a key={entry.label} href={entry.url} className={link}>
            {entry.label}
          </a>
        ))}
      </div>
    </SheetRow>
  )
}
