import { Link, Navigate, useParams } from 'react-router-dom'
import AlgCard from '../../components/AlgCard.tsx'
import AlgModal from '../../components/AlgModal.tsx'
import { beginnerContent } from '../../data/beginner.ts'
import type { AlgCase } from '../../data/types.ts'
import { useI18n } from '../../i18n/context.ts'
import { accentOf, beginnerSteps, type BeginnerStep } from '../../lib/sections.ts'
import { useOpenCase } from '../../lib/useOpenCase.ts'

export default function BeginnerStepPage() {
  const { t, lang } = useI18n()
  const { step } = useParams()
  const index = beginnerSteps.indexOf(step as BeginnerStep)
  const key = beginnerSteps[index]
  const content = key ? beginnerContent[key] : undefined
  const cases: AlgCase[] = (content?.cases ?? []).map((c) => ({
    id: c.id,
    name: c.title[lang],
    group: key ?? '',
    alg: c.alg,
    setup: c.setup,
    note: c.note?.[lang],
  }))
  const [open, setOpen] = useOpenCase(cases)
  if (!content) return <Navigate to="/beginner" replace />

  const info = t.beginner.steps[key]
  const accent = accentOf('beginner').bg
  const prev = beginnerSteps[index - 1]
  const next = beginnerSteps[index + 1]
  const navClass =
    'rounded-full bg-white px-4 py-2 text-sm font-bold shadow-sm ring-1 ring-slate-200 hover:ring-slate-400 dark:bg-slate-900 dark:ring-slate-700'
  const heading = 'mb-3 flex items-center gap-3 text-xl font-extrabold'

  return (
    <div className="space-y-8">
      <article className="rounded-3xl bg-white p-5 sm:p-8 shadow-sm dark:bg-slate-900">
        <p className="text-sm font-bold uppercase tracking-wide text-cube-green">
          {t.beginner.step} {index + 1} / {beginnerSteps.length}
        </p>
        <h2 className="mt-1 text-2xl font-extrabold sm:text-3xl">{info.title}</h2>
        <p className="mt-3 text-read text-slate-600 sm:text-lg dark:text-slate-300">
          <strong className="font-extrabold text-slate-800 dark:text-white">{t.beginner.goal}:</strong> {content.goal[lang]}
        </p>
      </article>

      <section>
        <h3 className={heading}>
          <span className={`h-6 w-1.5 rounded-full ${accent}`} aria-hidden />
          {t.beginner.how}
        </h3>
        <ol className="space-y-3">
          {content.how.map((p, i) => (
            <li key={i} className="flex gap-4 rounded-2xl bg-white p-4 shadow-sm dark:bg-slate-900">
              <span className={`grid size-8 shrink-0 place-items-center rounded-full font-black text-slate-900 ${accent}`}>
                {i + 1}
              </span>
              <p className="pt-1 text-read text-slate-700 dark:text-slate-300">{p[lang]}</p>
            </li>
          ))}
        </ol>
      </section>

      <section>
        <h3 className={heading}>
          <span className={`h-6 w-1.5 rounded-full ${accent}`} aria-hidden />
          {t.beginner.algs}
        </h3>
        <div className="grid gap-3 sm:grid-cols-2 sm:gap-4 xl:grid-cols-3">
          {cases.map((item) => (
            <AlgCard key={item.id} item={item} mode={content.mode} accent={accent} onOpen={() => setOpen(item)} />
          ))}
        </div>
      </section>

      {!next && (
        <div className="rounded-3xl bg-gradient-to-br from-cube-green via-cube-yellow to-cube-orange p-5 sm:p-8 text-slate-900 shadow-lg">
          <p className="text-2xl font-black">🎉 {t.beginner.done}</p>
          <Link to="/cfop" className="mt-4 inline-block rounded-full bg-slate-900 px-5 py-2 font-bold text-white hover:bg-slate-700">
            {t.beginner.toCfop} →
          </Link>
        </div>
      )}

      <div className="flex flex-wrap justify-between gap-2">
        {prev ? (
          <Link to={`/beginner/${prev}`} className={navClass}>
            ← {t.beginner.prev}
          </Link>
        ) : (
          <Link to="/beginner" className={navClass}>
            ← {t.beginner.overview}
          </Link>
        )}
        {next && (
          <Link to={`/beginner/${next}`} className={navClass}>
            {t.beginner.next} →
          </Link>
        )}
      </div>

      {open && <AlgModal key={open.id} item={open} mode={content.mode} accent={accent} onClose={() => setOpen(null)} />}
    </div>
  )
}
