import { css } from '../../../styled-system/css'
import { CardFront, Statement } from './CardFront'
import { ProjectHeading } from './Headings'
import { PageTable } from './PageTable'

const back = css({
  color: 'fieldInk',
  textDecoration: 'underline',
  _hover: { color: 'fieldInkMuted' },
})

export function NotFound() {
  return (
    <main>
      <PageTable>
        <CardFront badge="404" title={<ProjectHeading title="Not found" />}>
          <Statement>
            No card with that name.{' '}
            <a href="/work" className={back}>
              Back to the work
            </a>
          </Statement>
        </CardFront>
      </PageTable>
    </main>
  )
}
