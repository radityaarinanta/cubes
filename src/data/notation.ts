import type { Localized } from './types.ts'

export type NotationMove = { move: string; name: Localized; desc: Localized }
export type NotationGroup = { id: string; title: Localized; intro: Localized; moves: NotationMove[] }

const face = (move: string, id: string, en: string): NotationMove => ({
  move,
  name: { id: `${move} · ${id}`, en: `${move} · ${en}` },
  desc: {
    id: `Putar sisi ${id.toLowerCase()} 90° searah jarum jam (dilihat dari sisi itu).`,
    en: `Turn the ${en.toLowerCase()} face 90° clockwise (as seen from that face).`,
  },
})

// Semua gerakan diuji (bisa dibaca simulator) di notation.test.ts.
export const notationGroups: NotationGroup[] = [
  {
    id: 'faces',
    title: { id: 'Enam sisi', en: 'The six faces' },
    intro: {
      id: 'Setiap huruf besar berarti memutar satu sisi 90° searah jarum jam, seolah-olah kamu sedang menatap sisi itu langsung.',
      en: 'Each capital letter means turning one face 90° clockwise, as if you were looking straight at that face.',
    },
    moves: [
      face('R', 'Kanan', 'Right'),
      face('L', 'Kiri', 'Left'),
      face('U', 'Atas', 'Up'),
      face('D', 'Bawah', 'Down'),
      face('F', 'Depan', 'Front'),
      face('B', 'Belakang', 'Back'),
    ],
  },
  {
    id: 'modifiers',
    title: { id: "Tanda ' dan 2", en: "The ' and 2 marks" },
    intro: {
      id: "Tanda petik (') berarti putar ke arah sebaliknya: berlawanan jarum jam. Angka 2 berarti putar dua kali (180°); arahnya tidak berpengaruh.",
      en: "An apostrophe (') means the opposite direction: counter-clockwise. A 2 means turn twice (180°); the direction doesn't matter.",
    },
    moves: [
      {
        move: "R'",
        name: { id: 'R aksen', en: 'R prime' },
        desc: { id: 'Sisi kanan berlawanan jarum jam (kebalikan R).', en: 'Right face counter-clockwise (the reverse of R).' },
      },
      {
        move: "U'",
        name: { id: 'U aksen', en: 'U prime' },
        desc: { id: 'Sisi atas berlawanan jarum jam (kebalikan U).', en: 'Top face counter-clockwise (the reverse of U).' },
      },
      {
        move: 'R2',
        name: { id: 'R dua', en: 'R two' },
        desc: { id: 'Sisi kanan diputar dua kali (180°).', en: 'Right face turned twice (180°).' },
      },
      {
        move: 'U2',
        name: { id: 'U dua', en: 'U two' },
        desc: { id: 'Sisi atas diputar dua kali (180°).', en: 'Top face turned twice (180°).' },
      },
    ],
  },
  {
    id: 'wide',
    title: { id: 'Dua lapis sekaligus', en: 'Two layers at once' },
    intro: {
      id: 'Huruf kecil (atau huruf besar dengan w, misalnya Rw) berarti sisi itu diputar bersama lapisan tengah di sebelahnya.',
      en: 'A lowercase letter (or a capital with w, e.g. Rw) means turning that face together with the middle layer next to it.',
    },
    moves: [
      {
        move: 'r',
        name: { id: 'r (Rw)', en: 'r (Rw)' },
        desc: { id: 'Dua lapis kanan, arahnya sama dengan R.', en: 'The right two layers, same direction as R.' },
      },
      {
        move: 'u',
        name: { id: 'u (Uw)', en: 'u (Uw)' },
        desc: { id: 'Dua lapis atas, arahnya sama dengan U.', en: 'The top two layers, same direction as U.' },
      },
      {
        move: 'f',
        name: { id: 'f (Fw)', en: 'f (Fw)' },
        desc: { id: 'Dua lapis depan, arahnya sama dengan F.', en: 'The front two layers, same direction as F.' },
      },
    ],
  },
  {
    id: 'slices',
    title: { id: 'Lapisan tengah', en: 'Middle layers' },
    intro: {
      id: 'Hanya lapisan tengah yang diputar. Tiga huruf ini perlu dihafal arahnya.',
      en: 'Only a middle layer turns. These three letters have directions you need to remember.',
    },
    moves: [
      {
        move: 'M',
        name: { id: 'M (tengah)', en: 'M (middle)' },
        desc: { id: 'Lapisan di antara L dan R, arahnya sama dengan L.', en: 'The layer between L and R, same direction as L.' },
      },
      {
        move: 'E',
        name: { id: 'E (khatulistiwa)', en: 'E (equator)' },
        desc: { id: 'Lapisan di antara U dan D, arahnya sama dengan D.', en: 'The layer between U and D, same direction as D.' },
      },
      {
        move: 'S',
        name: { id: 'S (berdiri)', en: 'S (standing)' },
        desc: { id: 'Lapisan di antara F dan B, arahnya sama dengan F.', en: 'The layer between F and B, same direction as F.' },
      },
    ],
  },
  {
    id: 'rotations',
    title: { id: 'Memutar seluruh cube', en: 'Rotating the whole cube' },
    intro: {
      id: 'Huruf x, y, z berarti seluruh cube diputar di tanganmu. Tidak ada lapisan yang bergeser, hanya cara memegangnya yang berubah.',
      en: "x, y and z mean rotating the whole cube in your hands. No layer moves; only the way you hold it changes.",
    },
    moves: [
      {
        move: 'x',
        name: { id: 'x', en: 'x' },
        desc: { id: 'Seluruh cube ke arah R (depan naik ke atas).', en: 'Whole cube in the direction of R (front goes up).' },
      },
      {
        move: 'y',
        name: { id: 'y', en: 'y' },
        desc: { id: 'Seluruh cube ke arah U (depan pindah ke kiri).', en: 'Whole cube in the direction of U (front goes left).' },
      },
      {
        move: 'z',
        name: { id: 'z', en: 'z' },
        desc: { id: 'Seluruh cube ke arah F (atas pindah ke kanan).', en: 'Whole cube in the direction of F (top goes right).' },
      },
    ],
  },
]
