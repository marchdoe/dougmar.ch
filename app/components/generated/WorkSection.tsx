import { css } from '../../../styled-system/css'
import { FeaturedStory } from './FeaturedStory'
import { Label } from './Label'
import type { WorkItem } from './shared'
import { BriefStory, MidStory } from './StoryCards'

type WorkSectionProps = {
  all: WorkItem[]
  featured: WorkItem | undefined
  selected: WorkItem[]
  briefs: WorkItem[]
}

export function WorkSection({ all, featured, selected, briefs }: WorkSectionProps) {
  const years = all.map((p) => p.year)
  const range = `${Math.min(...years)}\u2013${Math.max(...years)}`
  return (
    <section aria-label="Work" className={css({ paddingBottom: { base: '40px', xl: '56px' } })}>
      <div
        className={css({
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'baseline',
          gap: '12px',
          borderTop: '4px solid',
          borderTopColor: 'borderStrong',
          borderBottom: '1px solid',
          borderBottomColor: 'borderStrong',
          paddingTop: '10px',
          paddingBottom: '8px',
          marginTop: { base: '26px', xl: '0' },
        })}
      >
        <h2
          className={css({
            fontFamily: 'display',
            fontWeight: 'bold',
            textStyle: 'lg',
            lineHeight: '1.1',
          })}
        >
          The work
        </h2>
        <Label>
          {all.length} projects, {range}
        </Label>
      </div>
      <div
        className={css({
          display: 'grid',
          gridTemplateColumns: { base: '1fr', md: '1fr 1fr', xl: 'repeat(12, 1fr)' },
          columnGap: { base: '0', md: '32px', xl: '0' },
        })}
      >
        {featured ? <FeaturedStory project={featured} /> : null}
        {selected.map((p) => (
          <MidStory key={p.slug} project={p} />
        ))}
        <div
          className={css({
            gridColumn: { md: '1 / -1' },
            paddingTop: { base: '16px', xl: '12px' },
            borderTopWidth: { base: '0', xl: '1px' },
            borderTopStyle: 'solid',
            borderTopColor: 'borderStrong',
          })}
        >
          <Label red>Briefs</Label>
        </div>
        {briefs.map((p, i) => (
          <BriefStory key={p.slug} project={p} first={i === 0} />
        ))}
      </div>
    </section>
  )
}
