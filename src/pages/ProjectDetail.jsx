import { useParams } from 'react-router-dom'
import { Github, ExternalLink } from 'lucide-react'
import DetailShell, { Block, List, NotFound } from '../components/DetailShell'
import Img from '../components/Img'
import ExtLink from '../components/ExtLink'
import useTitle from '../hooks/useTitle'
import { projects } from '../data/portfolio'

export default function ProjectDetail() {
  const p = projects.find((x) => x.slug === useParams().slug)
  useTitle(p?.title)
  if (!p) return <NotFound to="/" label="Kembali ke beranda" />
  const link = 'inline-flex items-center gap-2 rounded-full border border-neutral-300 px-5 py-2.5 text-sm transition hover:border-neutral-900 dark:border-neutral-700 dark:hover:border-white'
  return (
    <DetailShell back="Semua proyek" backTo="/" backHash="projects" title={p.title} meta={p.category}>
      <Img src={p.thumbnail} alt={p.title} className="aspect-[16/9] w-full rounded-2xl border border-neutral-200 dark:border-neutral-800" />
      <Block title="Deskripsi"><p>{p.description}</p></Block>
      <Block title="Teknologi"><p className="flex flex-wrap gap-2">{p.tech.map((t, i) => <span key={i} className="rounded-full border border-neutral-300 px-3 py-1 text-sm dark:border-neutral-700">{t}</span>)}</p></Block>
      <Block title="Fitur"><List items={p.features} /></Block>
      {p.screenshots.length > 0 && <Block title="Dokumentasi"><div className="grid gap-4 sm:grid-cols-2">{p.screenshots.map((s, i) => <Img key={i} src={s} alt={`${p.title} ${i + 1}`} className="aspect-[16/10] w-full rounded-xl" />)}</div></Block>}
      <Block title="Tautan"><div className="flex flex-wrap gap-3"><ExtLink href={p.demo} className={link}><ExternalLink size={16} /> Demo</ExtLink><ExtLink href={p.github} className={link}><Github size={16} /> GitHub</ExtLink></div></Block>
    </DetailShell>
  )
}
