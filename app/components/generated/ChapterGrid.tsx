import { css } from '../../../styled-system/css'
import { ChapterCard, FeatureCard } from './ChapterCards'
import { chapterList } from './chapters'
import { SectionHead } from './SectionHead'

export function ChapterGrid() {
  const chapters = chapterList()
  const [first, ...rest] = chapters
  return (
    <section
      aria-labelledby="chapters-head"
      className={css({
        bg: 'bg',
        color: 'text',
        paddingTop: { base: '48px', md: '72px', xl: '88px' },
        paddingBottom: { base: '56px', md: '80px', xl: '96px' },
        paddingInline: { base: '16px', md: '32px', xl: '56px' },
      })}
    >
      <SectionHead id="chapters-head" title="Chapters" note={`${chapters.length} projects`} />
      <ol
        className={css({
          listStyle: 'none',
          display: 'grid',
          gridTemplateColumns: {
            base: 'minmax(0, 1fr)',
            md: 'repeat(2, minmax(0, 1fr))',
            xl: 'repeat(4, minmax(0, 1fr))',
          },
          rowGap: { base: '20px', md: '28px', xl: '36px' },
          columnGap: { base: '20px', md: '24px', xl: '28px' },
        })}
      >
        {first ? <FeatureCard chapter={first} /> : null}
        {rest.map((c) => (
          <ChapterCard key={c.project.slug} chapter={c} />
        ))}
      </ol>
    </section>
  )
}
