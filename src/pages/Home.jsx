import Hero from '../sections/Hero'
import About from '../sections/About'
import Skills from '../sections/Skills'
import Experience from '../sections/Experience'
import Projects from '../sections/Projects'
import Business from '../sections/Business'
import Certificates from '../sections/Certificates'
import Contact from '../sections/Contact'
import useTitle from '../hooks/useTitle'

export default function Home() {
  useTitle('')
  return <><Hero /><About /><Skills /><Experience /><Projects /><Business /><Certificates /><Contact /></>
}
