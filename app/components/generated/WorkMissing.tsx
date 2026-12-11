import { css } from '../../../styled-system/css'
import { RevealSection } from './RevealSection'
import { WorkTitle } from './WorkTitle'

export function WorkMissing() {
  return (
    <>
      <WorkTitle title="Not found" />
      <RevealSection tone="alt" label="Back to the work">
        <a
          href="/work"
          className={css({
            display: 'inline-flex',
            alignItems: 'center',
            minHeight: '44px',
            fontSize: 'base',
            fontWeight: 'bold',
            color: 'accent',
          })}
        >
          Back to the work index
        </a>
      </RevealSection>
    </>
  )
}
