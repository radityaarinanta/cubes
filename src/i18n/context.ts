import { createContext, useContext } from 'react'
import { en } from './en.ts'
import { id } from './id.ts'

export const dictionaries = { id, en }
export type Lang = keyof typeof dictionaries
export type Dict = typeof id

export const I18nContext = createContext<{
  lang: Lang
  setLang: (lang: Lang) => void
  t: Dict
} | null>(null)

export function useI18n() {
  const ctx = useContext(I18nContext)
  if (!ctx) throw new Error('useI18n harus dipakai di dalam <I18nProvider>')
  return ctx
}
