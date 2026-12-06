import { useMemo } from 'react'
import { GRAY, STICKER_COLORS } from '../lib/colors.ts'
import { type Vec } from '../lib/cube.ts'
import { diagramState, isoColored, type DiagramMode } from '../lib/highlight.ts'

const SCALE = 22
const COS30 = Math.cos(Math.PI / 6)
const INSET = 0.07

// Proyeksi isometrik: sisi atas, depan (kiri bawah) dan kanan (kanan bawah) terlihat.
const project = ([x, y, z]: Vec) => [(x - z) * COS30 * SCALE, (-y + (x + z) / 2) * SCALE]

// Tiga sisi yang digambar: arah hadap + dua sumbu yang membentang di permukaannya.
const FACES: { normal: Vec; u: Vec; v: Vec; shade: number }[] = [
  { normal: [0, 1, 0], u: [1, 0, 0], v: [0, 0, 1], shade: 0 },
  { normal: [0, 0, 1], u: [1, 0, 0], v: [0, 1, 0], shade: 0.12 },
  { normal: [1, 0, 0], u: [0, 0, 1], v: [0, 1, 0], shade: 0.22 },
]

const add = (a: Vec, b: Vec, k = 1): Vec => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k]
const toPoints = (pts: Vec[]) => pts.map((p) => project(p).join(',')).join(' ')

/**
 * Cube tampak miring 3D (atas, depan, kanan).
 * Potongan yang belum penting di tahap ini (lihat isoColored) diberi warna abu-abu.
 */
export default function IsoDiagram({
  alg,
  setup,
  mode,
  className,
}: {
  alg: string
  setup?: string
  mode: DiagramMode
  className?: string
}) {
  const polys = useMemo(() => {
    const state = diagramState(alg, setup)
    const out: { points: string; fill: string; shade: number }[] = []
    for (const face of FACES) {
      for (const s of state) {
        if (s.normal.join() !== face.normal.join()) continue
        const center = add(s.pos, face.normal, 0.5)
        const h = 0.5 - INSET
        const corners: Vec[] = [
          add(add(center, face.u, -h), face.v, -h),
          add(add(center, face.u, h), face.v, -h),
          add(add(center, face.u, h), face.v, h),
          add(add(center, face.u, -h), face.v, h),
        ]
        const fill = isoColored(mode, s) ? STICKER_COLORS[s.color] : GRAY
        out.push({ points: toPoints(corners), fill, shade: face.shade })
      }
    }
    return out
  }, [alg, setup, mode])

  // Siluet cube (latar gelap di belakang stiker).
  const outline = toPoints([
    [-1.5, 1.5, -1.5],
    [1.5, 1.5, -1.5],
    [1.5, -1.5, -1.5],
    [1.5, -1.5, 1.5],
    [-1.5, -1.5, 1.5],
    [-1.5, 1.5, 1.5],
  ])
  const w = 3 * COS30 * SCALE + 4
  const h = 3 * SCALE + 4

  return (
    <svg viewBox={`${-w} ${-h} ${w * 2} ${h * 2}`} className={className} role="img">
      <polygon points={outline} fill="#0f172a" stroke="#0f172a" strokeWidth={4} strokeLinejoin="round" />
      {polys.map((p, i) => (
        <g key={i}>
          <polygon points={p.points} fill={p.fill} strokeLinejoin="round" />
          {p.shade > 0 && <polygon points={p.points} fill="#000" opacity={p.shade} />}
        </g>
      ))}
    </svg>
  )
}
