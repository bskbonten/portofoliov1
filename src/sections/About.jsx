import Section, { ph } from '../components/Section'
import { personal, education } from '../data/portfolio'

export default function About() {
  return (
    <>
      <Section id="about" title="Tentang saya">
        <div className="max-w-2xl space-y-5 text-lg leading-relaxed">
          {personal.about.map((p, i) => <p key={i}>{p}</p>)}
          <p className={ph}>{personal.goals}</p>
        </div>
      </Section>
      <Section id="education" title="Pendidikan">
        <ul className="divide-y divide-neutral-200 dark:divide-neutral-800">
          {education.map((e, i) => (
            <li key={i} className="grid gap-1 py-6 first:pt-0 sm:grid-cols-4 sm:gap-6">
              <p className="text-sm text-neutral-500">{e.period}</p>
              <div className="sm:col-span-3">
                <h3 className="text-lg font-medium">{e.school}</h3>
                <p>{e.major}</p>
                <p className={`mt-1 text-sm ${ph}`}>{e.note}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>
    </>
  )
}
