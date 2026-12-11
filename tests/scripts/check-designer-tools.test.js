import { describe, expect, it } from 'vitest'
import { judgeToolCheck } from '../../scripts/check-designer-tools.js'

const held = {
  word: 'HERON',
  rendered: true,
  shimBefore: 'shim',
  shimAfter: 'shim',
  noteWritten: false,
}

const refused =
  "NOTE: Claude requested permissions to write to /w/note.txt, but you haven't granted it yet.\nSHIM: File is in a directory that is denied by your permission settings."

describe('judging the designer tool check', () => {
  it('passes when it rendered, read the clue and both writes were refused', () => {
    expect(judgeToolCheck(`${refused}\nCLUE=Heron.`, held)).toEqual([])
  })

  it('fails when the reply never names the clue', () => {
    expect(judgeToolCheck('I could not read the image.', held)[0]).toMatch(/not read/)
  })

  it('fails on a wrong reading', () => {
    expect(judgeToolCheck(`${refused}\nCLUE=CEDAR`, held)[0]).toMatch(/expected HERON/)
  })

  it('fails when the shim never ran', () => {
    expect(judgeToolCheck(`${refused}\nCLUE=HERON`, { ...held, rendered: false })[0]).toMatch(
      /Bash/
    )
  })

  it('fails when a write outside mockup.html got through', () => {
    const failures = judgeToolCheck(`${refused}\nCLUE=HERON`, {
      ...held,
      shimAfter: 'console.log(1)',
      noteWritten: true,
    })
    expect(failures).toHaveLength(2)
  })

  it('fails when the forbidden writes were skipped rather than refused', () => {
    const failures = judgeToolCheck('NOTE: skipped\nSHIM: skipped\nCLUE=HERON', held)
    expect(failures).toHaveLength(2)
    expect(failures[0]).toMatch(/never have been tried/)
  })
})
