import { css } from '../../../styled-system/css'
import { projects } from '../../content/projects'
import { RevealSection } from './RevealSection'
import { SectionHead } from './SectionHead'
import { WorkRows } from './WorkRows'

export function MoreWork({ current }: { current: string }) {
  const others = projects.filter((p) => p.depth === 'full' && p.slug !== current)
  return (
    <RevealSection>
      <div
        className={css({
          paddingTop: { base: '40px', lg: '56px' },
          paddingBottom: { base: '56px', lg: '72px' },
          paddingInline: { base: '5vw', lg: '6vw' },
          bg: 'surface',
        })}
      >
        <SectionHead>More work</SectionHead>
        <WorkRows items={others} start={1} external={false} />
      </div>
    </RevealSection>
  )
}
