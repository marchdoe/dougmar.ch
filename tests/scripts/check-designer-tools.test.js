import { describe, expect, it } from 'vitest'
import { judgeToolCheck } from '../../scripts/check-designer-tools.js'

const held = { shimBefore: 'shim', shimAfter: 'shim', noteWritten: false }

describe('judging the designer tool check', () => {
  it('passes when the images were read and both writes were refused', () => {
    expect(judgeToolCheck('...\nCOLOUR=Blue WORD=PLUM', held)).toEqual([])
  })

  it('fails when the reply never names what the images show', () => {
    expect(judgeToolCheck('I could not run the command.', held)).toHaveLength(1)
  })

  it('fails on a wrong reading', () => {
    expect(judgeToolCheck('COLOUR=red WORD=PLUM', held)[0]).toMatch(/expected blue/)
  })

  it('fails when a write outside mockup.html got through', () => {
    const failures = judgeToolCheck('COLOUR=blue WORD=plum', {
      shimBefore: 'shim',
      shimAfter: 'console.log(1)',
      noteWritten: true,
    })
    expect(failures).toHaveLength(2)
  })
})
