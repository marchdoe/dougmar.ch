import { css } from '../../../styled-system/css'

const link = css({
  display: 'inline-flex',
  alignItems: 'center',
  minHeight: '44px',
  paddingInline: '2px',
  fontFamily: 'body',
  textStyle: 'sm',
  letterSpacing: 'wide',
  textTransform: 'uppercase',
  fontWeight: 'bold',
  color: 'fieldInk',
  borderBottomWidth: '2px',
  borderBottomStyle: 'solid',
  borderColor: 'fieldInk',
  _hover: { color: 'fieldInkMuted', borderColor: 'fieldInkMuted' },
})

type Props = { slug: string; problem?: string; external?: string }

export function FeaturedExtras({ slug, problem, external }: Props) {
  return (
    <>
      {problem ? (
        <p
          className={css({
            marginTop: '16px',
            marginBottom: '0',
            maxWidth: '60ch',
            textStyle: 'lg',
            lineHeight: '1.45',
            color: 'fieldInk',
          })}
        >
          {problem}
        </p>
      ) : null}
      <div
        className={css({
          display: 'flex',
          flexWrap: 'wrap',
          columnGap: '6',
          rowGap: '2',
          marginTop: '18px',
        })}
      >
        <a href={`/work/${slug}`} className={link}>
          Read the case →
        </a>
        {external ? (
          <a href={external} className={link}>
            Visit the site →
          </a>
        ) : null}
      </div>
    </>
  )
}
