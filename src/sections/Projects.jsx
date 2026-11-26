import { useState } from 'react'
import { Link } from 'react-router-dom'
import Section, { ph } from '../components/Section'
import Img from '../components/Img'
import { projects } from '../data/portfolio'

export default function Projects() {
  const cats = ['Semua', ...new Set(projects.map((p) => p.category))]
  const [cat, setCat] = useState('Semua')
  const list = projects.filter((p) => cat === 'Semua' || p.category === cat)
  return (
    <Section id="projects" title="Proyek">
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Kategori proyek">
        {cats.map((c) => (
          <button key={c} role="tab" aria-selected={cat === c} onClick={() => setCat(c)}
            className={`rounded-full border px-4 py-2 text-sm transition ${cat === c ? 'border-neutral-900 bg-neutral-900 text-white dark:border-white dark:bg-white dark:text-neutral-900' : 'border-neutral-300 hover:border-neutral-900 dark:border-neutral-700 dark:hover:border-white'}`}>{c}</button>
        ))}
      </div>
      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        {list.map((p) => (
          <Link key={p.slug} to={`/projects/${p.slug}`} className="group block">
            <div className="overflow-hidden rounded-2xl border border-neutral-200 dark:border-neutral-800">
              <Img src={p.thumbnail} alt={p.title} className="aspect-[16/10] w-full transition duration-500 group-hover:scale-[1.03]" />
            </div>
            <p className="mt-4 text-sm text-neutral-500">{p.category}</p>
            <h3 className="mt-0.5 text-lg font-medium decoration-1 underline-offset-4 group-hover:underline">{p.title}</h3>
            <p className={`mt-1 text-sm ${ph}`}>{p.summary}</p>
            <p className="mt-3 flex flex-wrap gap-1.5">{p.tech.map((t, i) => <span key={i} className="rounded-full bg-neutral-100 px-2.5 py-1 text-xs dark:bg-neutral-900">{t}</span>)}</p>
          </Link>
        ))}
      </div>
    </Section>
  )
}
