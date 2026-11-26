import Section from '../components/Section'
import { skills } from '../data/portfolio'
import TechStack from '../components/TechStack'

export default function Skills() {
  return (
    <Section id="skills" title="Keahlian">
      <dl className="divide-y divide-neutral-200 dark:divide-neutral-800">
        {skills.map((s) => (
          <div key={s.category} className="grid gap-3 py-6 first:pt-0 sm:grid-cols-3 sm:gap-6">
            <dt className="font-medium">{s.category}</dt>
            <dd className="flex flex-wrap gap-2 sm:col-span-2">
              {s.items.map((it, i) => <span key={i} className="rounded-full border border-neutral-300 px-3.5 py-1.5 text-sm dark:border-neutral-700">{it}</span>)}
            </dd>
          </div>
        ))}
      </dl>
      <TechStack />
    </Section>
  )
}
