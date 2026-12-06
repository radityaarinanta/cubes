import { Outlet } from 'react-router-dom'
import PageHeader from '../../components/PageHeader.tsx'
import SideNav from '../../components/SideNav.tsx'
import { useI18n } from '../../i18n/context.ts'
import { accentOf, cfopStages } from '../../lib/sections.ts'

export default function CfopLayout() {
  const { t } = useI18n()

  return (
    <section>
      <PageHeader accent={accentOf('cfop').bg} title={t.cfop.title} intro={t.cfop.intro} />
      <div className="mt-6 grid gap-6 lg:grid-cols-[17rem_1fr] lg:items-start">
        <SideNav
          overview={{ to: '/cfop', label: t.cfop.overview }}
          items={cfopStages.map(({ key, bg }) => ({
            to: `/cfop/${key}`,
            label: t.cfop.stages[key].title,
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
