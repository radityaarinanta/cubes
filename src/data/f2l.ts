import { type F2lGroup } from '../lib/f2l.ts'
import type { AlgCase } from './types.ts'

export { f2lGroups } from '../lib/f2l.ts'

// Dibuat otomatis oleh scripts/gen-f2l.ts: rumus terpendek per kasus untuk slot depan-kanan,
// tersusun dari trigger R U R' / F' U F dan variasinya. Semua diuji di f2l.test.ts.
// [nomor, grup, rumus]
const raw: [number, F2lGroup, string][] = [
  [1, 'free', "R U R'"],
  [2, 'free', "R U2 R'"],
  [3, 'free', "F' U F"],
  [4, 'free', "F' U' F"],
  [5, 'free', "R U' R' U R U R'"],
  [6, 'free', "R U' R' U' R U R'"],
  [7, 'free', "R U R' U2 R U' R'"],
  [8, 'free', "R U2 R' U' R U2 R'"],
  [9, 'free', "R U' R' U F' U' F"],
  [10, 'free', "R U' R' U2 F' U' F"],
  [11, 'free', "F' U F U2 R U R'"],
  [12, 'free', "R U2 R' U F' U' F"],
  [13, 'free', "F' U2 F U' R U R'"],
  [14, 'free', "F' U' F U F' U2 F"],
  [15, 'free', "F' U F U' F' U' F"],
  [16, 'free', "F' U2 F U F' U2 F"],
  [17, 'whiteUp', "F' U' F R U R'"],
  [18, 'whiteUp', "R U R' F' U' F"],
  [19, 'whiteUp', "R U2 R' U R U' R'"],
  [20, 'whiteUp', "R U2 R' U' R U R'"],
  [21, 'whiteUp', "F' U2 F U F' U' F"],
  [22, 'whiteUp', "F' U2 F U' F' U F"],
  [23, 'whiteUp', "R U R' F' U F R U R'"],
  [24, 'whiteUp', "R U R' F' U2 F R U R'"],
  [25, 'edgeInSlot', "R U' R' F' U2 F"],
  [26, 'edgeInSlot', "R U' R' U' R U2 R'"],
  [27, 'edgeInSlot', "R U2 R' U R U R'"],
  [28, 'edgeInSlot', "R U' R' U' F' U' F"],
  [29, 'edgeInSlot', "F' U F U R U R'"],
  [30, 'edgeInSlot', "R U2 R' F' U2 F U' R U R'"],
  [31, 'cornerInSlot', "R U' R' F' U' F"],
  [32, 'cornerInSlot', "F' U2 F R U2 R'"],
  [33, 'cornerInSlot', "R U2 R' F' U2 F"],
  [34, 'cornerInSlot', "F' U F R U R'"],
  [35, 'cornerInSlot', "R U' R' U' F' U F"],
  [36, 'cornerInSlot', "F' U F U R U' R'"],
  [37, 'bothInSlot', "R U' R' U2 R U R' F' U' F"],
  [38, 'bothInSlot', "F' U F R U' R' U2 R U R'"],
  [39, 'bothInSlot', "R U2 R' U R U' R' U R U R'"],
  [40, 'bothInSlot', "R U2 R' U2 R U2 R' U' R U R'"],
  [41, 'bothInSlot', "R U2 R' U R U2 R' U F' U' F"],
]

export const f2l: AlgCase<F2lGroup>[] = raw.map(([n, group, alg]) => ({
  id: String(n),
  name: `F2L ${n}`,
  group,
  alg,
}))
