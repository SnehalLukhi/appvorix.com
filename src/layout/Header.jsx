import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react'
import logo from '../assets/logo.svg'
import logoLight from '../assets/logo1.svg'
import { NAV_SERVICES, TONES, getService } from '../data/services'

const NAV = [
  { key: 'home', name: 'Home', href: '/' },
  { key: 'about', name: 'About', href: '/about' },
  { key: 'services', name: 'Services', href: '/service', menu: true },
  { key: 'career', name: 'Career', href: '/career/career-openings' },
  { key: 'contact', name: 'Contact', href: '/contact' },
]

const activeKeyFor = (path) => {
  if (path === '/') return 'home'
  if (path.startsWith('/about')) return 'about'
  if (path.startsWith('/service')) return 'services'
  if (path.startsWith('/career')) return 'career'
  if (path.startsWith('/contact')) return 'contact'
  return null
}

const MENU = NAV_SERVICES.map((n) => ({ ...getService(n.slug), label: n.label }))

const num = (i) => String(i + 1).padStart(2, '0')

const Underline = () => (
  <motion.span
    layoutId="nav-underline"
    className="absolute inset-x-3 -bottom-px h-[3px] bg-forest"
    transition={{ type: 'spring', stiffness: 500, damping: 36 }}
  />
)

const Header = () => {
  const location = useLocation()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [hovered, setHovered] = useState(null)
  const closeTimer = useRef(null)
  const activeKey = activeKeyFor(location.pathname)
  const lineKey = hovered ?? activeKey

  useEffect(() => {
    setMobileOpen(false)
    setMenuOpen(false)
    setHovered(null)
  }, [location.pathname])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setMenuOpen(false)
        setMobileOpen(false)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  const openMenu = () => {
    clearTimeout(closeTimer.current)
    setMenuOpen(true)
  }
  const closeMenuSoon = () => {
    clearTimeout(closeTimer.current)
    closeTimer.current = setTimeout(() => setMenuOpen(false), 140)
  }

  const linkCls = 'relative inline-flex items-center gap-1 px-3 py-5 font-display text-[17px] font-semibold text-forest-900 transition-colors hover:text-forest'

  return (
    <header className="sticky top-0 z-50 border-b border-forest/20 bg-sand" onMouseLeave={closeMenuSoon}>
      <div className="wrap grid h-16 grid-cols-[auto_1fr_auto] items-center gap-4 md:h-[4.5rem]">
        <Link to="/" className="flex shrink-0 items-center" aria-label="Appvorix home">
          <img src={logo} alt="Appvorix" className="h-8 w-auto sm:h-9" width="184" height="40" />
        </Link>

        <nav className="hidden items-center justify-center lg:flex" aria-label="Main" onMouseLeave={() => setHovered(null)}>
          {NAV.map((item) =>
            item.menu ? (
              <div
                key={item.key}
                onMouseEnter={() => {
                  openMenu()
                  setHovered(item.key)
                }}
                onBlur={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget)) setMenuOpen(false)
                }}
              >
                <button
                  type="button"
                  aria-haspopup="true"
                  aria-expanded={menuOpen}
                  onClick={() => setMenuOpen((v) => !v)}
                  onFocus={() => setHovered(item.key)}
                  className={linkCls}
                >
                  {lineKey === item.key && <Underline />}
                  Services
                  <ChevronDown className={`h-4 w-4 transition-transform duration-300 ${menuOpen ? 'rotate-180' : ''}`} />
                </button>
              </div>
            ) : (
              <NavLink
                key={item.key}
                to={item.href}
                end={item.href === '/'}
                onMouseEnter={() => {
                  setHovered(item.key)
                  setMenuOpen(false)
                }}
                onFocus={() => setHovered(item.key)}
                onBlur={() => setHovered(null)}
                className={linkCls}
              >
                {lineKey === item.key && <Underline />}
                {item.name}
              </NavLink>
            ),
          )}
        </nav>

        <div className="col-start-3 flex items-center gap-2">
          <Link to="/quote" className="btn btn-primary btn-sm hidden sm:inline-flex">
            Get Quote <ArrowRight className="h-4 w-4" />
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label="Open menu"
            className="grid h-11 w-11 place-items-center rounded-lg border border-forest bg-white text-forest transition-colors hover:bg-lime lg:hidden"
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </div>

      {/* Mega menu: spans the container, numbered service cards */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="absolute inset-x-0 top-full hidden border-b border-forest bg-white shadow-lift lg:block"
            onMouseEnter={openMenu}
          >
            <div className="wrap py-6">
              <div className="grid grid-cols-4 gap-3">
                {MENU.map((s, i) => (
                  <Link
                    key={s.slug}
                    to={`/service/${s.slug}`}
                    className="group relative flex gap-4 overflow-hidden rounded-xl border border-forest/15 p-4 transition-colors duration-200 hover:border-forest hover:bg-lime-soft"
                  >
                    <span className="font-display text-3xl font-semibold leading-none text-forest/30 transition-colors group-hover:text-forest">{num(i)}</span>
                    <span className="min-w-0">
                      <span className="flex items-center gap-2 font-display text-lg font-semibold leading-tight text-forest-900">
                        <span className={`h-2.5 w-2.5 shrink-0 rounded-sm ${TONES[s.tone].solid}`} />
                        {s.label}
                      </span>
                      <span className="mt-1 line-clamp-2 block text-sm leading-snug text-ink-500">{s.short}</span>
                    </span>
                  </Link>
                ))}
              </div>
              <Link to="/service" className="mt-4 inline-flex items-center gap-2 font-display text-base font-semibold text-forest hover:underline">
                See Services <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Full-screen sheet for small screens */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={{ opacity: 0, y: '-4%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '-4%' }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="icons-on-forest fixed inset-0 z-[70] flex flex-col overflow-y-auto bg-forest lg:hidden"
          >
            <div className="wrap flex h-16 shrink-0 items-center justify-between">
              <Link to="/" aria-label="Appvorix home"><img src={logoLight} alt="Appvorix" className="h-8 w-auto" width="184" height="40" /></Link>
              <button type="button" onClick={() => setMobileOpen(false)} aria-label="Close" className="grid h-11 w-11 place-items-center rounded-lg border border-lime text-lime">
                <X className="h-6 w-6" />
              </button>
            </div>
            <nav aria-label="Mobile" className="wrap flex-1 pb-8 pt-4">
              <ul>
                {NAV.map((item, i) => (
                  <li key={item.key} className="border-t border-white/15">
                    <motion.div initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 + i * 0.05 }}>
                      <Link to={item.href} className="flex items-baseline gap-4 py-4">
                        <span className="font-display text-sm font-semibold text-lime">{num(i)}</span>
                        <span className={`font-display text-4xl font-semibold leading-none ${activeKey === item.key ? 'text-lime' : 'text-white'}`}>{item.name}</span>
                      </Link>
                      {item.menu && (
                        <ul className="mb-4 grid gap-1 pl-11 sm:grid-cols-2">
                          {MENU.map((s) => (
                            <li key={s.slug}>
                              <Link to={`/service/${s.slug}`} className="flex items-center gap-2.5 py-1.5 text-[15px] font-medium text-forest-100 hover:text-lime">
                                <span className={`h-2 w-2 rounded-sm ${TONES[s.tone].solid}`} />
                                {s.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </motion.div>
                  </li>
                ))}
              </ul>
              <Link to="/quote" className="btn btn-primary mt-6 w-full">
                Get Quote <ArrowRight className="h-5 w-5" />
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

export default Header
