import { describe, expect, test } from 'vitest'
import { applyAlg, isSolved, parseAlg, solvedCube } from '../lib/cube.ts'
import { notationGroups } from './notation.ts'

const moves = notationGroups.flatMap((g) => g.moves)

describe('notasi', () => {
  test('setiap gerakan unik dan bisa dibaca', () => {
    expect(new Set(moves.map((m) => m.move)).size).toBe(moves.length)
    for (const m of moves) expect(() => parseAlg(m.move)).not.toThrow()
  })

  test.each(moves)('$move: empat kali (atau dua kali untuk 180°) kembali ke awal', ({ move }) => {
    const times = move.endsWith('2') ? 2 : 4
    expect(isSolved(applyAlg(solvedCube(), Array(times).fill(move).join(' ')))).toBe(true)
    expect(isSolved(applyAlg(solvedCube(), move))).toBe(['x', 'y', 'z'].includes(move))
  })

  // Penjelasan di teks: "r searah R", "M searah L", "E searah D", "S searah F".
  test.each([
    ['r', "R M'"],
    ['u', "U E'"],
    ['f', 'F S'],
    ['M', "L' R x'"],
    ['x', "R M' L'"],
  ])('%s sama dengan %s', (a, b) => {
    const key = (alg: string) =>
      applyAlg(solvedCube(), alg)
        .map((s) => `${s.pos}|${s.normal}:${s.color}`)
        .sort()
        .join(';')
    expect(key(a)).toBe(key(b))
  })
})
