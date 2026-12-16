import { css, cx } from '../../../styled-system/css'
import { experiments, featuredProject, selectedWork } from '../../content/projects'

type Project = (typeof experiments)[number]

const row = css({
  display: 'flex',
  gap: { base: '4px', md: '8px', xl: '14px' },
  justifyContent: 'space-between',
  flex: { md: '1' },
})

const hang = css({
  position: 'relative',
  display: 'flex',
  flexDirection: 'column',
  flex: '1',
  minWidth: '44px',
  paddingTop: { base: '22px', xl: '34px' },
  _before: {
    content: '""',
    position: 'absolute',
    top: '0',
    left: '22%',
    width: '2px',
    height: { base: '22px', xl: '34px' },
    bg: 'borderStrong',
  },
  _after: {
    content: '""',
    position: 'absolute',
    top: '0',
    right: '22%',
    width: '2px',
    height: { base: '22px', xl: '34px' },
    bg: 'borderStrong',
  },
  '&:hover [data-cloth]': { transform: 'translateY(6px)' },
})

// Pole #968A86 (ash.400) maps to textFaint, the nearest semantic token.
const pole = css({
  height: { base: '5px', md: '6px' },
  bg: 'textFaint',
  marginInline: '-2px',
  borderRadius: 'sm',
  flex: 'none',
})

const cloth = css({
  position: 'relative',
  display: 'flex',
  flexDirection: 'column',
  flex: '1',
  minHeight: '300px',
  alignItems: 'center',
  paddingTop: { base: '12px', xl: '24px' },
  paddingBottom: { base: '24px', md: '28px', xl: '46px' },
  transition: 'transform 0.2s',
  clipPath: {
    base: 'polygon(0 0, 100% 0, 100% 100%, 50% calc(100% - 14px), 0 100%)',
    md: 'polygon(0 0, 100% 0, 100% 100%, 50% calc(100% - 18px), 0 100%)',
    xl: 'polygon(0 0, 100% 0, 100% 100%, 50% calc(100% - 26px), 0 100%)',
  },
})

const red = css({ bg: 'field', color: 'fieldInk' })
// White cloth: #F6F3F2 is the text token; ink #A30C25 (wings.700) maps to field, the nearest.
const white = css({ bg: 'text', color: 'field' })

const v = css({
  writingMode: 'vertical-rl',
  display: 'flex',
  flexDirection: 'row',
  gap: { base: '4px', xl: '8px' },
  flex: '1',
  alignItems: 'flex-start',
})
// In vertical-rl the line box is the column width; 1.2 leading gives the glyphs room.
const t = css({
  fontFamily: 'display',
  fontWeight: 'bold',
  fontSize: { base: '20px', md: '24px', xl: 'clamp(30px, 3vw, 44px)' },
  lineHeight: '1.2',
  letterSpacing: '-0.01em',
  whiteSpace: 'nowrap',
})
const k = css({
  fontSize: { base: '13px', xl: '14px' },
  fontWeight: 'bold',
  letterSpacing: 'wide',
  textTransform: 'uppercase',
  lineHeight: '1.2',
  whiteSpace: 'nowrap',
})
const kRed = css({ color: 'fieldInkMuted' })
// Mockup #594F4D (ash.600) has no token; borderStrong (ash.500) is nearest and clears 4.5:1 on the white cloth.
const kWhite = css({ color: 'borderStrong' })
const y = css({
  fontFamily: 'display',
  fontWeight: 'bold',
  fontSize: { base: '14px', md: '16px', xl: 'clamp(22px, 2.3vw, 34px)' },
  lineHeight: '1',
  marginTop: '10px',
  fontVariantNumeric: 'lining-nums',
})

function Pennant({ project }: { project: Project }) {
  const exp = project.depth === 'lightweight'
  return (
    <a href={`/work/${project.slug}`} className={hang}>
      <div className={pole} />
      <div data-cloth="" className={cx(cloth, exp ? white : red)}>
        <span className={v}>
          <span className={t}>{project.title}</span>
          <span className={cx(k, exp ? kWhite : kRed)}>{project.type}</span>
        </span>
        <span className={y}>{project.year}</span>
      </div>
    </a>
  )
}

export function WorkPennants() {
  const list = [featuredProject, ...selectedWork, ...experiments].filter((p): p is Project =>
    Boolean(p)
  )
  return (
    <div className={row}>
      {list.map((project) => (
        <Pennant key={project.slug} project={project} />
      ))}
    </div>
  )
}
