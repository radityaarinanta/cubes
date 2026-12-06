import { invertAlg } from '../lib/cube.ts'
import { isTopView, type DiagramMode } from '../lib/highlight.ts'
import IsoDiagram from './IsoDiagram.tsx'
import LastLayerDiagram from './LastLayerDiagram.tsx'

export type { DiagramMode }

// Memilih jenis diagram sesuai mode: tampak atas (lapisan terakhir) atau tampak miring.
export default function CaseDiagram({
  alg,
  setup,
  mode,
  result = false,
  className,
}: {
  alg: string
  setup?: string
  mode: DiagramMode
  result?: boolean // tampilkan keadaan sesudah rumus dijalankan
  className?: string
}) {
  if (result) setup = `${setup ?? invertAlg(alg)} ${alg}`
  return isTopView(mode) ? (
    <LastLayerDiagram alg={alg} setup={setup} mode={mode as 'pll' | 'oll' | 'edges'} className={className} />
  ) : (
    <IsoDiagram alg={alg} setup={setup} mode={mode} className={className} />
  )
}
