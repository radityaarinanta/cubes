import { invertAlg } from '../lib/cube.ts'
import type { DiagramMode } from '../lib/highlight.ts'
import type { BeginnerStep } from '../lib/sections.ts'
import type { Localized } from './types.ts'

export type BeginnerCase = {
  id: string
  title: Localized
  alg: string
  setup?: string // posisi awal; kalau kosong = kebalikan rumus
  note?: Localized
}

export type BeginnerStepContent = {
  goal: Localized
  how: Localized[]
  mode: DiagramMode
  cases: BeginnerCase[]
}

// Rumus yang dipakai di beberapa tempat.
const SEXY = "R U R' U'"
const YELLOW_CROSS = "F R U R' U' F'"
const SUNE = "R U R' U R U2 R'"
const times = (alg: string, n: number) => Array(n).fill(alg).join(' ')

// Konten 7 langkah metode pemula. Cube dipegang dengan kuning di atas dan hijau di depan;
// lapisan putih dibangun di bawah. Semua kasus diuji di beginner.test.ts.
export const beginnerContent: Record<BeginnerStep, BeginnerStepContent> = {
  'white-cross': {
    goal: {
      id: 'Membuat tanda plus putih di sisi bawah, dan warna samping tiap sisi putih sama dengan warna tengahnya.',
      en: 'Build a white plus on the bottom face, with the side colour of each white edge matching its centre.',
    },
    how: [
      {
        id: 'Pegang cube dengan tengah kuning di atas. Cari keempat sisi (edge) yang punya stiker putih, lalu bawa ke atas di sekeliling tengah kuning sehingga membentuk "bunga". Bagian ini dikerjakan dengan coba-coba, tanpa rumus.',
        en: 'Hold the cube with the yellow centre on top. Find the four edges that have a white sticker and bring them up around the yellow centre to form a "daisy". This part is intuitive, no algorithm needed.',
      },
      {
        id: 'Putar lapisan atas (U) sampai warna samping salah satu kelopak sama dengan warna tengah di bawahnya.',
        en: 'Turn the top layer (U) until the side colour of one petal matches the centre below it.',
      },
      {
        id: 'Putar sisi itu dua kali, misalnya F2 untuk sisi depan. Kelopak tersebut turun ke bawah. Ulangi untuk keempat kelopak.',
        en: 'Turn that face twice, e.g. F2 for the front face. The petal drops to the bottom. Repeat for all four petals.',
      },
    ],
    mode: 'cross',
    cases: [
      {
        id: 'petal',
        title: { id: 'Satu kelopak', en: 'One petal' },
        alg: 'F2',
        note: { id: 'Kelopak sudah di atas tengah hijau: putar F2.', en: 'The petal sits above the green centre: do F2.' },
      },
      {
        id: 'daisy',
        title: { id: 'Bunga lengkap', en: 'Full daisy' },
        alg: 'F2 R2 B2 L2',
        note: {
          id: 'Kalau keempat kelopak sudah sejajar dengan tengahnya, putar setiap sisi dua kali.',
          en: 'If all four petals already line up with their centres, turn every side twice.',
        },
      },
    ],
  },

  'white-corners': {
    goal: {
      id: 'Memasang keempat sudut putih sehingga seluruh lapisan bawah selesai, termasuk warna sampingnya.',
      en: 'Insert the four white corners so the whole bottom layer is solved, side colours included.',
    },
    how: [
      {
        id: 'Cari sudut di lapisan atas yang punya stiker putih. Lihat dua warna lainnya, lalu putar U sampai sudut itu tepat di atas tempatnya: di antara dua tengah dengan warna yang sama.',
        en: 'Find a top-layer corner with a white sticker. Look at its other two colours and turn U until the corner sits right above its spot, between the two matching centres.',
      },
      {
        id: 'Pegang cube sehingga sudut itu ada di kanan-depan atas.',
        en: 'Hold the cube so that corner is at the top front-right.',
      },
      {
        id: "Ulangi R U R' U' sampai sudut masuk dengan benar. Banyaknya 1, 3, atau 5 kali, tergantung ke mana stiker putihnya menghadap.",
        en: "Repeat R U R' U' until the corner goes in correctly: 1, 3 or 5 times depending on where the white sticker faces.",
      },
      {
        id: "Kalau ada sudut putih di bawah tapi salah tempat atau salah arah, taruh di kanan-depan bawah dan jalankan R U R' U' sekali untuk mengeluarkannya ke atas.",
        en: "If a white corner is in the bottom layer but in the wrong place or twisted, put it at the bottom front-right and do R U R' U' once to bring it up.",
      },
    ],
    mode: 'corners',
    cases: [
      {
        id: 'white-right',
        title: { id: 'Putih menghadap kanan', en: 'White facing right' },
        alg: SEXY,
        note: { id: '1 kali', en: '1 time' },
      },
      {
        id: 'white-up',
        title: { id: 'Putih menghadap atas', en: 'White facing up' },
        alg: times(SEXY, 3),
        note: { id: '3 kali', en: '3 times' },
      },
      {
        id: 'white-front',
        title: { id: 'Putih menghadap depan', en: 'White facing front' },
        alg: times(SEXY, 5),
        note: { id: '5 kali', en: '5 times' },
      },
    ],
  },

  'second-layer': {
    goal: {
      id: 'Memasang empat sisi di lapisan tengah sehingga dua lapisan bawah selesai.',
      en: 'Insert the four middle-layer edges so the bottom two layers are solved.',
    },
    how: [
      {
        id: 'Cari sisi di lapisan atas yang tidak punya warna kuning.',
        en: 'Find an edge in the top layer that has no yellow on it.',
      },
      {
        id: 'Putar U sampai warna depan sisi itu sama dengan tengah di depan, sehingga terbentuk huruf T terbalik.',
        en: 'Turn U until its front colour matches the front centre, forming an upside-down T.',
      },
      {
        id: 'Lihat warna atasnya. Kalau sama dengan tengah kanan, pakai rumus ke kanan. Kalau sama dengan tengah kiri, pakai rumus ke kiri.',
        en: 'Look at its top colour. If it matches the right centre, use the right algorithm; if it matches the left centre, use the left one.',
      },
      {
        id: 'Kalau sebuah sisi sudah di lapisan tengah tapi terbalik atau salah tempat, jalankan salah satu rumus untuk mengeluarkannya ke atas dulu.',
        en: 'If an edge is already in the middle layer but flipped or in the wrong slot, use either algorithm to bring it back up first.',
      },
    ],
    mode: 'secondLayer',
    cases: [
      {
        id: 'right',
        title: { id: 'Ke kanan', en: 'To the right' },
        alg: "U R U' R' U' F' U F",
      },
      {
        id: 'left',
        title: { id: 'Ke kiri', en: 'To the left' },
        alg: "U' L' U L U F U' F'",
      },
    ],
  },

  'yellow-cross': {
    goal: {
      id: 'Membuat tanda plus kuning di atas. Sudut belum perlu diperhatikan.',
      en: "Make a yellow plus on top. Don't worry about the corners yet.",
    },
    how: [
      {
        id: 'Perhatikan sisi kuning di atas saja. Ada empat kemungkinan: titik, huruf L, garis, atau sudah silang.',
        en: 'Look only at the yellow edges on top. There are four possibilities: a dot, an L, a line, or a finished cross.',
      },
      {
        id: "Rumus F R U R' U' F' mengubah titik → L → garis → silang. Pegang L di kiri-belakang dan garis secara mendatar, seperti pada gambar.",
        en: "The algorithm F R U R' U' F' turns a dot → L → line → cross. Hold the L at the back-left and the line horizontally, as in the pictures.",
      },
    ],
    mode: 'edges',
    cases: [
      {
        id: 'dot',
        title: { id: 'Titik', en: 'Dot' },
        alg: YELLOW_CROSS,
        setup: `${invertAlg(times(YELLOW_CROSS, 2))} U2 ${invertAlg(YELLOW_CROSS)}`,
        note: { id: 'Hasilnya huruf L.', en: 'You get an L.' },
      },
      {
        id: 'l',
        title: { id: 'Huruf L', en: 'L shape' },
        alg: YELLOW_CROSS,
        setup: invertAlg(times(YELLOW_CROSS, 2)),
        note: { id: 'Hasilnya garis.', en: 'You get a line.' },
      },
      {
        id: 'line',
        title: { id: 'Garis', en: 'Line' },
        alg: YELLOW_CROSS,
        note: { id: 'Hasilnya silang kuning.', en: 'You get the yellow cross.' },
      },
    ],
  },

  'yellow-face': {
    goal: {
      id: 'Membuat seluruh permukaan atas berwarna kuning.',
      en: 'Turn the whole top face yellow.',
    },
    how: [
      {
        id: 'Hitung berapa sudut yang kuningnya sudah menghadap atas.',
        en: 'Count how many corners already have yellow facing up.',
      },
      {
        id: "Kalau hanya 1 (bentuk ikan), taruh sudut itu di kiri-depan lalu jalankan R U R' U R U2 R'. Selesai.",
        en: "If there is exactly 1 (the fish), put that corner at front-left and do R U R' U R U2 R'. Done.",
      },
      {
        id: 'Kalau 0, putar U sampai sudut kiri-depan punya stiker kuning yang menghadap ke kiri, lalu jalankan rumus yang sama. Hasilnya bentuk ikan.',
        en: 'If there are 0, turn U until the front-left corner has a yellow sticker facing left, then do the same algorithm. You get the fish.',
      },
      {
        id: 'Kalau 2, putar U sampai sudut kiri-depan punya stiker kuning yang menghadap ke depan, lalu jalankan rumus yang sama. Hasilnya juga bentuk ikan.',
        en: 'If there are 2, turn U until the front-left corner has a yellow sticker facing front, then do the same algorithm. You get the fish too.',
      },
      {
        id: 'Setelah mendapat ikan, ulangi langkah untuk 1 sudut.',
        en: 'Once you have the fish, use the 1-corner step.',
      },
    ],
    mode: 'oll',
    cases: [
      {
        id: 'fish',
        title: { id: 'Ikan (1 sudut)', en: 'Fish (1 corner)' },
        alg: SUNE,
        note: { id: 'Langsung selesai.', en: 'Solved right away.' },
      },
      {
        id: 'zero',
        title: { id: '0 sudut', en: '0 corners' },
        alg: SUNE,
        setup: invertAlg(times(SUNE, 2)),
        note: { id: 'Kuning kiri-depan menghadap kiri. Hasilnya ikan.', en: 'Front-left yellow faces left. You get the fish.' },
      },
      {
        id: 'two',
        title: { id: '2 sudut', en: '2 corners' },
        alg: SUNE,
        setup: `${invertAlg(times(SUNE, 3))} U2`,
        note: { id: 'Kuning kiri-depan menghadap depan. Hasilnya ikan.', en: 'Front-left yellow faces front. You get the fish.' },
      },
    ],
  },

  'yellow-corners': {
    goal: {
      id: 'Memindahkan sudut lapisan atas ke tempat yang benar, tanpa merusak muka kuning.',
      en: 'Move the top-layer corners to their correct places without breaking the yellow face.',
    },
    how: [
      {
        id: 'Lihat sisi-sisi samping lapisan atas. Cari "lampu": dua sudut di satu sisi yang warnanya sama.',
        en: 'Look at the sides of the top layer. Find "headlights": two corners on one side with the same colour.',
      },
      {
        id: 'Taruh lampu di belakang, lalu jalankan rumusnya. Kalau tidak ada lampu sama sekali, jalankan rumus sekali dari posisi mana saja, lalu cari lampu lagi.',
        en: 'Put the headlights at the back and do the algorithm. If there are no headlights at all, do it once from any angle, then look again.',
      },
      {
        id: 'Kalau sudah ada lampu di keempat sisi, putar U sampai sudut-sudutnya cocok dengan warna tengah.',
        en: 'Once every side has headlights, turn U until the corners match the centres.',
      },
    ],
    mode: 'pll',
    cases: [
      {
        id: 'headlights',
        title: { id: 'Lampu di belakang', en: 'Headlights at the back' },
        alg: "R' F R' B2 R F' R' B2 R2",
        note: { id: 'Panah menunjukkan perpindahan sudut.', en: 'The arrows show how the corners move.' },
      },
    ],
  },

  'yellow-edges': {
    goal: {
      id: 'Memindahkan sisi lapisan atas ke tempatnya. Setelah ini cube selesai!',
      en: 'Move the top-layer edges into place. After this the cube is solved!',
    },
    how: [
      {
        id: 'Cari sisi yang sudah lengkap: satu baris penuh dengan warna yang sama. Taruh di belakang.',
        en: 'Find a side that is already complete: a full row of one colour. Put it at the back.',
      },
      {
        id: 'Lihat arah panah pada gambar dan pilih rumus yang cocok dengan cube-mu. Kalau belum ada sisi yang lengkap, jalankan salah satu rumus sekali, lalu ulangi.',
        en: "Compare the arrows in the pictures with your cube and pick the matching algorithm. If no side is complete yet, do either algorithm once, then repeat.",
      },
    ],
    mode: 'pll',
    cases: [
      {
        id: 'ua',
        title: { id: 'Tiga sisi berputar (A)', en: 'Three-edge cycle (A)' },
        alg: "R U' R U R U R U' R' U' R2",
      },
      {
        id: 'ub',
        title: { id: 'Tiga sisi berputar (B)', en: 'Three-edge cycle (B)' },
        alg: "R2 U R U R' U' R' U' R' U R'",
      },
    ],
  },
}
