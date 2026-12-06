import { describe, expect, test } from 'vitest'
import { applyAlg, caseState, solvedCube } from '../lib/cube.ts'
import { f2lCaseKey, f2lGroup, isPairSticker } from '../lib/f2l.ts'
import { f2l } from './f2l.ts'

const key = (s: { pos: number[]; normal: number[] }) => `${s.pos.join()}|${s.normal.join()}`

describe('F2L', () => {
  test('ada 41 kasus', () => {
    expect(f2l).toHaveLength(41)
  })

  test.each(f2l)('$name hanya mengubah pasangan depan-kanan dan lapisan atas', ({ alg }) => {
    const before = solvedCube()
    const after = applyAlg(before, alg)
    // Silang putih, tengah, dan tiga slot lain harus kembali ke tempatnya.
    const broken = after.filter(
      (s) => before[s.id].pos[1] !== 1 && !isPairSticker(s.id) && key(s) !== key(before[s.id]),
    )
    expect(broken).toEqual([])
  })

  test.each(f2l)('$name masuk grup yang benar', ({ group, alg }) => {
    expect(f2lGroup(caseState(alg))).toBe(group)
  })

  // 41 kasus berbeda = semua kemungkinan letak pasangan (24 + 6 + 6 + 5) tercakup.
  test('semua 41 kasus berbeda dan tidak ada yang sudah selesai', () => {
    const keys = f2l.map((c) => f2lCaseKey(caseState(c.alg)))
    expect(new Set(keys).size).toBe(41)
    expect(keys).not.toContain(f2lCaseKey(solvedCube()))
  })
})
