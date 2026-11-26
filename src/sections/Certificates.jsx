import Section, { ph } from '../components/Section'
import Img from '../components/Img'
import { certificates } from '../data/portfolio'

export default function Certificates() {
  return (
    <Section id="certificates" title="Sertifikat dan pencapaian">
      <div className="grid gap-6 sm:grid-cols-2">
        {certificates.map((c, i) => (
          <figure key={i}>
            <Img src={c.image} alt={c.title} className="aspect-[4/3] w-full rounded-xl border border-neutral-200 dark:border-neutral-800" />
            <figcaption className="mt-3">
              <p className="font-medium">{c.title}</p>
              <p className={`text-sm ${ph}`}>{c.issuer}, {c.year}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </Section>
  )
}
