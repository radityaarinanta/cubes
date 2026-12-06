import { Navigate, useParams } from 'react-router-dom'
import AlgSetView from '../../components/AlgSetView.tsx'
import { crossCases, crossGroups } from '../../data/cross.ts'
import { f2l, f2lGroups } from '../../data/f2l.ts'
import { oll, ollGroups } from '../../data/oll.ts'
import { pll, pllGroups } from '../../data/pll.ts'
import { useI18n } from '../../i18n/context.ts'
import { cfopStages, type CfopStage } from '../../lib/sections.ts'
import type { AlgCase } from '../../data/types.ts'

export default function CfopStagePage() {
  const { t } = useI18n()
  const { stage } = useParams()
  const found = cfopStages.find((s) => s.key === (stage as CfopStage))
  if (!found) return <Navigate to="/cfop" replace />

  const info = t.cfop.stages[found.key]
  const accent = found.bg
  const content = {
    cross: {
      guide: t.cfop.crossGuide,
      list: <CrossContent accent={accent} />,
    },
    f2l: {
      guide: t.cfop.f2lGuide,
      list: <AlgSetView cases={f2l} groups={f2lGroups} groupLabels={t.cfop.f2lGroups} mode="f2l" accent={accent} />,
    },
    oll: {
      guide: t.cfop.ollGuide,
      list: <AlgSetView cases={oll} groups={ollGroups} groupLabels={t.cfop.ollGroups} mode="oll" accent={accent} />,
    },
    pll: {
      guide: t.cfop.pllGuide,
      list: <AlgSetView cases={pll} groups={pllGroups} groupLabels={t.cfop.pllGroups} mode="pll" accent={accent} />,
    },
  }[found.key]

  return (
    <div className="space-y-8">
      <article className="rounded-3xl bg-white p-5 sm:p-8 shadow-sm dark:bg-slate-900">
        <div className="flex items-center gap-3">
          <span className={`size-4 rounded ${accent}`} aria-hidden />
          <h2 className="text-2xl font-extrabold sm:text-3xl">{info.title}</h2>
        </div>
        <p className="mt-2 text-slate-600 sm:text-lg dark:text-slate-400">{info.intro}</p>
        {content.guide && <p className="mt-4 text-read text-slate-600 dark:text-slate-400">{content.guide}</p>}
      </article>
      {content.list}
    </div>
  )
}

// Cross: tips, lalu contoh memasang satu sisi silang dari berbagai posisi.
function CrossContent({ accent }: { accent: string }) {
  const { t, lang } = useI18n()
  const cases = crossCases.map(
    (c): AlgCase<(typeof crossGroups)[number]> => ({
      id: c.id,
      name: c.name[lang],
      group: c.group,
      alg: c.alg,
      alts: c.alts,
      note: c.note[lang],
    }),
  )
  return (
    <div className="space-y-8">
      <section className="rounded-3xl bg-white p-5 sm:p-8 shadow-sm dark:bg-slate-900">
        <h3 className="text-xl font-extrabold">💡 {t.cfop.crossTipsTitle}</h3>
        <ol className="mt-4 space-y-3">
          {t.cfop.crossTips.map((tip, i) => (
            <li key={i} className="flex gap-3">
              <span
                className={`grid size-7 shrink-0 place-items-center rounded-full text-sm font-black text-white ${accent}`}
              >
                {i + 1}
              </span>
              <span className="pt-0.5 text-read text-slate-700 dark:text-slate-300">{tip}</span>
            </li>
          ))}
        </ol>
      </section>
      <div>
        <h3 className="text-2xl font-extrabold">{t.cfop.crossCasesTitle}</h3>
        <p className="mt-2 mb-6 max-w-3xl text-read text-slate-600 dark:text-slate-400">{t.cfop.crossCasesIntro}</p>
        <AlgSetView cases={cases} groups={crossGroups} groupLabels={t.cfop.crossGroups} mode="cross" accent={accent} />
      </div>
    </div>
  )
}
