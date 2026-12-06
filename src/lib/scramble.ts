// Minta acakan 3x3 baru dari worker (dibuat sekali, dipakai ulang).

type Reply = { id: number; scramble?: string; error?: string }

let worker: Worker | null = null
let nextId = 0
const waiting = new Map<number, { resolve: (s: string) => void; reject: (e: Error) => void }>()

function getWorker(): Worker {
  if (!worker) {
    worker = new Worker(new URL('./scramble.worker.ts', import.meta.url), { type: 'module' })
    worker.onmessage = (e: MessageEvent<Reply>) => {
      const { id, scramble, error } = e.data
      const w = waiting.get(id)
      waiting.delete(id)
      if (scramble !== undefined) w?.resolve(scramble)
      else w?.reject(new Error(error))
    }
  }
  return worker
}

export function newScramble(): Promise<string> {
  const id = nextId++
  return new Promise((resolve, reject) => {
    waiting.set(id, { resolve, reject })
    getWorker().postMessage(id)
  })
}
