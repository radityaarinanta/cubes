import type { Localized } from './types.ts'

// Contoh memasang SATU sisi silang (putih-hijau, ke depan-bawah) saat tiga sisi lainnya sudah jadi.
// Cube dipegang kuning di atas, hijau di depan; silang putih dibuat di bawah.
// Rumus utama = yang terpendek; alternatif = tanpa gerakan D. Semua diuji di cross.test.ts.

export const crossGroups = ['top', 'middle', 'bottom'] as const
export type CrossGroup = (typeof crossGroups)[number]

export type CrossCase = {
  id: string
  group: CrossGroup
  name: Localized
  note: Localized
  alg: string
  alts?: string[]
}

export const crossCases: CrossCase[] = [
  // --- Di lapisan atas -------------------------------------------------------
  {
    id: 'top-white-up',
    group: 'top',
    name: { id: 'Putih menghadap atas', en: 'White facing up' },
    note: {
      id: 'Paling mudah: putar U sampai warna sampingnya di atas tengah yang sama, lalu putar sisi itu dua kali.',
      en: 'The easiest: turn U until its side colour sits above the matching centre, then turn that face twice.',
    },
    alg: 'F2',
  },
  {
    id: 'top-white-front',
    group: 'top',
    name: { id: 'Putih menghadap depan', en: 'White facing front' },
    note: {
      id: "Geser dulu ke kanan dengan U', lalu R' F R. R dikembalikan, jadi silang tidak rusak.",
      en: "First move it to the right with U', then R' F R. R is undone, so the cross stays intact.",
    },
    alg: "U' R' F R",
  },
  {
    id: 'top-white-right',
    group: 'top',
    name: { id: 'Putih menghadap kanan', en: 'White facing right' },
    note: {
      id: 'Hijau ada di atas. Turunkan ke depan dengan F, sambil R menyingkirkan lalu mengembalikan sisi kanan.',
      en: 'Green is on top. F drops it to the front while R moves the right side out of the way and back.',
    },
    alg: "R' F R",
  },
  {
    id: 'top-white-left',
    group: 'top',
    name: { id: 'Putih menghadap kiri', en: 'White facing left' },
    note: { id: 'Cerminan kasus sebelumnya, dari kiri.', en: 'Mirror of the previous case, from the left.' },
    alg: "L F' L'",
  },

  // --- Di lapisan tengah -----------------------------------------------------
  {
    id: 'middle-right-out',
    group: 'middle',
    name: { id: 'Kanan-depan, putih di kanan', en: 'Front-right, white on the right' },
    note: { id: 'Cukup satu putaran F.', en: 'A single F turn.' },
    alg: 'F',
  },
  {
    id: 'middle-left-out',
    group: 'middle',
    name: { id: 'Kiri-depan, putih di kiri', en: 'Front-left, white on the left' },
    note: { id: "Cukup satu putaran F'.", en: "A single F' turn." },
    alg: "F'",
  },
  {
    id: 'middle-right-front',
    group: 'middle',
    name: { id: 'Kanan-depan, putih di depan', en: 'Front-right, white in front' },
    note: {
      id: "D memutar silang sebentar supaya R' bisa memasukkan sisi ini, lalu D' mengembalikannya.",
      en: "D turns the cross aside so R' can drop this edge in, then D' turns it back.",
    },
    alg: "D R' D'",
    alts: ["R U R' F2"],
  },
  {
    id: 'middle-left-front',
    group: 'middle',
    name: { id: 'Kiri-depan, putih di depan', en: 'Front-left, white in front' },
    note: { id: 'Cerminan kasus sebelumnya, dari kiri.', en: 'Mirror of the previous case, from the left.' },
    alg: "D' L D",
    alts: ["L' U' L F2"],
  },

  // --- Di lapisan bawah ------------------------------------------------------
  {
    id: 'bottom-flipped',
    group: 'bottom',
    name: { id: 'Sudah di tempatnya, tapi terbalik', en: 'In place, but flipped' },
    note: {
      id: "F' membawanya ke lapisan tengah, lalu masukkan lagi dengan arah yang benar.",
      en: "F' takes it out to the middle layer, then insert it again the right way round.",
    },
    alg: "F' D R' D'",
    alts: ["F2 U' R' F R"],
  },
]
