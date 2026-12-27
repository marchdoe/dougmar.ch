import { css, cx } from '../../../styled-system/css'
import { projects } from '../../content/projects'
import { LeafFace } from './LeafFace'

const leaf = css({
  position: 'absolute',
  display: 'block',
  aspectRatio: '200 / 110',
  '&:is(:hover, :focus-visible) b': {
    textDecoration: 'underline',
    textDecorationThickness: '0.07em',
    textUnderlineOffset: '0.1em',
  },
})

const large = css({
  width: { base: 'calc(204 * var(--u))', sm: 'calc(347 * var(--u))', xl: 'calc(374 * var(--u))' },
  '& b': {
    fontSize: { base: 'calc(39 * var(--u))', sm: 'calc(66 * var(--u))', xl: 'calc(74 * var(--u))' },
  },
  '& span': {
    fontSize: {
      base: 'max(12px, calc(13 * var(--u)))',
      sm: 'max(12px, calc(18 * var(--u)))',
      xl: 'calc(20 * var(--u))',
    },
  },
})

const medium = css({
  width: { base: 'calc(160 * var(--u))', sm: 'calc(272 * var(--u))', xl: 'calc(290 * var(--u))' },
  '& b': {
    fontSize: { base: 'calc(28 * var(--u))', sm: 'calc(46 * var(--u))', xl: 'calc(50 * var(--u))' },
  },
  '& span': {
    fontSize: {
      base: 'max(12px, calc(13 * var(--u)))',
      sm: 'max(12px, calc(18 * var(--u)))',
      xl: 'max(12px, calc(17 * var(--u)))',
    },
  },
})

const small = css({
  width: { base: 'calc(132 * var(--u))', sm: 'calc(224 * var(--u))', xl: 'calc(237 * var(--u))' },
  '& b': {
    fontSize: { base: 'calc(23 * var(--u))', sm: 'calc(38 * var(--u))', xl: 'calc(42 * var(--u))' },
  },
  '& span': {
    fontSize: {
      base: 'max(12px, calc(12 * var(--u)))',
      sm: 'max(12px, calc(18 * var(--u)))',
      xl: 'max(12px, calc(17 * var(--u)))',
    },
  },
})

const slots = [
  {
    slug: 'spaceman',
    size: large,
    place: css({
      left: {
        base: 'calc(6 * var(--u))',
        sm: 'calc(104.2 * var(--u))',
        xl: 'calc(171 * var(--u))',
      },
      top: {
        base: 'calc(870 * var(--u))',
        sm: 'calc(904.2 * var(--u))',
        xl: 'calc(684 * var(--u))',
      },
    }),
  },
  {
    slug: 'fishsticks',
    size: medium,
    place: css({
      left: {
        base: 'calc(196 * var(--u))',
        sm: 'calc(427.2 * var(--u))',
        xl: 'calc(1106 * var(--u))',
      },
      top: {
        base: 'calc(828 * var(--u))',
        sm: 'calc(832.8 * var(--u))',
        xl: 'calc(776 * var(--u))',
      },
    }),
  },
  {
    slug: '15th-club',
    size: medium,
    place: css({
      left: {
        base: 'calc(196 * var(--u))',
        sm: 'calc(427.2 * var(--u))',
        xl: 'calc(1106 * var(--u))',
      },
      top: {
        base: 'calc(990 * var(--u))',
        sm: 'calc(1108.2 * var(--u))',
        xl: 'calc(1002 * var(--u))',
      },
    }),
  },
  {
    slug: 'dougmar-ch',
    size: medium,
    place: css({
      left: {
        base: 'calc(11 * var(--u))',
        sm: 'calc(112.7 * var(--u))',
        xl: 'calc(325 * var(--u))',
      },
      top: {
        base: 'calc(1124 * var(--u))',
        sm: 'calc(1336 * var(--u))',
        xl: 'calc(1226 * var(--u))',
      },
    }),
  },
  {
    slug: 'teeturn',
    size: small,
    place: css({
      left: {
        base: 'calc(223 * var(--u))',
        sm: 'calc(473 * var(--u))',
        xl: 'calc(1156.5 * var(--u))',
      },
      top: {
        base: 'calc(1162 * var(--u))',
        sm: 'calc(1400.6 * var(--u))',
        xl: 'calc(1274 * var(--u))',
      },
    }),
  },
  {
    slug: 'politweets',
    size: small,
    place: css({
      left: { base: 'calc(77 * var(--u))', sm: 'calc(225 * var(--u))', xl: 'calc(901 * var(--u))' },
      top: {
        base: 'calc(1288 * var(--u))',
        sm: 'calc(1614.8 * var(--u))',
        xl: 'calc(1480 * var(--u))',
      },
    }),
  },
  {
    slug: 'twittertale',
    size: small,
    place: css({
      left: {
        base: 'calc(225 * var(--u))',
        sm: 'calc(476.5 * var(--u))',
        xl: 'calc(1157 * var(--u))',
      },
      top: {
        base: 'calc(1314 * var(--u))',
        sm: 'calc(1659 * var(--u))',
        xl: 'calc(1510 * var(--u))',
      },
    }),
  },
]

export function LeafList() {
  return (
    <ul className={css({ listStyle: 'none', margin: '0', padding: '0' })}>
      {slots.map((slot) => {
        const project = projects.find((p) => p.slug === slot.slug)
        return project ? (
          <li key={slot.slug}>
            <a href={`/work/${project.slug}`} className={cx(leaf, slot.size, slot.place)}>
              <LeafFace project={project} />
            </a>
          </li>
        ) : null
      })}
    </ul>
  )
}
