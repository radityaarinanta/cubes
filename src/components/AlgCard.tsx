import type { AlgCase } from '../data/types.ts'
import { useI18n } from '../i18n/context.ts'
import CaseDiagram, { type DiagramMode } from './CaseDiagram.tsx'

export default function AlgCard({
  item,
  mode,
  accent,
  onOpen,
}: {
  item: AlgCase
  mode: DiagramMode
  accent: string
  onOpen: () => void
}) {
  const { t } = useI18n()
  return (
    <button
      type="button"
      onClick={onOpen}
      title={t.common.open3d}
      className="group flex h-full min-w-0 flex-col rounded-2xl bg-white p-3 text-left sm:rounded-3xl sm:p-4 shadow-sm ring-1 ring-slate-200 transition hover:-translate-y-0.5 hover:shadow-md hover:ring-slate-400 dark:bg-slate-900 dark:ring-slate-800 dark:hover:ring-slate-600"
    >
      <span className="flex w-full items-center justify-between">
        <span className="font-extrabold sm:text-lg">{item.name}</span>
        <span className="hidden items-center gap-1.5 text-xs font-bold text-slate-400 opacity-0 sm:flex transition group-hover:opacity-100">
          ▶ 3D
          <span className={`size-3 rounded-full ${accent}`} aria-hidden />
        </span>
      </span>
      <CaseDiagram alg={item.alg} setup={item.setup} result={item.showResult} mode={mode} className="mx-auto my-2 w-28 sm:my-3 sm:w-36" />
      {item.note && <span className="mb-3 block text-read text-xs text-slate-600 sm:text-sm dark:text-slate-400">{item.note}</span>}
      <span className="mt-auto flex min-h-12 w-full items-center justify-center rounded-xl bg-slate-100 px-2 py-2 text-center font-mono text-xs sm:min-h-14 sm:px-3 sm:text-sm font-semibold leading-relaxed dark:bg-slate-800">
        {item.alg}
      </span>
    </button>
  )
}
