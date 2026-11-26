import { ArrowDown, Download } from 'lucide-react'
import { personal } from '../data/portfolio'
import Img from '../components/Img'
import ExtLink from '../components/ExtLink'

const btn = 'inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition hover:-translate-y-0.5'
export default function Hero() {
  const go = (id) => (e) => { e.preventDefault(); document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }) }
  return (
    <section id="home" className="mx-auto grid max-w-6xl items-end gap-12 px-5 pb-20 pt-32 md:grid-cols-12 md:pt-40 lg:px-8">
      <div className="rise md:col-span-8">
        <p className="text-neutral-500">{personal.role}</p>
        <h1 className="mt-5 text-[clamp(2.75rem,9vw,7rem)] font-extrabold leading-[0.95] tracking-tighter">{personal.name}</h1>
        <p className="mt-8 max-w-xl text-xl font-light leading-relaxed text-neutral-700 dark:text-neutral-300">{personal.headline}</p>
        <p className="mt-4 max-w-xl leading-relaxed text-neutral-600 dark:text-neutral-400">{personal.intro}</p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <a href="#projects" onClick={go('projects')} className={`${btn} bg-neutral-900 text-white dark:bg-white dark:text-neutral-900`}>Lihat Proyek <ArrowDown size={16} /></a>
          <a href="#contact" onClick={go('contact')} className={`${btn} border border-neutral-300 hover:border-neutral-900 dark:border-neutral-700 dark:hover:border-white`}>Hubungi Saya</a>
          <ExtLink href={personal.cv} external={false} className={`${btn} text-neutral-700 hover:bg-neutral-100 dark:text-neutral-300 dark:hover:bg-neutral-900`}><Download size={16} /> Unduh CV</ExtLink>
        </div>
      </div>
      <div className="rise md:col-span-4" style={{ animationDelay: '.15s' }}>
        <Img src={personal.photo} alt="Foto profil" className="aspect-[4/5] w-full max-w-sm rounded-2xl border border-neutral-200 dark:border-neutral-800 md:max-w-none" />
      </div>
    </section>
  )
}
