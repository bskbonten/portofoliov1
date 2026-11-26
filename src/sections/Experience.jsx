import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import Section, { ph } from '../components/Section'
import { experience } from '../data/portfolio'

export default function Experience() {
  return (
    <Section id="experience" title="Pengalaman">
      <ol className="relative ml-2 border-l border-neutral-300 dark:border-neutral-700">
        {experience.map((x) => (
          <li key={x.slug} className="relative pb-12 pl-8 last:pb-0">
            <span className="absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full bg-neutral-900 dark:bg-white" />
            <p className="text-sm text-neutral-500">{x.period} · {x.type}</p>
            <Link to={`/experience/${x.slug}`} className="group mt-1 inline-flex items-center gap-2 text-xl font-medium">
              {x.title}, {x.org}
              <ArrowUpRight size={18} className="opacity-40 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" />
            </Link>
            <p className={`mt-2 max-w-xl ${ph}`}>{x.summary}</p>
          </li>
        ))}
      </ol>
    </Section>
  )
}
