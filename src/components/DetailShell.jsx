import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
export default function DetailShell({ back, backTo, backHash, title, meta, children }) {
  return (
    <article className="mx-auto max-w-4xl px-5 pb-24 pt-28 lg:px-8">
      <Link to={backTo} state={{ scrollTo: backHash }} className="inline-flex items-center gap-2 text-sm text-neutral-500 transition hover:text-neutral-900 dark:hover:text-white"><ArrowLeft size={16} /> {back}</Link>
      <p className="mt-10 text-neutral-500">{meta}</p>
      <h1 className="mt-2 text-4xl font-extrabold leading-tight tracking-tighter sm:text-6xl">{title}</h1>
      <div className="mt-12 space-y-12">{children}</div>
    </article>
  )
}
export const Block = ({ title, children }) => (
  <section className="grid gap-4 border-t border-neutral-200 pt-6 dark:border-neutral-800 md:grid-cols-4"><h2 className="font-medium">{title}</h2><div className="space-y-3 text-neutral-700 dark:text-neutral-300 md:col-span-3">{children}</div></section>
)
export const List = ({ items }) => <ul className="list-disc space-y-1.5 pl-5">{items.map((x, i) => <li key={i}>{x}</li>)}</ul>
export const NotFound = ({ to, label }) => (
  <div className="mx-auto max-w-xl px-5 py-40 text-center"><h1 className="text-3xl font-semibold">Halaman tidak ditemukan</h1><p className="mt-3 text-neutral-500">Alamat yang Anda buka tidak ada atau sudah dihapus.</p><Link to={to} className="mt-8 inline-block rounded-full bg-neutral-900 px-6 py-3 text-sm text-white dark:bg-white dark:text-neutral-900">{label}</Link></div>
)
