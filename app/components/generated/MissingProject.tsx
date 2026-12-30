import { css } from '../../../styled-system/css'
import { PageTitle } from './PageTitle'
import { Rail } from './Rail'

export function MissingProject() {
  return (
    <article data-page="work">
      <PageTitle>No project here</PageTitle>
      <Rail>
        <a
          href="/work"
          className={css({
            display: 'inline-flex',
            alignItems: 'center',
            minHeight: '48px',
            fontSize: '18px',
            fontWeight: '600',
            textDecorationLine: 'underline',
            textDecorationColor: 'accent',
            textDecorationThickness: '3px',
            textUnderlineOffset: '6px',
          })}
        >
          See all work
        </a>
      </Rail>
    </article>
  )
}
