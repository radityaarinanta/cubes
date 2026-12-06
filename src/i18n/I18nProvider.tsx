import { useEffect, useState, type ReactNode } from 'react'
import { dictionaries, I18nContext, type Lang } from './context.ts'

function initialLang(): Lang {
  const saved = localStorage.getItem('lang')
  return saved === 'en' || saved === 'id' ? saved : 'id'
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(initialLang)

  useEffect(() => {
    localStorage.setItem('lang', lang)
    document.documentElement.lang = lang
  }, [lang])

  return (
    <I18nContext.Provider value={{ lang, setLang, t: dictionaries[lang] }}>
      {children}
    </I18nContext.Provider>
  )
}
