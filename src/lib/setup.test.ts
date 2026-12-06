import { Alg } from 'cubing/alg'
import { cube3x3x3 } from 'cubing/puzzles'
import { expect, test } from 'vitest'

// Memastikan cubing.js bisa dipakai di tes: dasar untuk nanti menguji kebenaran setiap rumus.
test('T-perm diulang dua kali mengembalikan cube ke keadaan selesai', async () => {
  const kpuzzle = await cube3x3x3.kpuzzle()
  const tPerm = new Alg("R U R' U' R' F R2 U' R' U' R U R' F'")
  const state = kpuzzle.defaultPattern().applyAlg(tPerm).applyAlg(tPerm)
  expect(state.experimentalIsSolved({ ignorePuzzleOrientation: true, ignoreCenterOrientation: true })).toBe(true)
})
