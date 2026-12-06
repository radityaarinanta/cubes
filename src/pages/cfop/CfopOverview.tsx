import { Link } from 'react-router-dom'
import { useI18n } from '../../i18n/context.ts'
import { cfopStages } from '../../lib/sections.ts'

export default function CfopOverview() {
  const { t } = useI18n()

  return (
    <ol className="grid gap-3 sm:grid-cols-2 sm:gap-4">
      {cfopStages.map(({ key, bg, ring }, i) => (
        <li key={key}>
          <Link
            to={`/cfop/${key}`}
            className={`flex h-full items-center gap-3 rounded-2xl bg-white p-4 shadow-sm sm:block sm:rounded-3xl sm:p-6 ring-2 ring-transparent transition hover:-translate-y-1 hover:shadow-md dark:bg-slate-900 ${ring}`}
          >
            <span className={`grid size-10 shrink-0 place-items-center rounded-xl text-lg font-black text-slate-900 sm:size-12 sm:rounded-2xl sm:text-xl ${bg}`}>
              {i + 1}
            </span>
            <span className="block min-w-0 flex-1">
              <span className="block text-lg font-extrabold sm:mt-4 sm:text-2xl">{t.cfop.stages[key].title}</span>
              <span className="mt-0.5 block text-sm text-slate-600 sm:mt-1 sm:text-base dark:text-slate-400">
                {t.cfop.stages[key].intro}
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
