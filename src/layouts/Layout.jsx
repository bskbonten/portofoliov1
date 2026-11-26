import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import BackToTop from '../components/BackToTop'

export default function Layout() {
  const { pathname, state } = useLocation()
  useEffect(() => {
    if (pathname === '/' && state?.scrollTo) setTimeout(() => document.getElementById(state.scrollTo)?.scrollIntoView(), 60)
    else window.scrollTo(0, 0)
  }, [pathname, state])
  return (
    <>
      <Navbar />
      <main key={pathname} className="page"><Outlet /></main>
      <Footer />
      <BackToTop />
    </>
  )
}
