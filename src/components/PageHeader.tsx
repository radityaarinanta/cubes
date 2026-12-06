import type { ReactNode } from 'react'

// Judul halaman dengan pita warna sesuai bagiannya.
export default function PageHeader({
  accent,
  title,
  intro,
  children,
}: {
  accent: string
  title: string
  intro: string
  children?: ReactNode
}) {
  return (
    <div className="relative overflow-hidden rounded-3xl bg-white p-5 sm:p-8 shadow-sm ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-800">
      <span className={`absolute inset-y-0 left-0 w-2 ${accent}`} aria-hidden />
      <span className={`absolute -right-10 -top-10 size-40 rotate-12 rounded-3xl opacity-20 ${accent}`} aria-hidden />
      <h1 className="text-3xl font-extrabold sm:text-4xl">{title}</h1>
      <p className="mt-2 max-w-2xl sm:text-lg text-slate-600 dark:text-slate-400">{intro}</p>
      {children}
    </div>
  )
}
