import { css } from '../../../styled-system/css'
import { Head } from './Head'

type Chapter = { head: string; body?: string }

const stack = css({ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', rowGap: '52px' })

const prose = css({
  margin: '0',
  fontSize: { base: '17px', lg: '18px' },
  lineHeight: '1.55',
  maxWidth: '50ch',
  whiteSpace: 'pre-line',
})

export function Narrative({ chapters }: { chapters: Chapter[] }) {
  return (
    <div className={stack}>
      {chapters
        .filter((chapter) => chapter.body)
        .map((chapter) => (
          <section key={chapter.head}>
            <Head>{chapter.head}</Head>
            <p className={prose}>{chapter.body}</p>
          </section>
        ))}
    </div>
  )
}
