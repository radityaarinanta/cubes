import { applyAlg, caseState, solvedCube, type CubeState, type Sticker } from './cube.ts'

// Mode sorotan diagram: potongan mana yang diberi warna, sisanya abu-abu.
export type DiagramMode =
  | 'pll' // tampak atas, semua warna + panah
  | 'oll' // tampak atas, hanya kuning
  | 'edges' // tampak atas, hanya sisi kuning (silang kuning)
  | 'cross' // tampak miring, silang putih
  | 'corners' // tampak miring, seluruh lapisan putih
  | 'secondLayer' // tampak miring, dua lapisan bawah
  | 'f2l' // tampak miring, dua lapisan bawah + pasangan
  | 'full' // tampak miring, semua warna (untuk notasi)

export const isTopView = (mode: DiagramMode) => mode === 'pll' || mode === 'oll' || mode === 'edges'

const SOLVED = solvedCube()

// Posisi asal potongan sebuah stiker (saat cube selesai).
const home = (s: Sticker) => SOLVED[s.id].pos
const isCenter = ([x, y, z]: number[]) => [x, y, z].filter((c) => c === 0).length === 2
const isEdge = ([x, y, z]: number[]) => [x, y, z].filter((c) => c === 0).length === 1

export const isCornerPiece = (s: Sticker) => home(s).every((c) => c !== 0)

// Apakah potongan dengan posisi asal p diberi warna pada diagram tampak miring?
function isoColoredPiece(mode: DiagramMode, p: number[]): boolean {
  if (isCenter(p)) return mode !== 'f2l' || p[1] !== 1 // tengah selalu berwarna, kecuali kuning di F2L
  switch (mode) {
    case 'full':
      return true
    case 'cross':
      return p[1] === -1 && isEdge(p)
    case 'corners':
      return p[1] === -1
    default:
      return p[1] !== 1 // dua lapisan bawah (termasuk pasangan F2L)
  }
}

export const isoColored = (mode: DiagramMode, s: Sticker) => isoColoredPiece(mode, home(s))

// --- Masker untuk pemutar 3D cubing.js ------------------------------------

// Urutan potongan di model 3x3 cubing.js (posisi menurut cube bawaannya: putih di atas).
export const CUBING_ORBITS = {
  EDGES: ['UF', 'UR', 'UB', 'UL', 'DF', 'DR', 'DB', 'DL', 'FR', 'FL', 'BR', 'BL'],
  CORNERS: ['UFR', 'URB', 'UBL', 'ULF', 'DRF', 'DFL', 'DLB', 'DBR'],
  CENTERS: ['U', 'L', 'F', 'R', 'B', 'D'],
}

// Posisi potongan cubing.js di sistem kita. Pemutar memakai z2 (kuning di atas),
// jadi x dan y terbalik: U cubing = bawah kita, R cubing = kiri kita.
export function cubingPieceHome(name: string): number[] {
  const p = [0, 0, 0]
  for (const ch of name) {
    if (ch === 'U') p[1] = 1
    if (ch === 'D') p[1] = -1
    if (ch === 'R') p[0] = 1
    if (ch === 'L') p[0] = -1
    if (ch === 'F') p[2] = 1
    if (ch === 'B') p[2] = -1
  }
  return [-p[0] + 0, -p[1] + 0, p[2]]
}

/**
 * Masker cubing.js yang meniru diagram: "-" normal, "I" abu-abu, "D" redup,
 * "O" hanya stiker utama (stiker kuning untuk lapisan atas).
 */
export function stickeringMask(mode: DiagramMode): string {
  const charFor = (p: number[]) => {
    if (isCenter(p)) return '-'
    if (!isTopView(mode)) return isoColoredPiece(mode, p) ? '-' : 'I'
    if (p[1] !== 1) return 'D' // dua lapisan bawah: sudah selesai, dibuat redup
    if (mode === 'pll') return '-'
    if (mode === 'oll') return 'O'
    return isEdge(p) ? 'O' : 'I' // silang kuning: hanya sisi
  }
  return Object.entries(CUBING_ORBITS)
    .map(([orbit, names]) => `${orbit}:${names.map((n) => charFor(cubingPieceHome(n))).join('')}`)
    .join(',')
}

// Keadaan cube yang digambar: dari setup kalau ada, kalau tidak dari kebalikan rumus.
export const diagramState = (alg: string, setup?: string): CubeState =>
  setup !== undefined ? applyAlg(solvedCube(), setup) : caseState(alg)
