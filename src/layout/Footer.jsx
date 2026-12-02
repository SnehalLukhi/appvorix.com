import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Check, Clock, Heart, Mail, MapPin, Wallet, Download, Layers, BarChart3 } from 'lucide-react'
import logoLight from '../assets/logo1.svg'
import { CONTACT, FOOTER_SERVICES } from '../data/services'
import { track } from '../utils/tracking'
import { AppTile } from '../components/Illustrations'

const company = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Services', href: '/service' },
  { name: 'Career', href: '/career/career-openings' },
  { name: 'Contact', href: '/contact' },
  { name: 'Privacy Policy', href: '/privacy-policy' },
]

const linkCls = 'inline-block text-forest-100 underline-offset-4 transition-colors duration-200 hover:text-lime hover:underline'

const Footer = () => {
  const year = new Date().getFullYear()
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)

  // Front-end only: nothing is stored or sent. Only the event name goes to the local tracker.
  const subscribe = (e) => {
    e.preventDefault()
    if (!email.trim()) return
    track('newsletter_signup', { location: 'footer', demo: true })
    setSent(true)
    setEmail('')
  }

  return (
    <footer className="bg-forest text-white">
      {/* CTA row: lime half with headline, forest half with an app-icon / phone motif */}
      <div className="grid lg:grid-cols-[1.35fr_0.65fr]">
        <div className="icons-on-lime bg-lime px-5 py-14 sm:px-8 md:py-20 lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))] lg:pr-14">
          <h2 className="max-w-2xl font-display text-4xl font-semibold leading-[1.02] text-forest-950 md:text-5xl lg:text-6xl">
            Get growth tips <span className="underline decoration-forest-950 decoration-4 underline-offset-8">in your inbox</span>
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-forest-900">Monthly insights on performance marketing &amp; monetisation. No spam.</p>
          <form onSubmit={subscribe} className="mt-8 flex max-w-xl flex-col gap-3 sm:flex-row">
            <label htmlFor="footer-email" className="sr-only">Email address</label>
            <input
              id="footer-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              className="input min-w-0 flex-1"
            />
            <button type="submit" className="btn btn-ink shrink-0">
              {sent ? <Check className="h-5 w-5" /> : <ArrowRight className="h-5 w-5" />}
              {sent ? 'Noted' : 'Subscribe'}
            </button>
          </form>
          <p className="mt-3 text-sm font-semibold text-forest-950" role="status">
            {sent ? 'Demo preview: this site is front-end only, so nothing was sent or stored.' : ''}
          </p>
        </div>
        <div className="relative hidden items-center justify-center overflow-hidden border-l border-lime/30 bg-forest-950 py-12 lg:flex" aria-hidden="true">
          <div className="icons-on-forest absolute inset-0" />
          <div className="relative h-64 w-36 rotate-6 rounded-[1.6rem] border-2 border-lime/70 bg-forest p-3 shadow-phone">
            <div className="mx-auto mb-3 h-1.5 w-10 rounded-full bg-lime/50" />
            <div className="grid grid-cols-2 gap-2.5">
              <AppTile className="h-14 w-full" fill="#3b82a0" stroke="#3b82a0"><Wallet className="h-6 w-6 text-forest" /></AppTile>
              <AppTile className="h-14 w-full" fill="#2f7491" stroke="#2f7491"><Download className="h-6 w-6 text-forest-950" /></AppTile>
              <AppTile className="h-14 w-full" fill="#ffffff" stroke="#ffffff"><Layers className="h-6 w-6 text-forest" /></AppTile>
              <AppTile className="h-14 w-full" fill="#2a6676" stroke="#9cc4d3"><BarChart3 className="h-6 w-6 text-lime" /></AppTile>
            </div>
            <div className="mt-3 h-2 rounded-full bg-white/15" />
            <div className="mt-2 h-2 w-2/3 rounded-full bg-white/10" />
          </div>
        </div>
      </div>

      <div className="wrap">
        <div className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.2fr]">
          <div>
            <Link to="/" aria-label="Appvorix home" className="inline-block">
              <img src={logoLight} alt="Appvorix" className="h-10 w-auto" width="184" height="40" />
            </Link>
            <p className="mt-5 max-w-sm leading-relaxed text-forest-100">
              Digital marketing and monetisation studio helping brands acquire customers, increase conversions, and grow revenue with data-driven campaigns.
            </p>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-[0.14em] text-lime">Our Services</h3>
            <ul className="mt-5 space-y-2.5">
              {FOOTER_SERVICES.map((t) => (
                <li key={t}>
                  <Link to="/service" className={`${linkCls} flex items-center gap-2`}>
                    <span className="h-2 w-2 rounded-sm bg-tangerine" />
                    {t}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-[0.14em] text-lime">Quick Links</h3>
            <ul className="mt-5 space-y-2.5">
              {company.map((l) => (
                <li key={l.href}>
                  <Link to={l.href} className={linkCls}>{l.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-[0.14em] text-lime">Contact Info</h3>
            <ul className="mt-5 space-y-4 text-forest-100">
              <li className="flex gap-3">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-lime" />
                <a href={`mailto:${CONTACT.email}`} className="break-all hover:text-lime">{CONTACT.email}</a>
              </li>
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-tangerine" />
                <address className="not-italic leading-relaxed">
                  {CONTACT.address.map((l) => (
                    <span key={l} className="block">{l}</span>
                  ))}
                </address>
              </li>
              <li className="flex gap-3">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-forest-300" />
                <span className="leading-relaxed">
                  {CONTACT.hours.map((l) => (
                    <span key={l} className="block">{l}</span>
                  ))}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-white/15 py-6 text-sm text-forest-200 sm:flex-row">
          <p>&copy; {year} Appvorix. All rights reserved.</p>
          <p className="inline-flex items-center gap-1.5">
            Built with <Heart className="h-4 w-4 fill-current text-lime" aria-label="love" /> by Appvorix Team
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
