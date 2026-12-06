import { useEffect, useRef, useState } from 'react'
import { stickeringMask, type DiagramMode } from '../lib/highlight.ts'

/**
 * Pemutar animasi 3D dari cubing.js. Library-nya baru dimuat saat komponen ini tampil,
 * jadi halaman daftar rumus tetap ringan.
 * Posisi awal = kasus yang diselesaikan rumus; posisi akhir = cube selesai.
 */
export default function Player3D({
  alg,
  setup,
  mode,
  className,
}: {
  alg: string
  setup?: string
  mode: DiagramMode // potongan yang tidak penting diberi abu-abu, sama seperti diagram
  className?: string
}) {
  const host = useRef<HTMLDivElement>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false
    let player: HTMLElement | null = null
    let observer: MutationObserver | null = null

    import('cubing/twisty').then(({ TwistyPlayer }) => {
      if (cancelled || !host.current) return
      const isDark = () => document.documentElement.classList.contains('dark')
      const p = new TwistyPlayer({
        puzzle: '3x3x3',
        alg,
        // z2: kuning di atas, hijau di depan.
        // Tanpa setup: mulai dari kasusnya dan berakhir di cube selesai (anchor "end").
        // Dengan setup: mulai dari posisi setup, lalu jalankan rumus (anchor "start").
        experimentalSetupAlg: setup === undefined ? 'z2' : `z2 ${setup}`,
        experimentalSetupAnchor: setup === undefined ? 'end' : 'start',
        background: 'none',
        controlPanel: 'bottom-row',
        hintFacelets: 'none',
        viewerLink: 'none', // sembunyikan tombol "Tw" (link ke Twizzle)
        experimentalStickeringMaskOrbits: stickeringMask(mode),
        colorScheme: isDark() ? 'dark' : 'light',
      })
      p.style.width = '100%'
      p.style.height = '100%'
      host.current.appendChild(p)
      player = p
      setLoading(false)

      // Ikut berganti saat tema situs diganti.
      observer = new MutationObserver(() => {
        p.colorScheme = isDark() ? 'dark' : 'light'
      })
      observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
    })

    return () => {
      cancelled = true
      observer?.disconnect()
      player?.remove()
    }
  }, [alg, setup, mode])

  return (
    <div ref={host} className={`relative ${className ?? ''}`}>
      {loading && (
        <div className="absolute inset-0 grid place-items-center">
          <span className="size-10 animate-spin rounded-xl border-4 border-slate-300 border-t-cube-blue" />
        </div>
      )}
    </div>
  )
}
