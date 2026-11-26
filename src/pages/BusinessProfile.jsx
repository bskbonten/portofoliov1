import DetailShell, { Block, List } from '../components/DetailShell'
import Img from '../components/Img'
import ExtLink from '../components/ExtLink'
import useTitle from '../hooks/useTitle'
import { business as b } from '../data/portfolio'

export default function BusinessProfile() {
  useTitle(`Profil ${b.name}`)
  return (
    <DetailShell back="Kembali" backTo="/" backHash="business" title={b.name} meta={b.tagline}>
      <Block title="Profil bisnis"><p>{b.overview}</p></Block>
      <Block title="Latar belakang"><p>{b.about}</p></Block>
      <Block title="Konsep"><p>{b.concept}</p></Block>
      <Block title="Produk dan layanan"><List items={b.offerings} /></Block>
      <Block title="Perjalanan">
        <ol className="space-y-5 border-l border-neutral-300 pl-6 dark:border-neutral-700">
          {b.journey.map((j, i) => <li key={i}><p className="text-sm text-neutral-500">{j.year}</p><p className="font-medium text-neutral-900 dark:text-white">{j.title}</p><p>{j.text}</p></li>)}
        </ol>
      </Block>
      <Block title="Tantangan"><List items={b.challenges} /></Block>
      <Block title="Pencapaian"><List items={b.achievements} /></Block>
      <Block title="Strategi pengembangan"><p>{b.strategy}</p></Block>
      {b.docs.length > 0 && <Block title="Dokumentasi"><div className="grid gap-4 sm:grid-cols-2">{b.docs.map((d, i) => <Img key={i} src={d} alt={`Dokumentasi ${b.name} ${i + 1}`} className="aspect-[4/3] w-full rounded-xl" />)}</div></Block>}
      {b.website && <ExtLink href={b.website} className="inline-block rounded-full border border-neutral-300 px-5 py-2.5 text-sm dark:border-neutral-700">Kunjungi website</ExtLink>}
    </DetailShell>
  )
}
