// Simulator cube 3x3 sederhana berbasis stiker.
// Setiap stiker punya posisi (x, y, z ∈ {-1, 0, 1}) dan arah hadap (normal).
// Sumbu: x ke kanan (R), y ke atas (U), z ke depan (F).

export type Face = 'U' | 'D' | 'F' | 'B' | 'R' | 'L'
export type Vec = [number, number, number]

export type Sticker = {
  id: number
  pos: Vec
  normal: Vec
  color: Face // warna = sisi asalnya saat cube selesai
}

export type CubeState = Sticker[]

const FACE_NORMALS: Record<Face, Vec> = {
  U: [0, 1, 0],
  D: [0, -1, 0],
  R: [1, 0, 0],
  L: [-1, 0, 0],
  F: [0, 0, 1],
  B: [0, 0, -1],
}
const FACES = Object.keys(FACE_NORMALS) as Face[]

export function solvedCube(): CubeState {
  const stickers: CubeState = []
  for (const x of [-1, 0, 1])
    for (const y of [-1, 0, 1])
      for (const z of [-1, 0, 1])
        for (const face of FACES) {
          const n = FACE_NORMALS[face]
          const pos: Vec = [x, y, z]
          const axis = n.findIndex((c) => c !== 0)
          if (pos[axis] === n[axis]) stickers.push({ id: stickers.length, pos, normal: n, color: face })
        }
  return stickers
}

// --- Gerakan -------------------------------------------------------------

type Axis = 0 | 1 | 2
type MoveDef = { axis: Axis; sign: 1 | -1; inLayer: (c: number) => boolean }

const outer = (s: 1 | -1) => (c: number) => c === s
const wide = (s: 1 | -1) => (c: number) => c === s || c === 0
const middle = (c: number) => c === 0
const all = () => true

// "sign" = arah sumbu yang dilihat saat gerakan berputar searah jarum jam.
const MOVES: Record<string, MoveDef> = {
  U: { axis: 1, sign: 1, inLayer: outer(1) },
  D: { axis: 1, sign: -1, inLayer: outer(-1) },
  R: { axis: 0, sign: 1, inLayer: outer(1) },
  L: { axis: 0, sign: -1, inLayer: outer(-1) },
  F: { axis: 2, sign: 1, inLayer: outer(1) },
  B: { axis: 2, sign: -1, inLayer: outer(-1) },
  u: { axis: 1, sign: 1, inLayer: wide(1) },
  d: { axis: 1, sign: -1, inLayer: wide(-1) },
  r: { axis: 0, sign: 1, inLayer: wide(1) },
  l: { axis: 0, sign: -1, inLayer: wide(-1) },
  f: { axis: 2, sign: 1, inLayer: wide(1) },
  b: { axis: 2, sign: -1, inLayer: wide(-1) },
  M: { axis: 0, sign: -1, inLayer: middle }, // searah L
  E: { axis: 1, sign: -1, inLayer: middle }, // searah D
  S: { axis: 2, sign: 1, inLayer: middle }, // searah F
  x: { axis: 0, sign: 1, inLayer: all }, // searah R
  y: { axis: 1, sign: 1, inLayer: all }, // searah U
  z: { axis: 2, sign: 1, inLayer: all }, // searah F
}

export type Move = { name: string; amount: number } // amount: 1, 2, -1 (prima), dst.

const TOKEN = /^([URFDLBMESxyz]w?|[urfdlb])(\d*)('?)$/

export function parseAlg(alg: string): Move[] {
  return alg
    .replace(/[()[\]]/g, ' ')
    .split(/\s+/)
    .filter(Boolean)
    .map((token) => {
      const m = TOKEN.exec(token.replace('’', "'"))
      if (!m) throw new Error(`Gerakan tidak dikenal: "${token}"`)
      const name = m[1].endsWith('w') ? m[1][0].toLowerCase() : m[1]
      const amount = (m[2] ? Number(m[2]) : 1) * (m[3] ? -1 : 1)
      return { name, amount }
    })
}

export function invertAlg(alg: string): string {
  return parseAlg(alg)
    .reverse()
    .map(({ name, amount }) => formatMove(name, -amount))
    .join(' ')
}

function formatMove(name: string, amount: number): string {
  const n = Math.abs(amount)
  return name + (n === 1 ? '' : n) + (amount < 0 ? "'" : '')
}

// Putar vektor sebesar q × 90° berlawanan jarum jam terhadap sumbu positif (kaidah tangan kanan).
function rotate(v: Vec, axis: Axis, q: number): Vec {
  let [x, y, z] = v
  for (let i = 0; i < ((q % 4) + 4) % 4; i++) {
    if (axis === 0) [y, z] = [-z, y]
    else if (axis === 1) [x, z] = [z, -x]
    else [x, y] = [-y, x]
  }
  return [x + 0, y + 0, z + 0] // "+ 0" mengubah -0 menjadi 0
}

export function applyMove(state: CubeState, { name, amount }: Move): CubeState {
  const def = MOVES[name]
  // Searah jarum jam dilihat dari arah "sign" = putaran -90° terhadap sumbu itu.
  const q = -def.sign * amount
  return state.map((s) =>
    def.inLayer(s.pos[def.axis])
      ? { ...s, pos: rotate(s.pos, def.axis, q), normal: rotate(s.normal, def.axis, q) }
      : s,
  )
}

export function applyAlg(state: CubeState, alg: string): CubeState {
  return parseAlg(alg).reduce(applyMove, state)
}

// --- Membaca keadaan ------------------------------------------------------

const key = (pos: Vec, normal: Vec) => `${pos.join()}|${normal.join()}`

export function stickerMap(state: CubeState): Map<string, Sticker> {
  return new Map(state.map((s) => [key(s.pos, s.normal), s]))
}

export function stickerAt(map: Map<string, Sticker>, pos: Vec, normal: Vec): Sticker {
  return map.get(key(pos, normal))!
}

// Selesai = setiap sisi hanya berisi satu warna (orientasi cube diabaikan).
export function isSolved(state: CubeState): boolean {
  const colors = new Map<string, Face>()
  for (const s of state) {
    const k = s.normal.join()
    if ((colors.get(k) ?? s.color) !== s.color) return false
    colors.set(k, s.color)
  }
  return true
}

// Keadaan "kasus" yang diselesaikan oleh sebuah rumus: cube selesai lalu dijalankan kebalikan rumusnya.
export function caseState(alg: string): CubeState {
  return applyAlg(solvedCube(), invertAlg(alg))
}

// Ke mana rumus memindahkan setiap stiker lapisan atas: daftar [asal, tujuan] (posisi x,z).
export function lastLayerMoves(alg: string): [Vec, Vec][] {
  const before = solvedCube()
  const after = applyAlg(before, alg)
  return before
    .filter((s) => s.normal[1] === 1 && s.pos[1] === 1)
    .map((s) => [s.pos, after[s.id].pos] as [Vec, Vec])
    .filter(([a, b]) => a.join() !== b.join())
}
