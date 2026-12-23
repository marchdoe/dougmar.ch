import { css } from '../../../styled-system/css'
import { Label } from './Label'

export function NotFoundStory() {
  return (
    <section className={css({ paddingTop: '6', paddingBottom: '8' })}>
      <Label red block className={css({ marginBottom: '3' })}>
        Correction
      </Label>
      <h1
        className={css({
          fontFamily: 'display',
          fontWeight: 'bold',
          textStyle: '3xl',
          lineHeight: '0.95',
        })}
      >
        No story by that name
      </h1>
      <a
        href="/work"
        className={css({
          display: 'inline-flex',
          alignItems: 'center',
          minHeight: '44px',
          marginTop: '4',
          fontWeight: 'bold',
          color: 'accent',
          borderBottom: '2px solid',
          borderBottomColor: 'accent',
        })}
      >
        Back to the work
      </a>
    </section>
  )
}
