import { personal } from '../data/portfolio'
export default function Footer() {
  return (
    <footer className="border-t border-neutral-200 dark:border-neutral-800">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-10 text-sm text-neutral-500 sm:flex-row sm:justify-between lg:px-8">
        <p>© {new Date().getFullYear()} {personal.name}</p>
        <p>Dibuat dengan React dan Vite.</p>
      </div>
    </footer>
  )
}
