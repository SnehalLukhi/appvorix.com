import { useEffect, useLayoutEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'
import Header from './layout/Header'
import Footer from './layout/Footer'
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import Contact from './pages/Contact'
import Career from './pages/Career'
import PrivacyPolicy from './pages/PrivacyPolicy'
import Offer from './pages/Offer'
import Quote from './pages/Quote'
import ServiceDetail from './pages/ServiceDetail'
import CareerApply from './pages/CareerApply'
import SearchArbitrageQuote from './pages/SearchArbitrageQuote'
import SocialMediaMarketingQuote from './pages/SocialMediaMarketingQuote'
import MonetisationQuote from './pages/MonetisationQuote'
import NotFound from './pages/NotFound'
import { getService } from './data/services'

const BASE_TITLE = 'Appvorix'
const TITLES = {
  '/': 'Appvorix.com',
  '/about': 'About | Appvorix',
  '/service': 'Services | Appvorix',
  '/contact': 'Contact | Appvorix',
  '/career/career-openings': 'Careers | Appvorix',
  '/career/apply': 'Apply for a Position | Appvorix',
  '/privacy-policy': 'Privacy Policy | Appvorix',
  '/offer': 'Growth & Monetisation Blueprint | Appvorix',
  '/quote': 'Request a Growth Quote | Appvorix',
  '/searcharbitragesquote': 'Search Arbitrage Quote | Appvorix',
  '/socialmediamarketingquote': 'Social Media Monetization | Appvorix',
  '/monetisationquote': 'Monetization Solutions | Appvorix',
}

// Scroll to the top (or to a #hash) on every route change, and keep document.title in step.
const RouteEffects = () => {
  const { pathname, hash } = useLocation()

  useLayoutEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1))
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' })
        return
      }
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname, hash])

  useEffect(() => {
    const clean = pathname.replace(/\/+$/, '') || '/'
    const slug = clean.startsWith('/service/') ? clean.split('/')[2] : null
    const svc = slug ? getService(slug) : null
    document.title = svc ? `${svc.title} | ${BASE_TITLE}` : TITLES[clean] || `404 Page Not Found | ${BASE_TITLE}`
  }, [pathname])

  return null
}

function App() {
  return (
    <Router>
      <MotionConfig reducedMotion="user">
        <div className="min-h-screen overflow-x-clip bg-sand">
          <RouteEffects />
          <Header />
          <main>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/service" element={<Services />} />
              <Route path="/service/:slug" element={<ServiceDetail />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/career/career-openings" element={<Career />} />
              <Route path="/career/apply" element={<CareerApply />} />
              <Route path="/privacy-policy" element={<PrivacyPolicy />} />
              <Route path="/offer" element={<Offer />} />
              <Route path="/quote" element={<Quote />} />
              <Route path="/searcharbitragesquote" element={<SearchArbitrageQuote />} />
              <Route path="/socialmediamarketingquote" element={<SocialMediaMarketingQuote />} />
              <Route path="/monetisationquote" element={<MonetisationQuote />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </MotionConfig>
    </Router>
  )
}

export default App
