import { cube3x3x3 } from 'cubing/puzzles'
import { describe, expect, test } from 'vitest'
import { CUBING_ORBITS, cubingPieceHome, stickeringMask } from './highlight.ts'

describe('masker pemutar 3D', () => {
  // Pastikan urutan potongan yang kita tulis sama dengan model cubing.js:
  // gerakan satu sisi di cubing.js hanya boleh memindahkan potongan yang namanya memuat huruf sisi itu.
  test.each(['U', 'D', 'R', 'L', 'F', 'B'])('urutan potongan cocok untuk gerakan %s', async (face) => {
    const kpuzzle = await cube3x3x3.kpuzzle()
    const data = kpuzzle.defaultPattern().applyAlg(face).patternData
    for (const orbit of ['EDGES', 'CORNERS'] as const) {
      const moved = data[orbit].pieces.map((piece, i) => (piece !== i ? CUBING_ORBITS[orbit][i] : null)).filter(Boolean)
      const expected = CUBING_ORBITS[orbit].filter((name) => name.includes(face))
      expect(moved.sort()).toEqual(expected.sort())
    }
  })

  test('U cubing (putih) = bawah kita, R cubing = kiri kita (z2)', () => {
    expect(cubingPieceHome('UF')).toEqual([0, -1, 1])
    expect(cubingPieceHome('DBR')).toEqual([-1, 1, -1])
  })

  test('silang putih: hanya 4 sisi putih yang berwarna', () => {
    expect(stickeringMask('cross')).toBe('EDGES:----IIIIIIII,CORNERS:IIIIIIII,CENTERS:------')
  })

  test('OLL: dua lapisan bawah redup, lapisan atas hanya kuning', () => {
    expect(stickeringMask('oll')).toBe('EDGES:DDDDOOOODDDD,CORNERS:DDDDOOOO,CENTERS:------')
  })
})
