import { css, cx } from '../../../styled-system/css'
import type { projects } from '../../content/projects'
import { BrandLockup } from '../BrandLockup'
import { BannerNav } from './BannerNav'
import { WideHang } from './Hang'
import { Rafters } from './Rafters'

type CaseProject = (typeof projects)[number] & { timeline?: string; status?: string }
type Fact = { label: string; value?: string }

const cloth = css({
  position: 'relative',
  display: 'flex',
  flexDirection: 'column',
  flex: '1',
  alignItems: 'center',
  textAlign: 'center',
  paddingTop: { base: '28px', xl: '34px' },
  paddingInline: { base: '22px', xl: '34px' },
  paddingBottom: { base: '70px', xl: '86px' },
  clipPath: {
    base: 'polygon(0 0, 100% 0, 100% 100%, 50% calc(100% - 40px), 0 100%)',
    xl: 'polygon(0 0, 100% 0, 100% 100%, 50% calc(100% - 52px), 0 100%)',
  },
})
const red = css({ bg: 'field', color: 'fieldInk' })
// White cloth #F6F3F2 is the text token; ink #A30C25 (wings.700) maps to field, the nearest.
const white = css({ bg: 'text', color: 'field' })
const inkRed = css({ color: 'fieldInkMuted' })
// #594F4D (ash.600) has no token; borderStrong is nearest and clears 4.5:1 on the white cloth.
const inkWhite = css({ color: 'borderStrong' })

const labels = css({
  display: 'flex',
  flexWrap: 'wrap',
  justifyContent: 'center',
  columnGap: '16px',
  fontSize: { base: '13px', xl: '14px' },
  fontWeight: 'bold',
  letterSpacing: 'widest',
  textTransform: 'uppercase',
})
const heading = css({
  fontFamily: 'display',
  fontWeight: 'bold',
  fontSize: 'clamp(40px, calc(4vw + 26px), 96px)',
  lineHeight: '0.92',
  letterSpacing: '-0.015em',
  color: 'inherit',
  marginTop: '14px',
  animation: 'settle 500ms cubic-bezier(0.16, 1, 0.3, 1) both',
  animationDelay: '0ms',
})
const meta = css({
  display: 'flex',
  flexWrap: 'wrap',
  justifyContent: 'center',
  columnGap: '28px',
  rowGap: '12px',
  marginTop: '22px',
  width: '100%',
  paddingBlock: '12px',
  borderTop: '2px solid',
  borderTopColor: 'currentColor',
  borderBottom: '2px solid',
  borderBottomColor: 'currentColor',
})
const dt = css({
  fontSize: '12px',
  fontWeight: 'bold',
  letterSpacing: 'wide',
  textTransform: 'uppercase',
})
const dd = css({ fontSize: '14px', fontWeight: 'bold', marginTop: '2px' })
const mark = css({ flex: 'none', marginTop: { base: '26px', xl: '34px' } })

function BannerFacts({ facts, ink }: { facts: Fact[]; ink: string }) {
  return (
    <dl className={meta}>
      {facts.map((f) => (
        <div key={f.label}>
          <dt className={cx(dt, ink)}>{f.label}</dt>
          <dd className={dd}>{f.value}</dd>
        </div>
      ))}
    </dl>
  )
}

export function WorkBanner({ project }: { project: CaseProject }) {
  const exp = project.depth === 'lightweight'
  const tone = exp ? white : red
  const ink = exp ? inkWhite : inkRed
  const facts: Fact[] = [
    { label: 'Role', value: project.role },
    { label: 'Timeline', value: project.timeline },
    { label: 'Status', value: project.status },
  ].filter((f) => Boolean(f.value))
  return (
    <Rafters>
      <WideHang wide>
        <div className={cx(cloth, tone)}>
          <div className={cx(labels, ink)}>
            <span>{project.type}</span>
            <span>{project.year}</span>
          </div>
          <h1 className={heading}>{project.title}</h1>
          {facts.length > 0 && <BannerFacts facts={facts} ink={ink} />}
          <BannerNav inverse={exp} />
          <BrandLockup variant="mark-only-md" mode="original" className={mark} />
        </div>
      </WideHang>
    </Rafters>
  )
}
