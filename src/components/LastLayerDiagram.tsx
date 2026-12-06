import { useMemo } from 'react'
import { GRAY, STICKER_COLORS } from '../lib/colors.ts'
import { lastLayerMoves, stickerAt, stickerMap, type Vec } from '../lib/cube.ts'
import { diagramState, isCornerPiece } from '../lib/highlight.ts'

const CELL = 30 // ukuran satu kotak muka atas
const STRIP = 9 // tebal stiker samping
const GAP = 3
const PAD = 4
const TOP = PAD + STRIP + GAP // posisi muka atas
const SIZE = TOP * 2 + CELL * 3

// Pusat kotak muka atas untuk posisi (x, z).
const center = ([x, , z]: Vec) => [TOP + (x + 1) * CELL + CELL / 2, TOP + (z + 1) * CELL + CELL / 2]

/**
 * Tampak atas lapisan terakhir: muka atas 3x3 + stiker samping di sekelilingnya.
 * mode "pll": semua warna + panah; "oll": hanya kuning; "edges": hanya sisi kuning.
 */
export default function LastLayerDiagram({
  alg,
  setup,
  mode,
  className,
}: {
  alg: string
  setup?: string
  mode: 'pll' | 'oll' | 'edges'
  className?: string
}) {
  const { cells, arrows } = useMemo(() => {
    const map = stickerMap(diagramState(alg, setup))
    const color = (pos: Vec, normal: Vec) => {
      const s = stickerAt(map, pos, normal)
      if (mode === 'oll' && s.color !== 'U') return GRAY
      if (mode === 'edges' && (s.color !== 'U' || isCornerPiece(s))) return GRAY
      return STICKER_COLORS[s.color]
    }
    const cells: { x: number; y: number; w: number; h: number; fill: string }[] = []
    for (let i = 0; i < 3; i++) {
      for (let j = 0; j < 3; j++) {
        // Muka atas: i = kolom (x), j = baris (z, belakang ke depan)
        cells.push({ x: TOP + i * CELL, y: TOP + j * CELL, w: CELL, h: CELL, fill: color([i - 1, 1, j - 1], [0, 1, 0]) })
      }
      const along = TOP + i * CELL
      cells.push({ x: along, y: PAD, w: CELL, h: STRIP, fill: color([i - 1, 1, -1], [0, 0, -1]) }) // belakang
      cells.push({ x: along, y: SIZE - PAD - STRIP, w: CELL, h: STRIP, fill: color([i - 1, 1, 1], [0, 0, 1]) }) // depan
      cells.push({ x: PAD, y: along, w: STRIP, h: CELL, fill: color([-1, 1, i - 1], [-1, 0, 0]) }) // kiri
      cells.push({ x: SIZE - PAD - STRIP, y: along, w: STRIP, h: CELL, fill: color([1, 1, i - 1], [1, 0, 0]) }) // kanan
    }

    // Panah PLL: gabungkan pasangan yang saling tukar menjadi satu panah dua arah.
    const arrows: { from: Vec; to: Vec; both: boolean }[] = []
    if (mode === 'pll') {
      const moves = lastLayerMoves(alg)
      const done = new Set<string>()
      for (const [from, to] of moves) {
        if (done.has(`${from}>${to}`)) continue
        const both = moves.some(([a, b]) => a.join() === to.join() && b.join() === from.join())
        arrows.push({ from, to, both })
        done.add(`${from}>${to}`)
        if (both) done.add(`${to}>${from}`)
      }
    }
    return { cells, arrows }
  }, [alg, setup, mode])

  return (
    <svg viewBox={`0 0 ${SIZE} ${SIZE}`} className={className} role="img">
      <defs>
        <marker id="arrowhead" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill="#0f172a" />
        </marker>
      </defs>
      <rect x={TOP - GAP} y={TOP - GAP} width={CELL * 3 + GAP * 2} height={CELL * 3 + GAP * 2} rx={6} fill="#0f172a" />
      {cells.map((c, i) => (
        <rect
          key={i}
          x={c.x + 1.5}
          y={c.y + 1.5}
          width={c.w - 3}
          height={c.h - 3}
          rx={3}
          fill={c.fill}
          className="stroke-slate-900/10 dark:stroke-white/10"
        />
      ))}
      {arrows.map(({ from, to, both }, i) => {
        const [x1, y1] = center(from)
        const [x2, y2] = center(to)
        // Pendekkan sedikit agar ujung panah tidak menutupi pusat kotak.
        const len = Math.hypot(x2 - x1, y2 - y1)
        const k = 7 / len
        return (
          <line
            key={i}
            x1={x1 + (x2 - x1) * k}
            y1={y1 + (y2 - y1) * k}
            x2={x2 - (x2 - x1) * k}
            y2={y2 - (y2 - y1) * k}
            stroke="#0f172a"
            strokeWidth={2.5}
            strokeLinecap="round"
            markerEnd="url(#arrowhead)"
            markerStart={both ? 'url(#arrowhead)' : undefined}
          />
        )
      })}
    </svg>
  )
}
