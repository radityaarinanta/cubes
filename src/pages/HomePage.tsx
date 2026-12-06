import { Link } from 'react-router-dom'
import { useI18n } from '../i18n/context.ts'
import { sections } from '../lib/sections.ts'

export default function HomePage() {
  const { t } = useI18n()

  return (
    <section>
      <div className="rounded-3xl bg-gradient-to-br from-cube-red via-cube-orange to-cube-yellow p-10 text-slate-900 shadow-lg">
        <h1 className="text-4xl font-black sm:text-5xl">{t.home.title}</h1>
        <p className="mt-3 max-w-xl text-lg font-semibold opacity-80">{t.home.subtitle}</p>
      </div>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {sections.map(({ key, bg, ring }) => (
          <Link
            key={key}
            to={`/${key}`}
            className={`group rounded-3xl bg-white p-6 shadow-sm ring-2 ring-transparent transition hover:-translate-y-1 hover:shadow-md dark:bg-slate-900 ${ring}`}
          >
            <span className={`mb-4 block size-12 rounded-2xl ${bg} transition-transform group-hover:rotate-12`} aria-hidden />
            <span className="block text-xl font-extrabold">{t.nav[key]}</span>
            <span className="mt-1 block text-slate-600 dark:text-slate-400">{t.home.cards[key]}</span>
          </Link>
        ))}
      </div>
    </section>
  )
}
