import { Link, Outlet } from 'react-router-dom'
import PageHeader from '../../components/PageHeader.tsx'
import SideNav from '../../components/SideNav.tsx'
import { useI18n } from '../../i18n/context.ts'
import { accentOf, beginnerSteps } from '../../lib/sections.ts'

export default function BeginnerLayout() {
  const { t } = useI18n()
  const { bg } = accentOf('beginner')

  return (
    <section>
      <PageHeader accent={bg} title={t.beginner.title} intro={t.beginner.intro}>
        <p className="mt-4 text-slate-600 dark:text-slate-400">
          {t.notation.hint}{' '}
          <Link to="/notation" className="font-bold text-cube-red underline-offset-4 hover:underline">
            {t.notation.hintLink} →
          </Link>
        </p>
      </PageHeader>
      <div className="mt-6 grid gap-6 lg:grid-cols-[17rem_1fr] lg:items-start">
        <SideNav
          overview={{ to: '/beginner', label: t.beginner.overview }}
          items={beginnerSteps.map((step) => ({
            to: `/beginner/${step}`,
            label: t.beginner.steps[step].title,
            accent: bg,
          }))}
        />
        <div className="min-w-0">
          <Outlet />
        </div>
      </div>
    </section>
  )
}
