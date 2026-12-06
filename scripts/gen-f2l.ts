// Membuat src/data/f2l.ts: mencari rumus terpendek untuk setiap kasus F2L (slot depan-kanan)
// dari gabungan trigger yang tidak merusak slot lain.
// Jalankan: node scripts/gen-f2l.ts
import { writeFileSync } from 'node:fs'
import { caseState, parseAlg } from '../src/lib/cube.ts'
import { f2lCaseKey, f2lGroup, f2lGroups } from '../src/lib/f2l.ts'

// Hanya trigger ini yang dipakai: semuanya hanya mengubah slot depan-kanan dan lapisan atas.
const TRIGGERS = ["R U R'", "R U' R'", "R U2 R'", "F' U F", "F' U' F", "F' U2 F"]
const AUFS = ['', 'U', "U'", 'U2']
const BLOCKS = AUFS.flatMap((u) => TRIGGERS.map((t) => `${u} ${t}`))
const MAX_TRIGGERS = 4

// Rapikan: gabungkan gerakan bersebelahan pada sisi yang sama (R' R → hilang, U U → U2).
function simplify(alg: string): string {
  const out: { name: string; amount: number }[] = []
  for (const m of parseAlg(alg)) {
    const last = out[out.length - 1]
    if (last && last.name === m.name) {
      last.amount = (last.amount + m.amount + 4) % 4
      if (last.amount === 0) out.pop()
    } else out.push({ name: m.name, amount: (m.amount + 4) % 4 })
  }
  return out.map(({ name, amount }) => name + (amount === 2 ? '2' : amount === 3 ? "'" : '')).join(' ')
}

// Lebih pendek lebih baik; kalau sama panjang, pilih yang lebih sedikit memakai F.
const score = (alg: string) => {
  const moves = parseAlg(alg)
  return moves.length * 10 + moves.filter((m) => m.name === 'F').length
}

const solvedKey = f2lCaseKey(caseState(''))
const best = new Map<string, string>()
// Rumus yang sudah dinilai → sisa kedalaman terbesar saat ia diperluas.
// (Rumus yang sama bisa muncul lagi lewat jalur lain yang saling meniadakan, mis. R U R' R U' R'.)
const tried = new Map<string, number>()

function search(prefix: string, depth: number) {
  for (const block of BLOCKS) {
    const alg = simplify(`${prefix} ${block}`)
    const seenDepth = tried.get(alg)
    if (seenDepth !== undefined && seenDepth >= depth) continue
    if (seenDepth === undefined) {
      const key = f2lCaseKey(caseState(alg))
      if (key !== solvedKey) {
        const prev = best.get(key)
        if (!prev || score(alg) < score(prev)) best.set(key, alg)
      }
    }
    tried.set(alg, depth)
    if (depth > 1) search(alg, depth - 1)
  }
}

search('', MAX_TRIGGERS)
console.log(`Dicoba: ${tried.size} rumus, kasus ditemukan: ${best.size}`)

const entries = [...best.values()].map((alg) => ({ alg, group: f2lGroup(caseState(alg)) }))
entries.sort((a, b) => f2lGroups.indexOf(a.group) - f2lGroups.indexOf(b.group) || score(a.alg) - score(b.alg))

const lines = entries.map((e, i) => `  [${i + 1}, '${e.group}', "${e.alg}"],`)
const file = `import { type F2lGroup } from '../lib/f2l.ts'
import type { AlgCase } from './types.ts'

export { f2lGroups } from '../lib/f2l.ts'

// Dibuat otomatis oleh scripts/gen-f2l.ts: rumus terpendek per kasus untuk slot depan-kanan,
// tersusun dari trigger R U R' / F' U F dan variasinya. Semua diuji di f2l.test.ts.
// [nomor, grup, rumus]
const raw: [number, F2lGroup, string][] = [
${lines.join('\n')}
]

export const f2l: AlgCase<F2lGroup>[] = raw.map(([n, group, alg]) => ({
  id: String(n),
  name: \`F2L \${n}\`,
  group,
  alg,
}))
`
writeFileSync(new URL('../src/data/f2l.ts', import.meta.url), file)
console.log(Object.fromEntries(f2lGroups.map((g) => [g, entries.filter((e) => e.group === g).length])))
