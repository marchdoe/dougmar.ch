import { createFileRoute } from '@tanstack/react-router'
import { css } from '../../styled-system/css'
import { CanopyWide } from '../components/generated/CanopyWide'
import { HubMark } from '../components/generated/HubMark'

export const Route = createFileRoute('/og')({ component: OgCard })

function OgName() {
  return (
    <h1
      className={css({
        position: 'absolute',
        left: '671px',
        top: '430px',
        transform: 'translate(-50%, -50%)',
        width: 'max-content',
        textAlign: 'center',
        fontFamily: 'display',
        fontWeight: 'bold',
        fontSize: '136px',
        lineHeight: '0.9',
        letterSpacing: '-0.045em',
        color: 'text',
      })}
    >
      <span className={css({ display: 'block', position: 'relative', left: '-0.13em' })}>
        Doug{' '}
      </span>
      <span className={css({ display: 'block', position: 'relative', left: '0.09em' })}>March</span>
    </h1>
  )
}

function OgCard() {
  return (
    <div
      className={css({
        position: 'fixed',
        inset: '0',
        zIndex: 9999,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        bg: 'bg',
      })}
    >
      <div
        className={css({
          position: 'relative',
          flex: 'none',
          width: '1200px',
          height: '630px',
          overflow: 'hidden',
          bg: 'bg',
        })}
      >
        {/* The home umbrella at 1.1 scale, cropped so the front panel leads. */}
        <CanopyWide
          className={css({
            position: 'absolute',
            left: '-156px',
            top: '-190px',
            width: '1584px',
            height: '935px',
            maxWidth: 'none',
          })}
        />
        <div
          className={css({
            position: 'absolute',
            left: '526px',
            top: '48px',
            width: '88px',
            height: '88px',
          })}
        >
          <HubMark />
        </div>
        <OgName />
      </div>
    </div>
  )
}
