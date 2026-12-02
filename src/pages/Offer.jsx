import { Link } from 'react-router-dom'
import { ArrowRight, Check, Gift } from 'lucide-react'
import AnimatedSection from '../components/AnimatedSection'
import Accordion from '../components/Accordion'
import Photo from '../components/Photo'
import { PageHero, SectionHeading } from '../components/Section'
import { TONES } from '../data/services'
import { track } from '../utils/tracking'

const INCLUDED = [
  'Audit of current acquisition and analytics (GA4/GTM)',
  'Paid media plan with creative angles and budgets',
  'SEO roadmap: technical fixes, topical map, content briefs',
  'CRO experiments prioritized by projected uplift',
  'Affiliate monetisation setup and partner sourcing',
  'Measurement framework with KPIs and reporting cadence',
]

const TIERS = [
  { name: 'Starter', price: '$1,499/mo', tone: 'teal', items: ['Account setup', '3 experiments/mo', 'Monthly reporting'] },
  { name: 'Growth', price: '$3,999/mo', tone: 'tangerine', items: ['Multi-channel ads', '6 experiments/mo', 'Weekly reporting'], featured: true },
  { name: 'Scale', price: 'Custom', tone: 'lime', items: ['7-figure budgets', 'Advanced attribution', 'Dedicated squad'] },
]

const FAQ = [
  { q: 'How fast can we see results?', a: 'Quick wins typically appear within 2-4 weeks via CRO and creative testing, while SEO compounds over 8-12 weeks.' },
  { q: 'Do you work with existing teams?', a: 'Yes. We can act as your full growth squad or embed with your marketing and engineering teams.' },
  { q: 'How do you measure success?', a: 'We align on north-star KPIs (ROAS, CAC/LTV, revenue per visitor) and build dashboards for transparent reporting.' },
]

const Offer = () => (
  <>
    <PageHero
      kicker={<><Gift className="h-4 w-4 text-tangerine" /> Partner Offer</>}
      tone="moss"
      title={<>Growth &amp; Monetisation <span className="marker">Blueprint</span></>}
      sub="A step-by-step plan to acquire users, increase conversions, and maximize revenue across paid, organic, CRO, and affiliates."
      visual={
        <Photo
          src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1200&h=700&fit=crop"
          alt="Growth Plan"
          className="aspect-[12/7] w-full rounded-xl border border-forest object-cover"
        />
      }
    >
      <Link to="/contact" onClick={() => track('cta_click', { location: 'offer_top_cta' })} className="btn btn-primary">
        Get Your Blueprint <ArrowRight className="h-5 w-5" />
      </Link>
    </PageHero>

    <section className="pb-16 md:pb-24">
      <div className="wrap">
        <SectionHeading title="What you get" />
        <div className="grid gap-4 md:grid-cols-2">
          {INCLUDED.map((b, i) => (
            <AnimatedSection key={b} delay={(i % 2) * 0.07}>
              <div className="pop-card flex h-full items-start gap-4 p-5 sm:p-6">
                <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-full font-display font-semibold text-ink ${['bg-tangerine-mid', 'bg-teal-mid', 'bg-ochre-mid', 'bg-lime-mid', 'bg-moss-mid', 'bg-tangerine-mid'][i]}`}>{i + 1}</span>
                <p className="pt-1.5 text-lg font-bold leading-snug text-ink">{b}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>

    <section className="border-y border-forest/15 bg-white py-16 md:py-24">
      <div className="wrap">
        <SectionHeading title="Plans" />
        <div className="grid gap-6 md:grid-cols-3">
          {TIERS.map((t, i) => (
            <AnimatedSection key={t.name} delay={i * 0.08}>
              <div className={`pop-card relative flex h-full flex-col p-7 ${t.featured ? 'ring-2 ring-forest shadow-tab' : 'border-2 border-ink-100'}`}>
                {t.featured && <span className="absolute -top-4 left-7 rounded-full bg-lime px-4 py-1 font-display text-sm font-semibold text-forest-950 ring-1 ring-forest">Most Popular</span>}
                <span className={`inline-block self-start rounded-full px-4 py-1.5 font-display text-sm font-semibold text-ink ${TONES[t.tone].soft}`}>{t.name}</span>
                <p className="mt-4 font-display text-4xl font-semibold text-forest">{t.price}</p>
                <ul className="mt-5 flex-1 space-y-2.5">
                  {t.items.map((it) => (
                    <li key={it} className="flex items-start gap-2.5 text-ink-700">
                      <span className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-md text-forest-950 ${TONES[t.tone].solid}`}><Check className="h-3 w-3" strokeWidth={4} /></span>
                      {it}
                    </li>
                  ))}
                </ul>
                <Link to="/contact" onClick={() => track('cta_click', { location: `offer_tier_${t.name}` })} className={`btn mt-7 ${t.featured ? 'btn-primary' : 'btn-ink'}`}>
                  Choose {t.name}
                </Link>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>

    <section className="section">
      <div className="wrap max-w-4xl">
        <SectionHeading title="FAQ" />
        <Accordion items={FAQ} />
      </div>
    </section>
  </>
)

export default Offer
