import { describe, expect, test } from 'vitest'
import { applyAlg, caseState, solvedCube, type CubeState } from '../lib/cube.ts'
import { crossCases } from './cross.ts'

const SOLVED = solvedCube()
const zeros = (p: number[]) => p.filter((c) => c === 0).length
const crossIds = SOLVED.filter((s) => s.pos[1] === -1 && zeros(s.pos) === 1).map((s) => s.id)
const targetIds = crossIds.filter((id) => SOLVED[id].pos[2] === 1) // putih-hijau, depan-bawah
const otherIds = crossIds.filter((id) => !targetIds.includes(id))

const inPlace = (st: CubeState, id: number) =>
  st[id].pos.join() === SOLVED[id].pos.join() && st[id].normal.join() === SOLVED[id].normal.join()
const layer = { top: 1, middle: 0, bottom: -1 } as const

describe('Cross', () => {
  test('id unik', () => {
    expect(new Set(crossCases.map((c) => c.id)).size).toBe(crossCases.length)
  })

  test.each(crossCases)('$id', (c) => {
    const start = caseState(c.alg)
    // Tiga sisi silang lain sudah jadi, sisi putih-hijau belum.
    expect(otherIds.every((id) => inPlace(start, id))).toBe(true)
    expect(targetIds.every((id) => inPlace(start, id))).toBe(false)
    // Sisi putih-hijau ada di lapisan yang sesuai grupnya.
    expect(start[targetIds[0]].pos[1]).toBe(layer[c.group])

    for (const alg of [c.alg, ...(c.alts ?? [])]) {
      const end = applyAlg(start, alg)
      expect(crossIds.every((id) => inPlace(end, id)), alg).toBe(true)
    }
  })

  test('nama sesuai arah stiker putih', () => {
    const facing = (id: string) => {
      const c = crossCases.find((x) => x.id === id)!
      const white = caseState(c.alg)[targetIds.find((i) => SOLVED[i].color === 'D')!]
      return white.normal.join()
    }
    expect(facing('top-white-up')).toBe('0,1,0')
    expect(facing('top-white-front')).toBe('0,0,1')
    expect(facing('top-white-right')).toBe('1,0,0')
    expect(facing('top-white-left')).toBe('-1,0,0')
    expect(facing('middle-right-out')).toBe('1,0,0')
    expect(facing('middle-left-out')).toBe('-1,0,0')
    expect(facing('middle-right-front')).toBe('0,0,1')
    expect(facing('middle-left-front')).toBe('0,0,1')
    expect(facing('bottom-flipped')).toBe('0,0,1')
  })
})
