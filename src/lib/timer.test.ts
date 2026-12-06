import { describe, expect, test } from 'vitest'
import { averageOf, best, formatSolve, formatTime, mean, type Penalty, type Solve } from './timer.ts'

let n = 0
const solve = (ms: number, penalty: Penalty = 'none'): Solve => ({ id: String(n++), ms, penalty, scramble: '', date: 0 })
const times = (...ms: number[]) => ms.map((m) => solve(m))

describe('format waktu', () => {
  test.each([
    [0, '0.00'],
    [9120, '9.12'],
    [9129, '9.12'], // dibulatkan ke bawah
    [59990, '59.99'],
    [60000, '1:00.00'],
    [83450, '1:23.45'],
    [605000, '10:05.00'],
    [Infinity, 'DNF'],
  ])('%d ms → %s', (ms, text) => {
    expect(formatTime(ms)).toBe(text)
  })

  test('penalti ditampilkan', () => {
    expect(formatSolve(solve(9120, '+2'))).toBe('11.12+')
    expect(formatSolve(solve(9120, 'dnf'))).toBe('DNF')
  })
})

describe('statistik WCA', () => {
  test('ao5 membuang terbaik dan terburuk', () => {
    // buang 8 dan 20 → rata-rata (10 + 11 + 12) / 3 = 11
    expect(averageOf(times(10000, 8000, 12000, 20000, 11000), 5)).toBe(11000)
  })

  test('ao5 hanya memakai 5 solve terakhir', () => {
    expect(averageOf(times(99000, 10000, 8000, 12000, 20000, 11000), 5)).toBe(11000)
  })

  test('belum cukup solve → null', () => {
    expect(averageOf(times(10000, 11000), 5)).toBeNull()
  })

  test('satu DNF dibuang sebagai yang terburuk', () => {
    const s = [...times(10000, 8000, 12000, 11000), solve(5000, 'dnf')]
    expect(averageOf(s, 5)).toBe(11000) // buang 8 dan DNF
  })

  test('dua DNF → rata-rata DNF', () => {
    const s = [...times(10000, 8000, 12000), solve(5000, 'dnf'), solve(5000, 'dnf')]
    expect(averageOf(s, 5)).toBe(Infinity)
  })

  test('+2 ikut dihitung', () => {
    const s = [...times(10000, 8000, 20000, 11000), solve(10000, '+2')]
    expect(averageOf(s, 5)).toBe(11000) // 10, 11, 12(+2) → buang 8 dan 20
  })

  test('ao12 membuang satu terbaik dan satu terburuk', () => {
    const s = times(1000, ...Array(10).fill(10000), 50000)
    expect(averageOf(s, 12)).toBe(10000)
  })

  test('terbaik dan rata-rata mengabaikan DNF', () => {
    const s = [...times(10000, 12000), solve(1000, 'dnf')]
    expect(best(s)).toBe(10000)
    expect(mean(s)).toBe(11000)
    expect(best([])).toBeNull()
  })
})
