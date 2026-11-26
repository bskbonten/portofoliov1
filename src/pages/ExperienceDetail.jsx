import { useParams } from 'react-router-dom'
import DetailShell, { Block, List, NotFound } from '../components/DetailShell'
import Img from '../components/Img'
import useTitle from '../hooks/useTitle'
import { experience } from '../data/portfolio'

export default function ExperienceDetail() {
  const x = experience.find((e) => e.slug === useParams().slug)
  useTitle(x?.title)
  if (!x) return <NotFound to="/" label="Kembali ke beranda" />
  return (
    <DetailShell back="Semua pengalaman" backTo="/" backHash="experience" title={`${x.title}, ${x.org}`} meta={`${x.type} · ${x.period}`}>
      <Block title="Ringkasan"><p>{x.summary}</p></Block>
      <Block title="Tanggung jawab"><List items={x.responsibilities} /></Block>
      <Block title="Kontribusi"><List items={x.contributions} /></Block>
      {x.docs.length > 0 && <Block title="Dokumentasi"><div className="grid gap-4 sm:grid-cols-2">{x.docs.map((d, i) => <Img key={i} src={d} alt={`Dokumentasi ${i + 1}`} className="aspect-[4/3] w-full rounded-xl" />)}</div></Block>}
    </DetailShell>
  )
}
