import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import AnimatedSection from './AnimatedSection'
import { AppTile } from './Illustrations'

const CTASection = ({
  heading = 'Ready to grow faster?',
  sub = 'Get a free strategy session and tailored quote.',
  primary = { to: '/contact', label: 'Get Started' },
  secondary = { to: '/service', label: 'See Services' },
  onPrimaryClick,
}) => (
  <section className="px-5 pb-16 pt-4 sm:px-8 md:pb-24">
    <AnimatedSection className="mx-auto max-w-7xl">
      <div className="icons-on-lime relative overflow-hidden rounded-2xl border border-forest/20 bg-forest-100 px-6 py-14 md:px-14 md:py-20">
        <div className="absolute -right-6 top-1/2 hidden -translate-y-1/2 rotate-6 gap-4 md:grid md:grid-cols-2" aria-hidden="true">
          <AppTile fill="#163b45" stroke="#163b45" className="h-28 w-28 text-lime"><ArrowRight className="h-10 w-10 text-lime" /></AppTile>
          <AppTile fill="#ffffff" className="mt-8 h-28 w-28"><span className="font-display text-4xl font-bold">A</span></AppTile>
          <AppTile fill="#2f7491" className="-mt-4 h-28 w-28" />
          <AppTile fill="#ffffff" className="mt-4 h-28 w-28" />
        </div>
        <div className="relative max-w-3xl">
          <h2 className="text-4xl font-semibold leading-[1.02] text-forest-950 sm:text-5xl md:text-6xl">{heading}</h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-forest-900">{sub}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link to={primary.to} onClick={onPrimaryClick} className="btn btn-ink">
              {primary.label}
              <ArrowRight className="h-5 w-5" />
            </Link>
            <Link to={secondary.to} className="btn btn-white">
              {secondary.label}
            </Link>
          </div>
        </div>
      </div>
    </AnimatedSection>
  </section>
)

export default CTASection
