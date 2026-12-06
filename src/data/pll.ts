import type { AlgCase } from './types.ts'

export const pllGroups = ['edges', 'corners', 'adjacent', 'diagonal'] as const
export type PllGroup = (typeof pllGroups)[number]

// 21 kasus PLL. Semua rumus diuji di pll.test.ts.
export const pll: AlgCase<PllGroup>[] = [
  // Hanya sisi
  { id: 'ua', name: 'Ua', group: 'edges', alg: "R U' R U R U R U' R' U' R2" },
  { id: 'ub', name: 'Ub', group: 'edges', alg: "R2 U R U R' U' R' U' R' U R'" },
  { id: 'h', name: 'H', group: 'edges', alg: 'M2 U M2 U2 M2 U M2' },
  { id: 'z', name: 'Z', group: 'edges', alg: "M' U M2 U M2 U M' U2 M2 U'" },

  // Hanya sudut
  { id: 'aa', name: 'Aa', group: 'corners', alg: "x R' U R' D2 R U' R' D2 R2 x'" },
  { id: 'ab', name: 'Ab', group: 'corners', alg: "x R2 D2 R U R' D2 R U' R x'" },
  { id: 'e', name: 'E', group: 'corners', alg: "x' R U' R' D R U R' D' R U R' D R U' R' D' x" },

  // Tukar sudut bersebelahan
  { id: 't', name: 'T', group: 'adjacent', alg: "R U R' U' R' F R2 U' R' U' R U R' F'" },
  { id: 'ja', name: 'Ja', group: 'adjacent', alg: "L' U' L F L' U' L U L F' L2 U L U" },
  { id: 'jb', name: 'Jb', group: 'adjacent', alg: "R U R' F' R U R' U' R' F R2 U' R' U'" },
  { id: 'ra', name: 'Ra', group: 'adjacent', alg: "R U' R' U' R U R D R' U' R D' R' U2 R' U'" },
  { id: 'rb', name: 'Rb', group: 'adjacent', alg: "R2 F R U R U' R' F' R U2 R' U2 R U" },
  { id: 'f', name: 'F', group: 'adjacent', alg: "R' U' F' R U R' U' R' F R2 U' R' U' R U R' U R" },
  { id: 'ga', name: 'Ga', group: 'adjacent', alg: "R2 U R' U R' U' R U' R2 U' D R' U R D' U" },
  { id: 'gb', name: 'Gb', group: 'adjacent', alg: "R' U' R U D' R2 U R' U R U' R U' R2 D U" },
  { id: 'gc', name: 'Gc', group: 'adjacent', alg: "R2 U' R U' R U R' U R2 U D' R U' R' D U" },
  { id: 'gd', name: 'Gd', group: 'adjacent', alg: "R U R' U' D R2 U' R U' R' U R' U R2 D' U" },

  // Tukar sudut diagonal
  { id: 'v', name: 'V', group: 'diagonal', alg: "R U' R U R' D R D' R U' D R2 U R2 D' R2" },
  { id: 'y', name: 'Y', group: 'diagonal', alg: "F R U' R' U' R U R' F' R U R' U' R' F R F'" },
  { id: 'na', name: 'Na', group: 'diagonal', alg: "R U R' U R U R' F' R U R' U' R' F R2 U' R' U2 R U' R'" },
  { id: 'nb', name: 'Nb', group: 'diagonal', alg: "R' U R U' R' F' U' F R U R' F R' F' R U' R" },
]
