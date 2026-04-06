import { HashRouter, Route, Routes } from 'react-router-dom'
import SiteLayout from './components/SiteLayout'
import ScrollToTop from './components/ScrollToTop'
import AdvisorsPage from './pages/AdvisorsPage'
import ContactPage from './pages/ContactPage'
import HomePage from './pages/HomePage'
import ListingsPage from './pages/ListingsPage'
import NotFoundPage from './pages/NotFoundPage'
import ProjectsPage from './pages/ProjectsPage'

function App() {
  return (
    <HashRouter>
      <ScrollToTop />
      <Routes>
        <Route element={<SiteLayout />}>
          <Route index element={<HomePage />} />
          <Route path="listings" element={<ListingsPage />} />
          <Route path="projects" element={<ProjectsPage />} />
          <Route path="advisors" element={<AdvisorsPage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </HashRouter>
  )
}

export default App
