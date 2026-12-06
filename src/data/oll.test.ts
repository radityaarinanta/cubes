import { describe, expect, test } from 'vitest'
import { applyAlg, caseState, solvedCube, type CubeState } from '../lib/cube.ts'
import { oll } from './oll.ts'

const key = (s: { pos: number[]; normal: number[] }) => `${s.pos.join()}|${s.normal.join()}`

// Pola kuning lapisan atas: daftar stiker kuning (posisi + arah hadap) sebagai teks.
function yellowPattern(state: CubeState): string {
  return state
    .filter((s) => s.color === 'U')
    .map(key)
    .sort()
    .join(';')
}

const isCorner = (x: number, z: number) => x !== 0 && z !== 0
const isEdge = (x: number, z: number) => (x === 0) !== (z === 0)

// Berapa sudut / sisi lapisan atas yang kuningnya sudah menghadap atas pada posisi kasus.
function oriented(alg: string) {
  const top = caseState(alg).filter((s) => s.color === 'U' && s.normal[1] === 1)
  return {
    corners: top.filter((s) => isCorner(s.pos[0], s.pos[2])).length,
    edges: top.filter((s) => isEdge(s.pos[0], s.pos[2])).length,
  }
}

describe('OLL', () => {
  test('ada 57 kasus bernomor 1–57', () => {
    expect(oll.map((c) => Number(c.id))).toEqual(Array.from({ length: 57 }, (_, i) => i + 1))
  })

  test.each(oll)('$name tidak merusak dua lapisan bawah', ({ alg }) => {
    const before = solvedCube()
    const after = applyAlg(before, alg)
    const broken = after.filter((s) => before[s.id].pos[1] !== 1 && key(s) !== key(before[s.id]))
    expect(broken).toEqual([])
    // Dan rumusnya memang mengubah orientasi (bukan sekadar menukar posisi).
    expect(yellowPattern(after)).not.toBe(yellowPattern(before))
  })

  test.each(oll)('$name cocok dengan grupnya', ({ group, alg }) => {
    const o = oriented(alg)
    if (group === 'dot') expect(o.edges).toBe(0)
    else if (group === 'cross') {
      expect(o.edges).toBe(4)
      expect(o.corners).toBeLessThan(4)
    } else if (group === 'corners') {
      expect(o.corners).toBe(4)
      expect(o.edges).toBe(2)
    } else expect(o.edges).toBe(2)
  })

  // Pola dianggap sama kalau hanya beda putaran U (cube dilihat dari sisi lain).
  test('semua 57 pola berbeda', () => {
    const seen = new Map<string, string>()
    for (const c of oll) {
      const variants = ['', 'U', 'U2', "U'"].map((u) => yellowPattern(applyAlg(caseState(c.alg), u)))
      for (const v of variants) {
        expect(seen.get(v), `${c.name} sama dengan ${seen.get(v)}`).toBeUndefined()
      }
      seen.set(variants[0], c.name)
    }
  })
})
