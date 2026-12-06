import { useSearchParams } from 'react-router-dom'

// Kasus yang terbuka disimpan di alamat (?case=t), jadi bisa dibagikan sebagai link
// dan tombol Back di browser menutup jendelanya.
export function useOpenCase<T extends { id: string }>(cases: T[]) {
  const [params, setParams] = useSearchParams()
  const open = cases.find((c) => c.id === params.get('case')) ?? null
  const setOpen = (item: T | null) => setParams(item ? { case: item.id } : {}, { replace: !item })
  return [open, setOpen] as const
}
