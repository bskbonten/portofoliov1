import { Routes, Route } from 'react-router-dom'
import Layout from './layouts/Layout'
import Home from './pages/Home'
import ProjectDetail from './pages/ProjectDetail'
import ExperienceDetail from './pages/ExperienceDetail'
import BusinessProfile from './pages/BusinessProfile'
import { NotFound } from './components/DetailShell'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="projects/:slug" element={<ProjectDetail />} />
        <Route path="experience/:slug" element={<ExperienceDetail />} />
        <Route path="business" element={<BusinessProfile />} />
        <Route path="*" element={<NotFound to="/" label="Kembali ke beranda" />} />
      </Route>
    </Routes>
  )
}
