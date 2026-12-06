import { useCallback, useEffect, useRef, useState } from 'react'
import IsoDiagram from '../components/IsoDiagram.tsx'
import PageHeader from '../components/PageHeader.tsx'
import { useI18n } from '../i18n/context.ts'
import { newScramble } from '../lib/scramble.ts'
import { accentOf } from '../lib/sections.ts'
import { useWakeLock } from '../lib/useWakeLock.ts'
import { averageOf, best, formatSolve, formatTime, mean, type Penalty, type Solve } from '../lib/timer.ts'

const STORAGE_KEY = 'cubes.solves'
const HOLD_MS = 300 // lama menahan sebelum timer siap

type Phase = 'idle' | 'holding' | 'ready' | 'running' | 'stopped'

function loadSolves(): Solve[] {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]')
  } catch {
    return []
  }
}

export default function TimerPage() {
  const { t } = useI18n()
  const [solves, setSolves] = useState<Solve[]>(loadSolves)
  const [scramble, setScramble] = useState<string | null>(null)
  const [phase, setPhase] = useState<Phase>('idle')
  const [elapsed, setElapsed] = useState(0)
  const screenOn = useWakeLock() // HP tidak mati sendiri selama di halaman timer

  const phaseRef = useRef<Phase>('idle')
  const startRef = useRef(0)
  const holdTimer = useRef<number | undefined>(undefined)
  const frame = useRef<number | undefined>(undefined)
  const scrambleRef = useRef<string | null>(null)

  const go = (p: Phase) => {
    phaseRef.current = p
    setPhase(p)
  }

  const request = useRef(0)
  const loadScramble = useCallback(() => {
    const mine = ++request.current
    newScramble().then((s) => {
      if (mine !== request.current) return // sudah ada permintaan yang lebih baru
      setScramble(s)
      scrambleRef.current = s
    })
  }, [])

  const refreshScramble = useCallback(() => {
    setScramble(null)
    scrambleRef.current = null
    loadScramble()
  }, [loadScramble])

  useEffect(loadScramble, [loadScramble])
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(solves))
  }, [solves])

  // --- Alur timer: tahan → siap → lepas = mulai → tekan = berhenti ---------

  const press = useCallback(() => {
    if (phaseRef.current === 'running') {
      cancelAnimationFrame(frame.current!)
      const ms = performance.now() - startRef.current
      setElapsed(ms)
      // Ambil sekarang: refreshScramble di bawah langsung mengosongkan scrambleRef.
      const solve: Solve = {
        id: crypto.randomUUID(),
        ms,
        penalty: 'none',
        scramble: scrambleRef.current ?? '',
        date: Date.now(),
      }
      setSolves((prev) => [...prev, solve])
      go('stopped')
      refreshScramble()
      return
    }
    if (phaseRef.current === 'idle' || phaseRef.current === 'stopped') {
      go('holding')
      setElapsed(0)
      holdTimer.current = window.setTimeout(() => go('ready'), HOLD_MS)
    }
  }, [refreshScramble])

  const release = useCallback(() => {
    clearTimeout(holdTimer.current)
    if (phaseRef.current === 'ready') {
      startRef.current = performance.now()
      go('running')
      const tick = () => {
        setElapsed(performance.now() - startRef.current)
        frame.current = requestAnimationFrame(tick)
      }
      frame.current = requestAnimationFrame(tick)
    } else if (phaseRef.current === 'holding') {
      go('idle') // dilepas terlalu cepat
    }
  }, [])

  useEffect(() => {
    const typing = (e: KeyboardEvent) => (e.target as HTMLElement).closest('input, textarea, select')
    const down = (e: KeyboardEvent) => {
      if (typing(e) || e.repeat) return
      if (phaseRef.current === 'running') {
        e.preventDefault()
        press() // tombol apa saja menghentikan timer
      } else if (e.code === 'Space') {
        e.preventDefault()
        press()
      }
    }
    const up = (e: KeyboardEvent) => {
      if (typing(e) || e.code !== 'Space') return
      e.preventDefault()
      release()
    }
    window.addEventListener('keydown', down)
    window.addEventListener('keyup', up)
    return () => {
      window.removeEventListener('keydown', down)
      window.removeEventListener('keyup', up)
      cancelAnimationFrame(frame.current!)
      clearTimeout(holdTimer.current)
    }
  }, [press, release])

  // --- Riwayat ----------------------------------------------------------------

  const setPenalty = (id: string, penalty: Penalty) =>
    setSolves((prev) => prev.map((s) => (s.id === id ? { ...s, penalty } : s)))
  const remove = (id: string) => setSolves((prev) => prev.filter((s) => s.id !== id))
  const clearAll = () => window.confirm(t.timer.confirmClear) && setSolves([])

  const running = phase === 'running'
  const last = solves[solves.length - 1]
  const showLast = phase === 'stopped' && last
  const timeColor =
    phase === 'ready' ? 'text-cube-green' : phase === 'holding' ? 'text-cube-red' : 'text-slate-900 dark:text-white'
  const stat = (v: number | null) => (v === null ? '–' : formatTime(v))
  const pill =
    'rounded-full px-3 py-1 text-sm font-bold ring-1 ring-slate-300 hover:bg-slate-100 dark:ring-slate-700 dark:hover:bg-slate-800'

  return (
    <section className="space-y-6">
      <div className={`transition-opacity ${running ? 'pointer-events-none opacity-0' : ''}`}>
        <PageHeader accent={accentOf('timer').bg} title={t.timer.title} intro={t.timer.hint} />
      </div>

      {/* Acakan */}
      <div
        className={`flex flex-col items-center gap-4 rounded-3xl bg-white p-5 sm:p-6 shadow-sm transition-opacity sm:flex-row dark:bg-slate-900 ${running ? 'opacity-0' : ''}`}
      >
        <div className="flex-1 text-center sm:text-left">
          <p className="text-xs font-bold uppercase tracking-wide text-slate-500">{t.timer.scramble}</p>
          <p className="mt-1 font-mono text-xl font-bold leading-relaxed">{scramble ?? t.timer.loading}</p>
          <p className="mt-1 text-sm text-slate-500">{t.timer.scrambleHint}</p>
          <button type="button" onClick={refreshScramble} className={`${pill} mt-3`}>
            ↻ {t.timer.newScramble}
          </button>
        </div>
        {scramble && <IsoDiagram alg="" setup={`z2 ${scramble}`} mode="full" className="w-32 shrink-0" />}
      </div>

      {/* Angka timer: bisa juga disentuh/ditahan di HP */}
      <div
        role="timer"
        onPointerDown={(e) => {
          e.preventDefault()
          press()
        }}
        onPointerUp={release}
        className="grid min-h-64 cursor-pointer touch-none select-none place-items-center rounded-3xl bg-white p-6 sm:p-8 shadow-sm dark:bg-slate-900"
      >
        <div className="text-center">
          <p className={`font-mono text-7xl font-black tabular-nums sm:text-8xl ${timeColor}`}>
            {showLast ? formatSolve(last) : formatTime(elapsed)}
          </p>
          <p className={`mt-4 text-slate-500 ${running ? 'invisible' : ''}`}>
            {phase === 'ready' ? t.timer.release : phase === 'holding' ? t.timer.keepHolding : t.timer.touchHint}
          </p>
          {screenOn && (
            <p className={`mt-1 text-xs text-slate-400 ${running ? 'invisible' : ''}`}>🔆 {t.timer.screenOn}</p>
          )}
          {showLast && (
            <div className="mt-4 flex justify-center gap-2" onPointerDown={(e) => e.stopPropagation()}>
              {(['none', '+2', 'dnf'] as const).map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPenalty(last.id, p)}
                  className={`${pill} ${last.penalty === p ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900' : ''}`}
                >
                  {p === 'none' ? 'OK' : p === '+2' ? '+2' : 'DNF'}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className={`grid gap-6 transition-opacity lg:grid-cols-[1fr_1.4fr] ${running ? 'opacity-0' : ''}`}>
        {/* Statistik */}
        <div className="grid grid-cols-2 gap-3 self-start">
          {[
            [t.timer.best, stat(best(solves))],
            [t.timer.mean, stat(mean(solves))],
            ['ao5', stat(averageOf(solves, 5))],
            ['ao12', stat(averageOf(solves, 12))],
          ].map(([label, value]) => (
            <div key={label} className="rounded-2xl bg-white p-4 shadow-sm dark:bg-slate-900">
              <p className="text-xs font-bold uppercase tracking-wide text-slate-500">{label}</p>
              <p className="mt-1 font-mono text-2xl font-black tabular-nums">{value}</p>
            </div>
          ))}
          <p className="col-span-2 text-sm text-slate-500">
            {t.timer.count}: {solves.length}
          </p>
        </div>

        {/* Riwayat */}
        <div className="rounded-3xl bg-white p-4 shadow-sm dark:bg-slate-900">
          <div className="mb-2 flex items-center justify-between px-2">
            <h2 className="text-lg font-extrabold">{t.timer.history}</h2>
            {solves.length > 0 && (
              <button type="button" onClick={clearAll} className="text-sm font-bold text-cube-red hover:underline">
                {t.timer.clearAll}
              </button>
            )}
          </div>
          {solves.length === 0 ? (
            <p className="px-2 py-6 text-center text-slate-500">{t.timer.empty}</p>
          ) : (
            <ol className="max-h-96 divide-y divide-slate-100 overflow-y-auto dark:divide-slate-800">
              {[...solves].reverse().map((s, i) => (
                <li key={s.id} className="flex items-center gap-3 px-2 py-2">
                  <span className="w-8 text-right text-sm text-slate-400">{solves.length - i}.</span>
                  <span className="w-24 font-mono font-bold tabular-nums">{formatSolve(s)}</span>
                  <span className="hidden min-w-0 flex-1 truncate font-mono text-xs text-slate-400 sm:block" title={s.scramble}>
                    {s.scramble}
                  </span>
                  <span className="ml-auto flex gap-1">
                    <button
                      type="button"
                      onClick={() => setPenalty(s.id, s.penalty === '+2' ? 'none' : '+2')}
                      className={`${pill} px-2 py-0.5 text-xs ${s.penalty === '+2' ? 'bg-cube-yellow text-slate-900' : ''}`}
                    >
                      +2
                    </button>
                    <button
                      type="button"
                      onClick={() => setPenalty(s.id, s.penalty === 'dnf' ? 'none' : 'dnf')}
                      className={`${pill} px-2 py-0.5 text-xs ${s.penalty === 'dnf' ? 'bg-cube-red text-white' : ''}`}
                    >
                      DNF
                    </button>
                    <button
                      type="button"
                      onClick={() => remove(s.id)}
                      aria-label={t.timer.delete}
                      title={t.timer.delete}
                      className={`${pill} px-2 py-0.5 text-xs`}
                    >
                      ✕
                    </button>
                  </span>
                </li>
              ))}
            </ol>
          )}
        </div>
      </div>
    </section>
  )
}
