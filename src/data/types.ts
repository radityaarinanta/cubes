export type AlgCase<Group extends string = string> = {
  id: string
  name: string
  group: Group
  alg: string // rumus utama, dijalankan dengan kuning di atas dan hijau di depan
  alts?: string[] // rumus alternatif
  setup?: string // posisi awal; kalau kosong = kebalikan rumus (rumus langsung menyelesaikan kasus)
  note?: string // keterangan singkat di kartu
  showResult?: boolean // diagram menampilkan hasil setelah rumus (bukan posisi awal)
}

// Teks dua bahasa untuk konten yang ditulis langsung di data.
export type Localized = { id: string; en: string }
