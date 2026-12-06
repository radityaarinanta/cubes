import { describe, expect, test } from 'vitest'
import { applyAlg, solvedCube, type CubeState } from '../lib/cube.ts'
import { pll } from './pll.ts'

// Warna di setiap posisi stiker, diurutkan menurut posisi agar dua keadaan bisa dibandingkan.
const fingerprint = (state: CubeState) =>
  state
    .map((s) => `${s.pos.join()}|${s.normal.join()}:${s.color}`)
    .sort()
    .join(';')
const solvedFp = fingerprint(solvedCube())

// Bentuk siklus perpindahan sudut / sisi lapisan atas, mis. [2, 2] = dua pasang ditukar.
function cycleType(alg: string, kind: 'corner' | 'edge'): number[] {
  const before = solvedCube()
  const after = applyAlg(before, alg)
  const isKind = (x: number, z: number) => (kind === 'corner' ? x !== 0 && z !== 0 : (x === 0) !== (z === 0))
  // Lacak stiker atas (menghadap U) tiap potongan.
  const top = before.filter((s) => s.normal[1] === 1 && isKind(s.pos[0], s.pos[2]))
  const dest = new Map(top.map((s) => [s.pos.join(), after[s.id].pos.join()]))
  const seen = new Set<string>()
  const cycles: number[] = []
  for (const start of dest.keys()) {
    if (seen.has(start)) continue
    let len = 0
    for (let p = start; !seen.has(p); p = dest.get(p)!) {
      seen.add(p)
      len++
    }
    if (len > 1) cycles.push(len)
  }
  return cycles.sort()
}

const expected: Record<string, { corners: number[]; edges: number[] }> = {
  ua: { corners: [], edges: [3] },
  ub: { corners: [], edges: [3] },
  h: { corners: [], edges: [2, 2] },
  z: { corners: [], edges: [2, 2] },
  aa: { corners: [3], edges: [] },
  ab: { corners: [3], edges: [] },
  e: { corners: [2, 2], edges: [] },
  t: { corners: [2], edges: [2] },
  ja: { corners: [2], edges: [2] },
  jb: { corners: [2], edges: [2] },
  ra: { corners: [2], edges: [2] },
  rb: { corners: [2], edges: [2] },
  f: { corners: [2], edges: [2] },
  ga: { corners: [3], edges: [3] },
  gb: { corners: [3], edges: [3] },
  gc: { corners: [3], edges: [3] },
  gd: { corners: [3], edges: [3] },
  v: { corners: [2], edges: [2] },
  y: { corners: [2], edges: [2] },
  na: { corners: [2], edges: [2] },
  nb: { corners: [2], edges: [2] },
}

describe('PLL', () => {
  test('ada 21 kasus dengan id unik', () => {
    expect(pll).toHaveLength(21)
    expect(new Set(pll.map((c) => c.id)).size).toBe(21)
  })

  test.each(pll)('$name hanya memindahkan potongan lapisan atas tanpa memutarnya', ({ alg }) => {
    const before = solvedCube()
    const after = applyAlg(before, alg)
    // Stiker di luar lapisan atas (termasuk tengah) harus kembali ke tempat semula.
    const displaced = after
      .filter((s) => before[s.id].pos[1] !== 1 || s.color === 'U')
      .filter((s) => fingerprint([s]) !== fingerprint([before[s.id]]))
    // Kecuali stiker kuning yang boleh pindah, asal tetap menghadap atas.
    const bad = displaced.filter((s) => !(s.color === 'U' && s.normal[1] === 1 && s.pos[1] === 1))
    expect(bad.map((s) => `${s.color}@${s.pos}|${s.normal}`)).toEqual([])
    expect(fingerprint(after)).not.toBe(solvedFp)
  })

  test.each(pll)('$name menukar potongan sesuai jenisnya', ({ id, alg }) => {
    expect({ corners: cycleType(alg, 'corner'), edges: cycleType(alg, 'edge') }).toEqual(expected[id])
  })

  // Dua rumus untuk kasus yang sama (hanya beda putaran U sebelum/sesudah) berarti ada yang salah.
  test('semua kasus berbeda satu sama lain', () => {
    const aufs = ['', 'U', 'U2', "U'"]
    const variants = (alg: string) => {
      const set = new Set<string>()
      for (const a of aufs) for (const b of aufs) set.add(fingerprint(applyAlg(solvedCube(), `${a} ${alg} ${b}`)))
      return set
    }
    for (let i = 0; i < pll.length; i++) {
      const vi = variants(pll[i].alg)
      for (let j = i + 1; j < pll.length; j++) {
        const fj = fingerprint(applyAlg(solvedCube(), pll[j].alg))
        expect(vi.has(fj), `${pll[i].name} dan ${pll[j].name} kasus yang sama`).toBe(false)
      }
    }
  })
})
