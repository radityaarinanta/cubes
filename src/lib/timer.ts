// Logika timer: format waktu dan statistik dengan aturan WCA.

export type Penalty = 'none' | '+2' | 'dnf'

export type Solve = {
  id: string
  ms: number // waktu mentah dalam milidetik
  penalty: Penalty
  scramble: string
  date: number // Date.now() saat selesai
}

// Waktu yang dihitung: +2 menambah 2 detik, DNF dianggap tak terhingga.
export function effective(s: Solve): number {
  if (s.penalty === 'dnf') return Infinity
  return s.ms + (s.penalty === '+2' ? 2000 : 0)
}

// 83450 → "1:23.45", 9120 → "9.12", Infinity → "DNF". Dibulatkan ke bawah seperti timer WCA.
export function formatTime(ms: number): string {
  if (!Number.isFinite(ms)) return 'DNF'
  const cs = Math.floor(ms / 10)
  const minutes = Math.floor(cs / 6000)
  const seconds = Math.floor((cs % 6000) / 100)
  const hundredths = cs % 100
  const sec = minutes > 0 ? String(seconds).padStart(2, '0') : String(seconds)
  return `${minutes > 0 ? `${minutes}:` : ''}${sec}.${String(hundredths).padStart(2, '0')}`
}

export const formatSolve = (s: Solve) =>
  s.penalty === 'dnf' ? 'DNF' : formatTime(effective(s)) + (s.penalty === '+2' ? '+' : '')

/**
 * Rata-rata n solve terakhir (ao5, ao12) dengan aturan WCA:
 * buang 5% terbaik dan terburuk (minimal 1 masing-masing), rata-ratakan sisanya.
 * DNF dianggap paling buruk; kalau DNF lebih banyak dari yang dibuang, hasilnya DNF.
 * Mengembalikan null kalau solve belum cukup.
 */
export function averageOf(solves: Solve[], n: number): number | null {
  if (solves.length < n) return null
  const times = solves.slice(-n).map(effective).sort((a, b) => a - b)
  const trim = Math.max(1, Math.ceil(n * 0.05))
  const counted = times.slice(trim, n - trim)
  if (counted.some((t) => !Number.isFinite(t))) return Infinity
  return counted.reduce((a, b) => a + b, 0) / counted.length
}

// Rata-rata biasa semua solve yang tidak DNF.
export function mean(solves: Solve[]): number | null {
  const ok = solves.map(effective).filter(Number.isFinite)
  return ok.length ? ok.reduce((a, b) => a + b, 0) / ok.length : null
}

export function best(solves: Solve[]): number | null {
  const ok = solves.map(effective).filter(Number.isFinite)
  return ok.length ? Math.min(...ok) : null
}
