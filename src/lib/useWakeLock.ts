import { useEffect, useState } from 'react'

/**
 * Minta layar HP tetap menyala selama komponen yang memakai hook ini tampil
 * (Screen Wake Lock API). Mengembalikan true kalau permintaan itu sedang aktif.
 *
 * Browser otomatis melepas kunci ini saat tab disembunyikan (pindah aplikasi,
 * layar dikunci), jadi kunci diminta ulang setiap kali halaman terlihat lagi.
 * Di browser yang tidak mendukung, hook ini tidak melakukan apa-apa.
 */
export function useWakeLock(): boolean {
  const [active, setActive] = useState(false)

  useEffect(() => {
    if (!('wakeLock' in navigator)) return
    let lock: WakeLockSentinel | null = null
    let pending = false
    let stopped = false

    const request = async () => {
      if (stopped || lock || pending || document.visibilityState !== 'visible') return
      pending = true
      try {
        const sentinel = await navigator.wakeLock.request('screen')
        if (stopped) {
          void sentinel.release()
          return
        }
        lock = sentinel
        setActive(true)
        sentinel.addEventListener('release', () => {
          if (lock === sentinel) lock = null
          if (!stopped) setActive(false)
        })
      } catch {
        // Ditolak, misalnya mode hemat baterai. Timer tetap jalan seperti biasa.
      } finally {
        pending = false
      }
    }

    const retry = () => void request()
    void request()
    document.addEventListener('visibilitychange', retry)
    // Beberapa browser baru mengizinkan setelah ada sentuhan di halaman.
    window.addEventListener('pointerdown', retry)

    return () => {
      stopped = true
      document.removeEventListener('visibilitychange', retry)
      window.removeEventListener('pointerdown', retry)
      void lock?.release()
      lock = null
    }
  }, [])

  return active
}
