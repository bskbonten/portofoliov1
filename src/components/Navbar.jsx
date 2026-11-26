import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Menu, X, Sun, Moon } from 'lucide-react'
import useTheme from '../hooks/useTheme'
import { personal } from '../data/portfolio'

export const nav = [
  { id: 'about', label: 'Tentang' }, { id: 'skills', label: 'Keahlian' }, { id: 'experience', label: 'Pengalaman' },
  { id: 'projects', label: 'Proyek' }, { id: 'business', label: 'Bisnis' }, { id: 'contact', label: 'Kontak' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('')
  const [dark, toggle] = useTheme()
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const home = pathname === '/'

  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 8)
    f(); window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])
  useEffect(() => {
    setOpen(false); setActive('')
    if (!home) return
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-45% 0px -50% 0px' })
    nav.forEach((n) => { const el = document.getElementById(n.id); el && io.observe(el) })
    return () => io.disconnect()
  }, [home, pathname])

  const go = (e, id) => {
    e.preventDefault(); setOpen(false)
    if (home) document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    else navigate('/', { state: { scrollTo: id } })
  }
  const solid = scrolled || open
  return (
    <header className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${solid ? 'border-b border-neutral-200 bg-white/90 backdrop-blur dark:border-neutral-800 dark:bg-neutral-950/90' : 'border-b border-transparent'}`}>
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 lg:px-8" aria-label="Utama">
        <Link to="/" className="font-semibold tracking-tight">{personal.shortName}</Link>
        <div className="flex items-center gap-1">
          <ul className="hidden items-center gap-1 md:flex">
            {nav.map((n) => (
              <li key={n.id}>
                <a href={`/#${n.id}`} onClick={(e) => go(e, n.id)} aria-current={active === n.id ? 'true' : undefined}
                  className={`rounded-full px-3.5 py-2 text-sm transition ${active === n.id ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-900' : 'text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white'}`}>{n.label}</a>
              </li>
            ))}
          </ul>
          <button onClick={toggle} aria-label={dark ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'} className="rounded-full p-2.5 transition hover:bg-neutral-100 dark:hover:bg-neutral-800">
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button onClick={() => setOpen(!open)} aria-label={open ? 'Tutup menu' : 'Buka menu'} aria-expanded={open} className="rounded-full p-2.5 md:hidden">
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>
      <div className={`grid transition-all duration-300 md:hidden ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
        <ul className="overflow-hidden px-5">
          {nav.map((n) => (
            <li key={n.id} className="border-t border-neutral-200 dark:border-neutral-800">
              <a href={`/#${n.id}`} onClick={(e) => go(e, n.id)} className="block py-4 text-lg">{n.label}</a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  )
}
