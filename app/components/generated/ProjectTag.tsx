import { css } from '../../../styled-system/css'
import { factsOf, linksOf } from './caseData'
import type { Project } from './caseData'
import { FactRows } from './FactRows'
import { GiftTag } from './GiftTag'

const links = css({ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '20px' })

const link = css({
  display: 'inline-flex',
  alignItems: 'center',
  minHeight: '48px',
  paddingInline: '18px',
  bg: 'accent',
  color: 'accentText',
  fontWeight: 'bold',
  fontSize: '16px',
  _hover: { bg: 'accentAlt' },
})

export function ProjectTag({ project }: { project: Project }) {
  return (
    <div>
      <GiftTag>
        <FactRows rows={factsOf(project)} />
        <div className={links}>
          {linksOf(project).map(({ label, value }) => (
            <a key={label} href={value} className={link}>
              {label}
            </a>
          ))}
        </div>
      </GiftTag>
    </div>
  )
}
