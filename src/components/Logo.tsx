// Logo: wajah cube 3x3 mini dengan stiker acak tetap.
const stickers = [
  'bg-cube-red', 'bg-cube-yellow', 'bg-cube-blue',
  'bg-cube-green', 'bg-cube-white', 'bg-cube-orange',
  'bg-cube-blue', 'bg-cube-red', 'bg-cube-yellow',
]

export default function Logo() {
  return (
    <span className="grid size-7 grid-cols-3 gap-0.5 rounded-md bg-slate-900 p-0.5" aria-hidden>
      {stickers.map((c, i) => (
        <span key={i} className={`rounded-[2px] ${c}`} />
      ))}
    </span>
  )
}
