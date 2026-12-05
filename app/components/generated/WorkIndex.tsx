import { css } from '../../../styled-system/css'
import { experiments, featuredProject, selectedWork } from '../../content/projects'
import { FeaturedCard } from './FeaturedCard'
import { Reveal } from './Reveal'
import { SectionLabel } from './SectionLabel'
import { WorkList } from './WorkList'

export function WorkIndex() {
  return (
    <Reveal label="Selected work" id="work">
      <div
        className={css({
          paddingBlock: '56px',
          paddingInline: { base: '24px', md: '5vw' },
        })}
      >
        <SectionLabel>Selected work</SectionLabel>
        {featuredProject ? <FeaturedCard project={featuredProject} /> : null}
        <WorkList items={selectedWork} start={0} external={false} />
        <SectionLabel spaced>Experiments</SectionLabel>
        <WorkList items={experiments} start={selectedWork.length} external />
      </div>
    </Reveal>
  )
}
