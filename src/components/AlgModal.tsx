import { useEffect, useRef } from 'react'
import type { AlgCase } from '../data/types.ts'
import { useI18n } from '../i18n/context.ts'
import CaseDiagram, { type DiagramMode } from './CaseDiagram.tsx'
import Player3D from './Player3D.tsx'

// Jendela detail satu kasus: animasi 3D + diagram + rumus.
export default function AlgModal({
  item,
  mode,
  accent,
  onClose,
}: {
  item: AlgCase
  mode: DiagramMode
  accent: string
  onClose: () => void
}) {
  const { t } = useI18n()
  const dialog = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    dialog.current?.showModal()
  }, [])

  return (
    <dialog
      ref={dialog}
      onClose={onClose}
      // Klik di luar kotak (pada latar gelap) menutup jendela.
      onClick={(e) => e.target === dialog.current && dialog.current.close()}
      className="m-auto w-[min(56rem,calc(100%-1.5rem))] rounded-3xl bg-white p-0 text-slate-800 shadow-2xl backdrop:bg-slate-950/60 backdrop:backdrop-blur-sm dark:bg-slate-900 dark:text-slate-100"
    >
      <div className={`h-2 ${accent}`} aria-hidden />
      <div className="p-4 sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <h2 className="text-2xl font-black sm:text-3xl">{item.name}</h2>
          <button
            type="button"
            onClick={() => dialog.current?.close()}
            className="rounded-full bg-slate-100 px-3 py-1.5 text-sm font-bold hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700"
            aria-label={t.common.close}
          >
            ✕ {t.common.close}
          </button>
        </div>

        <div className="mt-4 grid gap-4 sm:gap-6 md:grid-cols-[1fr_14rem]">
          <Player3D alg={item.alg} setup={item.setup} mode={mode} className="aspect-square w-full rounded-2xl bg-slate-100 dark:bg-slate-800" />

          <div className="space-y-4">
            {item.note && <p className="text-read text-slate-600 dark:text-slate-300">{item.note}</p>}
            <div className="rounded-2xl bg-slate-100 p-3 dark:bg-slate-800">
              <p className="mb-1 text-xs font-bold uppercase tracking-wide text-slate-500">{item.showResult ? t.common.result : t.common.case}</p>
              <CaseDiagram alg={item.alg} setup={item.setup} result={item.showResult} mode={mode} className="mx-auto w-40" />
            </div>
            <div>
              <p className="mb-1 text-xs font-bold uppercase tracking-wide text-slate-500">{t.common.algorithm}</p>
              <p className="rounded-xl bg-slate-100 px-3 py-2 font-mono text-sm font-semibold leading-relaxed dark:bg-slate-800">
                {item.alg}
              </p>
            </div>
            {item.alts && item.alts.length > 0 && (
              <div>
                <p className="mb-1 text-xs font-bold uppercase tracking-wide text-slate-500">{t.common.alternatives}</p>
                <ul className="space-y-1">
                  {item.alts.map((alt) => (
                    <li key={alt} className="rounded-xl bg-slate-100 px-3 py-2 font-mono text-sm dark:bg-slate-800">
                      {alt}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <p className="text-read text-sm text-slate-500">{t.common.playerHint}</p>
          </div>
        </div>
      </div>
    </dialog>
  )
}
