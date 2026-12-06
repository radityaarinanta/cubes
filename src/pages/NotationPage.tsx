import { useState } from 'react'
import AlgCard from '../components/AlgCard.tsx'
import AlgModal from '../components/AlgModal.tsx'
import PageHeader from '../components/PageHeader.tsx'
import Player3D from '../components/Player3D.tsx'
import { notationGroups } from '../data/notation.ts'
import type { AlgCase } from '../data/types.ts'
import { useI18n } from '../i18n/context.ts'
import { parseAlg } from '../lib/cube.ts'
import { accentOf } from '../lib/sections.ts'
import { useOpenCase } from '../lib/useOpenCase.ts'

export default function NotationPage() {
  const { t, lang } = useI18n()
  const accent = accentOf('notation').bg
  const groups = notationGroups.map((g) => ({
    ...g,
    cases: g.moves.map(
      (m): AlgCase => ({
        id: m.move,
        name: m.name[lang],
        group: g.id,
        alg: m.move,
        setup: '', // animasi mulai dari cube selesai
        showResult: true, // gambar = hasil gerakan
        note: m.desc[lang],
      }),
    ),
  }))
  const [open, setOpen] = useOpenCase(groups.flatMap((g) => g.cases))

  return (
    <section className="space-y-10">
      <PageHeader accent={accent} title={t.notation.title} intro={t.notation.intro}>
        <p className="mt-4 max-w-2xl rounded-2xl bg-slate-100 px-4 py-3 text-read text-slate-700 dark:bg-slate-800 dark:text-slate-300">
          🧊 {t.notation.hold}
        </p>
      </PageHeader>

      {groups.map((g) => (
        <section key={g.id}>
          <h2 className="flex items-center gap-3 text-2xl font-extrabold">
            <span className={`h-7 w-1.5 rounded-full ${accent}`} aria-hidden />
            {g.title[lang]}
          </h2>
          <p className="mt-2 mb-4 max-w-3xl text-read text-slate-600 dark:text-slate-400">{g.intro[lang]}</p>
          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
            {g.cases.map((item) => (
              <AlgCard key={item.id} item={item} mode="full" accent={accent} onOpen={() => setOpen(item)} />
            ))}
          </div>
        </section>
      ))}

      <TryIt />

      {open && <AlgModal key={open.id} item={open} mode="full" accent={accent} onClose={() => setOpen(null)} />}
    </section>
  )
}

// Ketik rumus sendiri, lalu lihat hasilnya di 3D (mulai dari cube selesai).
function TryIt() {
  const { t } = useI18n()
  const [text, setText] = useState("R U R' U'")
  const [alg, setAlg] = useState("R U R' U'")
  let error: string | null = null
  try {
    parseAlg(text)
  } catch (e) {
    error = (e as Error).message.replace(/^.*: /, '')
  }

  return (
    <section className="rounded-3xl bg-white p-6 shadow-sm dark:bg-slate-900">
      <h2 className="text-2xl font-extrabold">✍️ {t.notation.tryTitle}</h2>
      <p className="mt-1 text-read text-slate-600 dark:text-slate-400">{t.notation.tryHint}</p>
      <form
        className="mt-4 flex flex-wrap gap-2"
        onSubmit={(e) => {
          e.preventDefault()
          if (!error) setAlg(text.trim())
        }}
      >
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          spellCheck={false}
          aria-label={t.notation.tryTitle}
          className="min-w-0 flex-1 rounded-xl bg-slate-100 px-4 py-2.5 font-mono font-semibold outline-none ring-2 ring-transparent focus:ring-cube-red dark:bg-slate-800"
        />
        <button
          type="submit"
          disabled={!!error}
          className="rounded-xl bg-cube-red px-5 py-2.5 font-bold text-white shadow-sm hover:brightness-110 disabled:opacity-40"
        >
          ▶ {t.notation.tryButton}
        </button>
      </form>
      {error && (
        <p className="mt-2 text-sm font-semibold text-cube-red">
          {t.notation.tryInvalid} {error}
        </p>
      )}
      <Player3D
        key={alg}
        alg={alg}
        setup=""
        mode="full"
        className="mx-auto mt-6 aspect-square w-full max-w-md rounded-2xl bg-slate-100 dark:bg-slate-800"
      />
    </section>
  )
}
