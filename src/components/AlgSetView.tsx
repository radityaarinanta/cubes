import type { AlgCase } from '../data/types.ts'
import { useOpenCase } from '../lib/useOpenCase.ts'
import AlgCard from './AlgCard.tsx'
import AlgModal from './AlgModal.tsx'
import type { DiagramMode } from './CaseDiagram.tsx'

// Daftar kasus yang dikelompokkan per grup; klik kartu untuk membuka animasi 3D.
export default function AlgSetView<G extends string>({
  cases,
  groups,
  groupLabels,
  mode,
  accent,
}: {
  cases: AlgCase<G>[]
  groups: readonly G[]
  groupLabels: Record<G, string>
  mode: DiagramMode
  accent: string
}) {
  const [open, setOpen] = useOpenCase(cases)

  return (
    <div className="space-y-10">
      {groups.map((group) => {
        const items = cases.filter((c) => c.group === group)
        return (
          <section key={group}>
            <h3 className="mb-4 flex items-center gap-3 text-xl font-extrabold">
              <span className={`h-6 w-1.5 rounded-full ${accent}`} aria-hidden />
              {groupLabels[group]}
              <span className="rounded-full bg-slate-200 px-2.5 py-0.5 text-sm text-slate-600 dark:bg-slate-800 dark:text-slate-400">
                {items.length}
              </span>
            </h3>
            <div className={`grid gap-3 sm:grid-cols-2 sm:gap-4 xl:grid-cols-3 ${items.some((c) => c.note) ? '' : 'grid-cols-2'}`}>
              {items.map((item) => (
                <AlgCard key={item.id} item={item} mode={mode} accent={accent} onOpen={() => setOpen(item)} />
              ))}
            </div>
          </section>
        )
      })}
      {open && <AlgModal key={open.id} item={open} mode={mode} accent={accent} onClose={() => setOpen(null)} />}
    </div>
  )
}
