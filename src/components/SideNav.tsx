import { Link, useLocation } from 'react-router-dom'

export type SideNavItem = {
  to: string
  label: string
  accent: string // class bg-* untuk warna lingkaran & garis progres
}

// Daftar langkah dengan garis progres: vertikal di desktop, mendatar di layar kecil.
export default function SideNav({
  items,
  overview,
}: {
  items: SideNavItem[]
  overview: { to: string; label: string }
}) {
  const { pathname } = useLocation()
  const active = items.findIndex((item) => item.to === pathname)
  const short = items.length <= 4

  return (
    <>
      {/* Layar kecil: baris langkah bernomor dengan garis progres, menempel di bawah header saat di-scroll. */}
      {/* Pembungkus selebar layar dengan warna latar halaman, supaya isi yang lewat di bawahnya tidak terlihat. */}
      <div className="sticky top-[var(--header-h,6.5rem)] z-20 -mx-4 -my-2 bg-page px-4 py-2 lg:hidden dark:bg-slate-950">
        <nav className="flex items-start gap-1 rounded-2xl bg-white p-2 shadow-sm ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-800">
          <Link
            to={overview.to}
            aria-label={overview.label}
            title={overview.label}
            className={`grid size-8 shrink-0 place-items-center rounded-xl font-bold ${
              active === -1 ? 'bg-slate-100 text-slate-900 dark:bg-slate-800 dark:text-white' : 'text-slate-500'
            }`}
          >
            ☰
          </Link>
          <ol className="flex flex-1">
            {items.map((item, i) => {
              const done = active !== -1 && i < active
              const current = i === active
              return (
                <li key={item.to} className="relative flex flex-1 justify-center">
                  {/* Garis dari langkah sebelumnya */}
                  {i > 0 && (
                    <span
                      className={`absolute top-[0.9375rem] right-1/2 h-0.5 w-full ${
                        done || current ? items[i - 1].accent : 'bg-slate-200 dark:bg-slate-700'
                      }`}
                      aria-hidden
                    />
                  )}
                  <Link
                    to={item.to}
                    aria-current={current ? 'step' : undefined}
                    aria-label={`${i + 1}. ${item.label}`}
                    title={item.label}
                    className="relative z-10 flex flex-col items-center gap-1 px-0.5"
                  >
                    <span
                      className={`grid size-8 place-items-center rounded-full text-sm font-black transition ${
                        done || current
                          ? `${item.accent} text-slate-900`
                          : 'bg-white text-slate-500 ring-2 ring-slate-200 dark:bg-slate-900 dark:text-slate-400 dark:ring-slate-700'
                      } ${current ? 'shadow-md ring-4 ring-slate-100 dark:ring-slate-800' : ''}`}
                    >
                      {done ? '✓' : i + 1}
                    </span>
                    {/* Nama tahap hanya muat kalau langkahnya sedikit (CFOP). */}
                    {short && (
                      <span
                        className={`text-xs font-bold ${
                          current ? 'text-slate-900 dark:text-white' : 'text-slate-500 dark:text-slate-400'
                        }`}
                      >
                        {item.label}
                      </span>
                    )}
                  </Link>
                </li>
              )
            })}
          </ol>
        </nav>
      </div>

      {/* Desktop: daftar vertikal */}
      <nav className="sticky top-24 hidden rounded-3xl bg-white p-4 shadow-sm lg:block dark:bg-slate-900">
        <Link
          to={overview.to}
          className={`mb-3 block rounded-xl px-3 py-2 text-sm font-bold ${
            active === -1
              ? 'bg-slate-100 text-slate-900 dark:bg-slate-800 dark:text-white'
              : 'text-slate-500 hover:bg-slate-50 dark:text-slate-400 dark:hover:bg-slate-800/50'
          }`}
        >
          ☰ {overview.label}
        </Link>

        <ol>
          {items.map((item, i) => {
            const done = active !== -1 && i < active
            const current = i === active
            const isLast = i === items.length - 1
            return (
              <li key={item.to} className="relative">
                {/* Garis ke langkah berikutnya */}
                {!isLast && (
                  <span
                    className={`absolute left-[1.45rem] top-10 h-[calc(100%-1.5rem)] w-0.5 rounded ${
                      done ? item.accent : 'bg-slate-200 dark:bg-slate-700'
                    }`}
                    aria-hidden
                  />
                )}
                <Link
                  to={item.to}
                  aria-current={current ? 'step' : undefined}
                  className={`relative flex items-center gap-3 rounded-xl px-2 py-2 transition ${
                    current ? 'bg-slate-100 dark:bg-slate-800' : 'hover:bg-slate-50 dark:hover:bg-slate-800/50'
                  }`}
                >
                  <span
                    className={`grid size-8 shrink-0 place-items-center rounded-full text-sm font-black transition ${
                      done || current
                        ? `${item.accent} text-slate-900`
                        : 'bg-white text-slate-500 ring-2 ring-slate-200 dark:bg-slate-900 dark:text-slate-400 dark:ring-slate-700'
                    } ${current ? 'scale-110 shadow-md ring-4 ring-white dark:ring-slate-800' : ''}`}
                  >
                    {done ? '✓' : i + 1}
                  </span>
                  <span
                    className={`font-bold ${
                      current ? 'text-slate-900 dark:text-white' : 'text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    {item.label}
                  </span>
                </Link>
              </li>
            )
          })}
        </ol>
      </nav>
    </>
  )
}
