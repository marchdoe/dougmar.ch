import { css } from '../../../styled-system/css'
import { LeadStory } from './LeadStory'
import { StatementColumn } from './StatementColumn'

export function FrontPage({ statement }: { statement: string }) {
  return (
    <div
      className={css({
        display: 'grid',
        gridTemplateColumns: { base: '1fr', md: '1fr 1fr', xl: 'repeat(12, 1fr)' },
      })}
    >
      <LeadStory />
      <StatementColumn statement={statement} />
    </div>
  )
}
