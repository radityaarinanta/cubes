import { applyAlg, caseState, solvedCube, type CubeState } from './cube.ts'

// Pasangan F2L untuk slot depan-kanan: sudut DFR dan sisi FR.
const SOLVED = solvedCube()
const CORNER_IDS = new Set(SOLVED.filter((s) => s.pos.join() === '1,-1,1').map((s) => s.id))
const EDGE_IDS = new Set(SOLVED.filter((s) => s.pos.join() === '1,0,1').map((s) => s.id))
export const isPairSticker = (id: number) => CORNER_IDS.has(id) || EDGE_IDS.has(id)

// Stiker milik potongan lapisan atas (bukan tengah), di mana pun ia berada sekarang.
const LAST_LAYER_IDS = new Set(SOLVED.filter((s) => s.pos[1] === 1 && (s.pos[0] !== 0 || s.pos[2] !== 0)).map((s) => s.id))
export const isLastLayerSticker = (id: number) => LAST_LAYER_IDS.has(id)

export const f2lGroups = ['free', 'whiteUp', 'edgeInSlot', 'cornerInSlot', 'bothInSlot'] as const
export type F2lGroup = (typeof f2lGroups)[number]

/**
 * Jenis kasus dilihat dari letak pasangan:
 * - free: sudut & sisi di atas, stiker putih sudut menghadap samping
 * - whiteUp: sudut & sisi di atas, stiker putih sudut menghadap atas
 * - edgeInSlot: sudut di atas, sisi sudah di slot
 * - cornerInSlot: sudut sudah di slot, sisi di atas
 * - bothInSlot: keduanya di slot tapi salah arah
 */
export function f2lGroup(state: CubeState): F2lGroup {
  const corner = state.filter((s) => CORNER_IDS.has(s.id))
  const edge = state.filter((s) => EDGE_IDS.has(s.id))
  const cornerTop = corner[0].pos[1] === 1
  const edgeTop = edge[0].pos[1] === 1
  if (cornerTop && edgeTop) {
    const white = corner.find((s) => s.color === 'D')!
    return white.normal[1] === 1 ? 'whiteUp' : 'free'
  }
  if (cornerTop) return 'edgeInSlot'
  if (edgeTop) return 'cornerInSlot'
  return 'bothInSlot'
}

// Sidik jari letak pasangan; putaran U sebelum rumus dianggap kasus yang sama.
export function f2lCaseKey(state: CubeState): string {
  return ['', 'U', 'U2', "U'"]
    .map((u) =>
      applyAlg(state, u)
        .filter((s) => isPairSticker(s.id))
        .map((s) => `${s.color}@${s.pos.join()}|${s.normal.join()}`)
        .sort()
        .join(';'),
    )
    .sort()[0]
}

export const f2lKeyOfAlg = (alg: string) => f2lCaseKey(caseState(alg))
