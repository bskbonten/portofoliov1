import { MessageCircle, Mail, Github, Linkedin, Instagram } from 'lucide-react'
import Section from '../components/Section'
import ExtLink from '../components/ExtLink'
import { personal, social } from '../data/portfolio'
import { waLink, mailLink } from '../utils/links'

const icons = { github: Github, linkedin: Linkedin, instagram: Instagram }
const row = 'flex items-center justify-between gap-4 border-b border-neutral-200 py-4 transition hover:pl-2 dark:border-neutral-800'

export default function Contact() {
  return (
    <Section id="contact" title="Kontak">
      <p className="max-w-xl text-3xl font-light leading-snug tracking-tight sm:text-4xl">Tertarik berkolaborasi, magang, atau bekerja sama? Hubungi saya.</p>
      <ExtLink href={waLink(personal.whatsapp)} className="mt-8 inline-flex items-center gap-2 rounded-full bg-neutral-900 px-7 py-3.5 text-sm font-medium text-white dark:bg-white dark:text-neutral-900">
        <MessageCircle size={18} /> Chat via WhatsApp
      </ExtLink>
      <ul className="mt-12 max-w-lg">
        <li><ExtLink href={mailLink(personal.email)} external={false} className={row}><span className="flex items-center gap-3"><Mail size={18} /> Email</span><span className="text-sm text-neutral-500">{personal.email || 'Belum diisi'}</span></ExtLink></li>
        {social.map((s) => {
          const Icon = icons[s.id] || Mail
          return <li key={s.id}><ExtLink href={s.url} className={row}><span className="flex items-center gap-3"><Icon size={18} /> {s.label}</span><span className="text-sm text-neutral-500">{s.url ? 'Buka' : 'Belum diisi'}</span></ExtLink></li>
        })}
      </ul>
    </Section>
  )
}
