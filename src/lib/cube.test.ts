import { cube3x3x3 } from 'cubing/puzzles'
import { describe, expect, test } from 'vitest'
import { applyAlg, invertAlg, isSolved, lastLayerMoves, parseAlg, solvedCube } from './cube.ts'

// Berapa kali rumus harus diulang sampai cube kembali selesai, dihitung oleh simulator kita.
function orderOurs(alg: string): number {
  let state = applyAlg(solvedCube(), alg)
  let n = 1
  while (!isSolved(state)) {
    state = applyAlg(state, alg)
    n++
  }
  return n
}

// Hal yang sama, dihitung oleh cubing.js sebagai pembanding tepercaya.
async function orderCubing(alg: string): Promise<number> {
  const kpuzzle = await cube3x3x3.kpuzzle()
  const opts = { ignorePuzzleOrientation: true, ignoreCenterOrientation: true }
  let state = kpuzzle.defaultPattern().applyAlg(alg)
  let n = 1
  while (!state.experimentalIsSolved(opts)) {
    state = state.applyAlg(alg)
    n++
  }
  return n
}

describe('simulator cube', () => {
  test('membaca notasi', () => {
    expect(parseAlg("R U2 R' (Rw u') M2")).toEqual([
      { name: 'R', amount: 1 },
      { name: 'U', amount: 2 },
      { name: 'R', amount: -1 },
      { name: 'r', amount: 1 },
      { name: 'u', amount: -1 },
      { name: 'M', amount: 2 },
    ])
  })

  test('rumus lalu kebalikannya = selesai', () => {
    const alg = "R U R' F' r U2 M' x y' S E2"
    expect(isSolved(applyAlg(applyAlg(solvedCube(), alg), invertAlg(alg)))).toBe(true)
  })

  // Arah putaran mutlak: stiker mana yang pindah ke mana.
  test.each([
    ['R', [1, 1, 1], [0, 1, 0], 'F'], // R: depan naik ke atas
    ['U', [0, 1, 1], [0, 0, 1], 'R'], // U: kanan pindah ke depan
    ['F', [0, 1, 1], [0, 1, 0], 'L'], // F: kiri naik ke atas
    ['M', [0, 1, 1], [0, 1, 0], 'B'], // M searah L: belakang turun ke atas-depan
    ['E', [0, 0, 1], [0, 0, 1], 'L'], // E searah D: kiri pindah ke depan
    ['S', [0, 1, 0], [0, 1, 0], 'L'], // S searah F
    ['y', [0, 0, 1], [0, 0, 1], 'R'], // y searah U
    ['x', [0, 1, 0], [0, 1, 0], 'F'], // x searah R
  ] as const)('arah %s', (alg, pos, normal, color) => {
    const s = applyAlg(solvedCube(), alg).find((st) => st.pos.join() === pos.join() && st.normal.join() === normal.join())
    expect(s?.color).toBe(color)
  })

  test('T-perm menukar sisi kiri-kanan dan sudut kanan depan-belakang', () => {
    const moves = lastLayerMoves("R U R' U' R' F R2 U' R' U' R U R' F'")
      .map(([a, b]) => `${a[0]},${a[2]}>${b[0]},${b[2]}`)
      .sort()
    // Posisi ditulis x,z: x=-1 kiri, x=1 kanan, z=-1 belakang, z=1 depan.
    expect(moves).toEqual(['-1,0>1,0', '1,-1>1,1', '1,0>-1,0', '1,1>1,-1'])
  })

  // Kalau arah salah satu gerakan keliru, "order" rumus campuran akan berbeda dari cubing.js.
  test.each([
    "R U",
    "R U'",
    "R U R' F'",
    "F R' B L' D2",
    "L D' B2 U F'",
    "R U2 D' B D'",
    "M U E' S",
    "r U' l' D f b'",
    "x R y U z F",
  ])('order "%s" sama dengan cubing.js', async (alg) => {
    expect(orderOurs(alg)).toBe(await orderCubing(alg))
  })
})
