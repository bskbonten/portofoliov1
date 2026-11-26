import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Section, { ph } from '../components/Section'
import { business } from '../data/portfolio'

export default function Business() {
  return (
    <Section id="business" title="Bisnis" tone="bg-neutral-50 dark:bg-neutral-900/40">
      <h3 className="text-5xl font-extrabold tracking-tighter sm:text-7xl">{business.name}</h3>
      <p className="mt-4 max-w-xl text-xl font-light">{business.tagline}</p>
      <p className={`mt-6 max-w-xl leading-relaxed ${ph}`}>{business.overview}</p>
      <ul className="mt-8 grid gap-3 sm:grid-cols-2">
        {business.offerings.map((o, i) => <li key={i} className="rounded-xl border border-neutral-200 p-4 dark:border-neutral-800">{o}</li>)}
      </ul>
      <Link to="/business" className="mt-10 inline-flex items-center gap-2 rounded-full bg-neutral-900 px-6 py-3 text-sm font-medium text-white transition hover:-translate-y-0.5 dark:bg-white dark:text-neutral-900">
        Lihat profil bisnis <ArrowRight size={16} />
      </Link>
    </Section>
  )
}
