import { techStack } from '../data/portfolio'
import { techIcons } from '../data/techIcons'

function Tile({ item }) {
  const ic = techIcons[item.icon]
  return (
    <li className="group flex w-28 flex-col items-center rounded-2xl border border-neutral-200 bg-white px-3 py-5 text-center shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md dark:border-neutral-800 dark:bg-neutral-900 sm:w-32">
      {ic ? (
        <svg viewBox="0 0 24 24" className="h-10 w-10" role="img" aria-label={item.name}><path d={ic.path} fill={ic.hex} /></svg>
      ) : (
        <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-neutral-100 text-lg font-semibold dark:bg-neutral-800" aria-hidden="true">{item.name[0]}</span>
      )}
      <span className="mt-3 text-sm font-medium leading-tight">{item.name}</span>
      {item.note && <span className="mt-1 text-xs text-neutral-500">{item.note}</span>}
    </li>
  )
}

export default function TechStack() {
  return (
    <div className="mt-16 border-t border-neutral-200 pt-10 dark:border-neutral-800">
      <h3 className="text-xl font-semibold tracking-tight">Tech stack</h3>
      <div className="mt-6 space-y-8">
        {techStack.map((g) => (
          <div key={g.category}>
            <p className="mb-3 text-sm text-neutral-500">{g.category}</p>
            <ul className="flex flex-wrap gap-3 sm:gap-4">{g.items.map((it) => <Tile key={it.name} item={it} />)}</ul>
          </div>
        ))}
      </div>
    </div>
  )
}
