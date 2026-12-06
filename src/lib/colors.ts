import type { Face } from './cube.ts'

// Warna stiker diagram, mengikuti skema cube standar (sama dengan pemutar 3D):
// kuning di atas, hijau di depan → oranye di kanan, merah di kiri.
export const STICKER_COLORS: Record<Face, string> = {
  U: '#facc15',
  D: '#f8fafc',
  F: '#22c55e',
  B: '#3b82f6',
  R: '#f97316',
  L: '#ef4444',
}
export const GRAY = '#94a3b8'
