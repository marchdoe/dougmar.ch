import { css, cx } from '../../../styled-system/css'
import { BrandLockup } from '../BrandLockup'
import { Bow } from './Bow'
import { NavBlocks } from './NavBlocks'
import type { Skin } from './skins'

const top = css({
  display: 'flex',
  alignItems: 'flex-start',
  minHeight: { base: '88px', md: '112px', xl: '128px' },
  paddingInline: 'var(--rail)',
  paddingTop: { base: '20px', md: '28px', xl: '36px' },
})

const band = css({
  position: 'relative',
  isolation: 'isolate',
  paddingBlock: { base: '36px', md: '56px', xl: '88px' },
})

const upright = css({
  position: 'absolute',
  zIndex: '-1',
  top: '0px',
  bottom: '0px',
  left: { base: '82%', md: '76%' },
  width: { base: '44px', md: '90px', xl: '132px' },
  marginLeft: { base: '-22px', md: '-45px', xl: '-66px' },
  borderInlineWidth: 'var(--sel)',
  borderInlineStyle: 'solid',
})

const printed = css({
  display: 'flex',
  alignItems: 'center',
  minHeight: { base: '84px', md: '140px', xl: '180px' },
  paddingInline: 'var(--rail)',
  paddingBlock: '12px',
  borderBlockWidth: 'var(--sel)',
  borderBlockStyle: 'solid',
  fontFamily: 'display',
  fontWeight: 'bold',
  fontSize: { base: '36px', md: '64px', xl: '104px' },
  lineHeight: '1.05',
  letterSpacing: '-0.045em',
})

const bowSeat = css({
  position: 'absolute',
  zIndex: '1',
  left: { base: '82%', md: '76%' },
  top: '50%',
  width: { base: '116px', md: '230px', xl: '340px' },
  transform: 'translate(-50%, -50%)',
  pointerEvents: 'none',
})

type ParcelHeadProps = { title: string; skin: Skin; bow?: boolean }

export function ParcelHead({ title, skin, bow }: ParcelHeadProps) {
  return (
    <header className={css({ position: 'relative' })}>
      <div className={top}>
        <a href="/" aria-label="Doug March, home" className={css({ display: 'block' })}>
          <BrandLockup variant="mark-only-md" mode="original" />
        </a>
      </div>
      <div className={cx(band, skin.paper)}>
        <span aria-hidden="true" className={cx(upright, skin.ribbon)} />
        <h1 className={cx(printed, skin.ribbon)}>{title}</h1>
        {bow ? (
          <div className={bowSeat}>
            <Bow variant="small" />
          </div>
        ) : null}
      </div>
      <NavBlocks place="head" />
    </header>
  )
}
