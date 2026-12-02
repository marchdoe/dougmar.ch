import { css, cx } from '../../../styled-system/css'
import { type Project, outbound } from './fields'
import { reveal } from './reveal'

function StackList({ items }: { items: string[] }) {
  if (items.length === 0) return null
  return (
    <ul
      className={css({
        listStyle: 'none',
        margin: '0',
        padding: '0',
        display: 'flex',
        flexWrap: 'wrap',
        columnGap: '3',
        rowGap: '3',
      })}
    >
      {items.map((item) => (
        <li
          key={item}
          className={css({
            textStyle: 'base',
            color: 'text',
            paddingInline: '3',
            paddingBlock: '1',
            borderWidth: '1px',
            borderStyle: 'solid',
            borderColor: 'borderStrong',
          })}
        >
          {item}
        </li>
      ))}
    </ul>
  )
}

function LiveLink({ url }: { url: string }) {
  if (url === '') return null
  return (
    <a
      href={url}
      className={css({
        display: 'inline-block',
        textStyle: 'base',
        color: 'accent',
        borderBottomWidth: '2px',
        borderBottomStyle: 'solid',
        borderBottomColor: 'accent',
        paddingBottom: '3px',
        minHeight: '44px',
        lineHeight: '40px',
        _hover: { color: 'accentAlt', borderBottomColor: 'accentAlt' },
      })}
    >
      Visit the live project →
    </a>
  )
}

export function CaseStack({ project }: { project: Project }) {
  const stack = project.stack ?? []
  const url = outbound(project)
  if (stack.length === 0 && url === '') return null
  return (
    <section
      className={cx(
        reveal,
        css({
          bg: 'bg',
          paddingBlock: 'clamp(48px, 7vw, 96px)',
          paddingInline: 'clamp(24px, 6vw, 112px)',
          display: 'grid',
          gridTemplateColumns: { base: '1fr', lg: '1fr 2fr' },
          gap: '6',
          alignItems: 'start',
        })
      )}
    >
      <h2 className={css({ textStyle: 'lg', color: 'text' })}>Built with</h2>
      <div
        className={css({
          display: 'flex',
          flexDirection: 'column',
          gap: '6',
          alignItems: 'flex-start',
        })}
      >
        <StackList items={stack} />
        <LiveLink url={url} />
      </div>
    </section>
  )
}
