import { describe, expect, test } from 'vitest'
import { applyAlg, caseState, isSolved, solvedCube, type CubeState, type Sticker } from '../lib/cube.ts'
import { diagramState } from '../lib/highlight.ts'
import { beginnerContent } from './beginner.ts'
import { oll } from './oll.ts'

const SOLVED = solvedCube()
const home = (s: Sticker) => SOLVED[s.id]
const inPlace = (s: Sticker) => s.pos.join() === home(s).pos.join() && s.normal.join() === home(s).normal.join()
const zeros = (p: number[]) => p.filter((c) => c === 0).length

// Potongan (berdasarkan posisi asal) yang harus sudah benar.
const solvedWhere = (state: CubeState, pick: (home: number[]) => boolean) =>
  state.filter((s) => pick(home(s).pos)).every(inPlace)

const crossDone = (st: CubeState) => solvedWhere(st, (p) => p[1] === -1 && zeros(p) === 1)
const bottomDone = (st: CubeState) => solvedWhere(st, (p) => p[1] === -1)
const twoLayersDone = (st: CubeState) => solvedWhere(st, (p) => p[1] !== 1)
const yellowEdgesUp = (st: CubeState) =>
  st.filter((s) => s.color === 'U' && s.normal[1] === 1 && zeros(s.pos) === 1).length
const yellowCornersUp = (st: CubeState) =>
  st.filter((s) => s.color === 'U' && s.normal[1] === 1 && zeros(s.pos) === 0).length

const steps = beginnerContent
const run = (c: { alg: string; setup?: string }) => {
  const start = diagramState(c.alg, c.setup)
  return { start, end: applyAlg(start, c.alg) }
}
const find = (step: keyof typeof steps, id: string) => steps[step].cases.find((c) => c.id === id)!

describe('Metode pemula', () => {
  test.each(steps['white-cross'].cases)('silang putih: $id menurunkan kelopak', (c) => {
    const { start, end } = run(c)
    // Kelopak berada di atas dengan stiker putih menghadap atas.
    expect(start.filter((s) => s.color === 'D' && zeros(s.pos) === 1 && s.normal[1] === 1).length).toBeGreaterThan(0)
    expect(crossDone(end)).toBe(true)
  })

  test.each(steps['white-corners'].cases)('sudut putih: $id', (c) => {
    const { start, end } = run(c)
    expect(crossDone(start)).toBe(true)
    expect(bottomDone(start)).toBe(false)
    expect(bottomDone(end)).toBe(true)
  })

  test('sudut putih: 1, 3, 5 kali sesuai arah stiker putih', () => {
    const whiteNormal = (id: string) => {
      const st = run(find('white-corners', id)).start
      return st.find((s) => s.color === 'D' && s.pos.join() === '1,1,1')!.normal.join()
    }
    expect(whiteNormal('white-right')).toBe('1,0,0')
    expect(whiteNormal('white-up')).toBe('0,1,0')
    expect(whiteNormal('white-front')).toBe('0,0,1')
  })

  test.each(steps['second-layer'].cases)('lapisan kedua: $id', (c) => {
    const { start, end } = run(c)
    expect(bottomDone(start)).toBe(true)
    expect(twoLayersDone(start)).toBe(false)
    expect(twoLayersDone(end)).toBe(true)
  })

  test('silang kuning: titik → L → garis → silang', () => {
    const counts = ['dot', 'l', 'line'].map((id) => {
      const { start, end } = run(find('yellow-cross', id))
      expect(twoLayersDone(start)).toBe(true)
      return [yellowEdgesUp(start), yellowEdgesUp(end)]
    })
    expect(counts).toEqual([
      [0, 2],
      [2, 2],
      [2, 4],
    ])
    // L dipegang di kiri-belakang, garis mendatar (kiri-kanan).
    const up = (id: string) =>
      run(find('yellow-cross', id))
        .start.filter((s) => s.color === 'U' && s.normal[1] === 1 && zeros(s.pos) === 1)
        .map((s) => `${s.pos[0]},${s.pos[2]}`)
        .sort()
    expect(up('l')).toEqual(['-1,0', '0,-1'])
    expect(up('line')).toEqual(['-1,0', '1,0'])
  })

  test('muka kuning: ikan langsung selesai, 0 dan 2 sudut menjadi ikan', () => {
    const fish = run(find('yellow-face', 'fish'))
    expect(yellowCornersUp(fish.start)).toBe(1)
    expect(yellowCornersUp(fish.end)).toBe(4)
    for (const id of ['zero', 'two']) {
      const { start, end } = run(find('yellow-face', id))
      expect(yellowEdgesUp(start)).toBe(4)
      expect(yellowCornersUp(start)).toBe(id === 'zero' ? 0 : 2)
      expect(yellowCornersUp(end)).toBe(1)
      // Aturan di teks: kuning sudut kiri-depan menghadap kiri (0 sudut) atau depan (2 sudut).
      const fl = start.find((s) => s.color === 'U' && s.pos.join() === '-1,1,1')!
      expect(fl.normal.join()).toBe(id === 'zero' ? '-1,0,0' : '0,0,1')
    }
  })

  // Aturan itu harus berlaku untuk SEMUA variasi 0 dan 2 sudut, bukan hanya contoh di gambar.
  test('aturan kiri-depan berlaku untuk semua variasi', () => {
    const SUNE = find('yellow-face', 'fish').alg
    for (const c of oll.filter((o) => o.group === 'cross')) {
      for (const u of ['', 'U', 'U2', "U'"]) {
        const st = applyAlg(caseState(c.alg), u)
        const n = yellowCornersUp(st)
        const fl = st.find((s) => s.color === 'U' && s.pos.join() === '-1,1,1')!.normal.join()
        if ((n === 0 && fl === '-1,0,0') || (n === 2 && fl === '0,0,1')) {
          expect(yellowCornersUp(applyAlg(st, SUNE)), `${c.name} ${u}`).toBe(1)
        }
      }
    }
  })

  test.each([...steps['yellow-corners'].cases, ...steps['yellow-edges'].cases])(
    '$id menjaga muka kuning dan menyelesaikan kasusnya',
    (c) => {
      const { start, end } = run(c)
      expect(yellowCornersUp(start) + yellowEdgesUp(start)).toBe(8)
      expect(isSolved(end)).toBe(true)
    },
  )
})
