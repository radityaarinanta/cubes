import { useEffect, useRef } from 'react'
import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { useI18n } from '../i18n/context.ts'
import { sections } from '../lib/sections.ts'
import { useTheme } from '../lib/theme.ts'
import Logo from './Logo.tsx'

// Garis warna-warni di bawah header: semua warna cube.
const stripe = ['bg-cube-red', 'bg-cube-orange', 'bg-cube-yellow', 'bg-cube-green', 'bg-cube-blue']

export default function Layout() {
  const { t, lang, setLang } = useI18n()
  const { dark, toggle } = useTheme()
  const { pathname } = useLocation()
  const header = useRef<HTMLElement>(null)

  // Pindah halaman → mulai dari atas (membuka jendela 3D lewat ?case= tidak ikut).
  // (Pakai kurung kurawal: di browser baru scrollTo mengembalikan Promise, dan React
  // akan mengira nilai itu fungsi pembersih lalu crash.)
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  // Tinggi header disimpan di --header-h, supaya elemen lain bisa menempel tepat di bawahnya.
  useEffect(() => {
    const el = header.current!
    const update = () => document.documentElement.style.setProperty('--header-h', `${el.offsetHeight}px`)
    const observer = new ResizeObserver(update)
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const buttonClass =
    'rounded-full bg-white px-3 py-1.5 text-sm font-bold shadow-sm ring-1 ring-slate-200 hover:ring-slate-400 dark:bg-slate-800 dark:ring-slate-700 dark:hover:ring-slate-500'

  const links = sections.map(({ key, bg }) => (
    <NavLink
      key={key}
      to={`/${key}`}
      className={({ isActive }) =>
        `rounded-full px-3.5 py-1.5 text-center text-sm font-bold transition-colors ${
          isActive
            ? `${bg} text-slate-900 shadow-sm`
            : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
        }`
      }
    >
      {t.nav[key]}
    </NavLink>
  ))

  return (
    <div className="min-h-screen overflow-x-clip">
      <header ref={header} className="sticky top-0 z-30 border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
        <nav className="mx-auto flex max-w-6xl items-center gap-2 px-4 py-3">
          <NavLink to="/" className="mr-4 flex items-center gap-2 text-xl font-extrabold">
            <Logo />
            Cubes
          </NavLink>
          {/* Layar lebar: menu sebaris dengan logo. */}
          <div className="hidden gap-1 sm:flex">{links}</div>
          <div className="ml-auto flex gap-2">
            <button
              type="button"
              className={buttonClass}
              onClick={() => setLang(lang === 'id' ? 'en' : 'id')}
              aria-label={t.language}
            >
              {lang === 'id' ? 'EN' : 'ID'}
            </button>
            <button
              type="button"
              className={buttonClass}
              onClick={toggle}
              aria-label={dark ? t.theme.light : t.theme.dark}
              title={dark ? t.theme.light : t.theme.dark}
            >
              {dark ? '☀️' : '🌙'}
            </button>
          </div>
        </nav>
        {/* HP: menu di baris kedua, dibagi rata. */}
        <nav className="grid grid-cols-4 gap-1 px-3 pb-2.5 sm:hidden">{links}</nav>
        <div className="flex h-1" aria-hidden>
          {stripe.map((c) => (
            <span key={c} className={`flex-1 ${c}`} />
          ))}
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-6 sm:py-10">
        <Outlet />
      </main>
    </div>
  )
}
