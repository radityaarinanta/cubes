import { Link } from 'react-router-dom'
import { useI18n } from '../../i18n/context.ts'
import { accentOf, beginnerSteps } from '../../lib/sections.ts'

export default function BeginnerOverview() {
  const { t } = useI18n()
  const { bg, ring } = accentOf('beginner')

  return (
    <ol className="grid gap-3 sm:grid-cols-2 sm:gap-4">
      {beginnerSteps.map((step, i) => (
        <li key={step}>
          <Link
            to={`/beginner/${step}`}
            className={`flex h-full items-center gap-3 rounded-2xl bg-white p-4 shadow-sm sm:items-start sm:gap-4 sm:rounded-3xl sm:p-5 ring-2 ring-transparent transition hover:-translate-y-0.5 hover:shadow-md dark:bg-slate-900 ${ring}`}
          >
            <span className={`grid size-10 shrink-0 place-items-center rounded-xl text-lg font-black text-slate-900 sm:size-12 sm:rounded-2xl sm:text-xl ${bg}`}>
              {i + 1}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block font-extrabold sm:text-lg">{t.beginner.steps[step].title}</span>
              <span className="mt-0.5 block text-sm text-slate-600 sm:mt-1 sm:text-base dark:text-slate-400">
                {t.beginner.steps[step].desc}
              </span>
            </span>
            <span className="text-2xl font-bold text-slate-300 sm:hidden dark:text-slate-600" aria-hidden>
              ›
            </span>
          </Link>
        </li>
      ))}
    </ol>
  )
}
