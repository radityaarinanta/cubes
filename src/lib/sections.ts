// Warna identitas tiap bagian diambil dari warna stiker cube.
export type Accent = {
  bg: string
  ring: string
}

const red: Accent = { bg: 'bg-cube-red', ring: 'hover:ring-cube-red' }
const orange: Accent = { bg: 'bg-cube-orange', ring: 'hover:ring-cube-orange' }
const yellow: Accent = { bg: 'bg-cube-yellow', ring: 'hover:ring-cube-yellow' }
const green: Accent = { bg: 'bg-cube-green', ring: 'hover:ring-cube-green' }
const blue: Accent = { bg: 'bg-cube-blue', ring: 'hover:ring-cube-blue' }

// Menu utama
export const sections = [
  { key: 'notation', ...red },
  { key: 'beginner', ...green },
  { key: 'cfop', ...blue },
  { key: 'timer', ...orange },
] as const
export type SectionKey = (typeof sections)[number]['key']

// Langkah metode pemula, berurutan
export const beginnerSteps = [
  'white-cross',
  'white-corners',
  'second-layer',
  'yellow-cross',
  'yellow-face',
  'yellow-corners',
  'yellow-edges',
] as const
export type BeginnerStep = (typeof beginnerSteps)[number]

// Tahap CFOP, berurutan
export const cfopStages = [
  { key: 'cross', ...orange },
  { key: 'f2l', ...green },
  { key: 'oll', ...yellow },
  { key: 'pll', ...red },
] as const
export type CfopStage = (typeof cfopStages)[number]['key']

export const accentOf = (key: SectionKey | CfopStage): Accent =>
  [...sections, ...cfopStages].find((s) => s.key === key)!
