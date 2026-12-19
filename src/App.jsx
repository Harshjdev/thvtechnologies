import { Navigate, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import LegalPage from './pages/LegalPage'
import Blog from './pages/Blog'
import BlogPost from './pages/BlogPost'
import PricingPage from './pages/PricingPage'
import Audit from './pages/Audit'
import CaseStudyDebtEase from './pages/CaseStudyDebtEase'
import ServiceDetail from './pages/ServiceDetail'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="pricing" element={<PricingPage />} />
        <Route path="audit" element={<Audit />} />
        <Route path="blogs" element={<Blog />} />
        <Route path="blogs/:slug" element={<BlogPost />} />
        <Route path="blog" element={<Navigate to="/blogs" replace />} />
        <Route path="services/:slug" element={<ServiceDetail />} />
        <Route path="case-studies/debtease-relief" element={<CaseStudyDebtEase />} />
        <Route path="terms" element={<LegalPage slug="terms" />} />
        <Route path="privacy" element={<LegalPage slug="privacy" />} />
        <Route path="refund" element={<LegalPage slug="refund" />} />
        <Route path="cookies" element={<LegalPage slug="cookies" />} />
        <Route path="disclaimer" element={<LegalPage slug="disclaimer" />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
