// Membuat acakan resmi (random-state, sama seperti lomba WCA) di luar thread utama.
//
// Kenapa worker sendiri: kalau cubing/scramble dimuat langsung dari halaman,
// hasil build Vite membuat worker bawaan cubing ikut memuat kode halaman
// (yang memakai `document`) sehingga gagal. Di dalam worker buatan Vite, hal itu tidak terjadi.
import { randomScrambleForEvent } from 'cubing/scramble'
import { setSearchDebug } from 'cubing/search'

setSearchDebug({ logPerf: false })

self.onmessage = async (e: MessageEvent<number>) => {
  const id = e.data
  try {
    self.postMessage({ id, scramble: (await randomScrambleForEvent('333')).toString() })
  } catch (err) {
    self.postMessage({ id, error: String(err) })
  }
}
