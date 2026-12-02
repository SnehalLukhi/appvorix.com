import { Link } from 'react-router-dom'
import { ArrowRight, Award, BarChart3, Brain, Check, Clock, MessageCircle, MousePointer, Search, Shield, Sparkles, TrendingUp, Users, Zap } from 'lucide-react'
import AnimatedSection from '../components/AnimatedSection'
import AdBanner from '../components/AdBanner'
import CTASection from '../components/CTASection'
import Photo from '../components/Photo'
import PhoneMockup from '../components/PhoneMockup'
import { PageHero, SectionHeading } from '../components/Section'
import { IlloGrowth } from '../components/Illustrations'
import { SERVICES, SERVICE_CARDS, TONES } from '../data/services'
import { track } from '../utils/tracking'

const PROCESS = [
  { step: '01', title: 'Audit & Analysis', description: 'Comprehensive analysis of your current digital presence and growth opportunities', Icon: Search },
  { step: '02', title: 'Strategy Development', description: 'Custom growth strategy tailored to your business goals and target audience', Icon: Brain },
  { step: '03', title: 'Implementation', description: 'Rapid deployment of campaigns across all channels with continuous optimization', Icon: Zap },
  { step: '04', title: 'Testing & Optimization', description: 'A/B testing and data-driven optimization to maximize performance', Icon: MousePointer },
  { step: '05', title: 'Scale & Growth', description: 'Scaling successful campaigns and expanding to new growth channels', Icon: TrendingUp },
  { step: '06', title: 'Monitor & Report', description: 'Continuous monitoring, reporting, and strategic adjustments for sustained growth', Icon: BarChart3 },
]

const WHY_STATS = [
  { Icon: Award, n: '5+', l: 'Years of Experience' },
  { Icon: TrendingUp, n: '500+', l: 'Campaigns Managed' },
  { Icon: Users, n: '150+', l: 'Happy Clients' },
]

const WHY = [
  { Icon: Clock, title: 'Fast Results', desc: 'Measurable improvements within 30 days' },
  { Icon: MessageCircle, title: '24/7 Support', desc: 'Dedicated support team always available' },
  { Icon: Shield, title: 'Data Security', desc: 'GDPR compliant and secure data handling' },
]

const tone = (slug) => TONES[SERVICES.find((s) => s.slug === slug).tone]
const toneName = (slug) => SERVICES.find((s) => s.slug === slug).tone

const Services = () => (
  <>
    <PageHero
      kicker={<><Sparkles className="h-4 w-4 text-tangerine" /> Complete Digital Marketing Solutions</>}
      tone="tangerine"
      title={<>Our <span className="marker">Services</span></>}
      sub="Comprehensive digital marketing and monetization services designed to accelerate your growth and maximize your revenue potential."
      visual={<IlloGrowth className="mx-auto w-full max-w-md animate-float-slow" />}
    />

    {/* SERVICES GRID */}
    <section className="pb-16 md:pb-24">
      <div className="wrap">
        <SectionHeading
          title={<>Complete <span className="marker">Growth Engine</span></>}
          sub="From traffic acquisition to revenue optimization - we provide the complete digital marketing and monetization system that scales your business."
        />
        <AnimatedSection className="mb-10">
          <AdBanner
            title="Sponsored"
            image="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1200&h=300&fit=crop"
            to="/offer"
            onClick={() => track('ad_click', { location: 'services_top_ad' })}
          />
        </AnimatedSection>

        <div className="space-y-10 md:space-y-14">
          {SERVICE_CARDS.map((c, i) => (
            <AnimatedSection key={c.title}>
              <article className="grid items-stretch overflow-hidden rounded-2xl border border-forest bg-white shadow-tab lg:grid-cols-2">
                <div className={`relative min-h-[14rem] ${tone(c.slug).soft} ${i % 2 ? 'lg:order-2' : ''}`}>
                  <Photo src={c.image} alt={c.title} className="absolute inset-0 h-full w-full object-cover" />
                </div>
                <div className="flex flex-col p-6 sm:p-10">
                  <span className="font-display text-sm font-semibold text-forest/50">{String(i + 1).padStart(2, '0')}</span>
                  <h2 className="mt-1 text-3xl font-semibold md:text-4xl">{c.title}</h2>
                  <p className="mt-3 leading-relaxed text-ink-700">{c.description}</p>
                  <ul className="mt-5 grid gap-2 border-t border-forest/15 pt-5 sm:grid-cols-2">
                    {c.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-[15px] font-semibold text-ink-700">
                        <span className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-md text-forest-950 ${tone(c.slug).solid}`}>
                          <Check className="h-3 w-3" strokeWidth={4} />
                        </span>
                        {f}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 font-display text-lg font-semibold text-forest">{c.price}</div>
                  <div className="mt-4 flex flex-wrap gap-2.5">
                    <Link to={`/service/${c.slug}`} className="btn btn-ink btn-sm" onClick={() => track('cta_click', { location: `services_${c.slug}` })}>
                      Learn More <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </article>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>

    {/* PROCESS */}
    <section className="border-y border-forest/15 bg-forest-50 py-16 md:py-24">
      <div className="wrap">
        <SectionHeading
          title={<>Our <span className="marker">Proven Process</span></>}
          sub="A systematic approach to digital marketing success that has generated millions in revenue for our clients."
        />
        <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PROCESS.map(({ step, title, description, Icon }, i) => (
            <li key={step}>
              <AnimatedSection delay={(i % 3) * 0.08} className="h-full">
                <div className={`h-full rounded-2xl border border-forest bg-white p-6 shadow-[5px_5px_0_0_#163b45]`}>
                  <div className="flex items-center justify-between">
                    <span className={`grid h-12 w-12 place-items-center rounded-xl border border-forest text-forest ${TONES[toneName(SERVICES[i].slug)].soft}`}><Icon className="h-6 w-6" /></span>
                    <span className="font-display text-5xl font-semibold leading-none text-forest/30">{step}</span>
                  </div>
                  <h3 className="mt-4 text-xl font-semibold">{title}</h3>
                  <p className="mt-2 leading-relaxed text-ink-700">{description}</p>
                </div>
              </AnimatedSection>
            </li>
          ))}
        </ol>
      </div>
    </section>

    {/* WHY CHOOSE */}
    <section className="section">
      <div className="wrap grid items-center gap-12 lg:grid-cols-2">
        <div>
          <SectionHeading
            center={false}
            title={<>Why Choose <span className="marker">Appvorix?</span></>}
            sub="Clear KPIs, transparent reporting, and growth experiments that compound your success."
            className="!mb-8"
          />
          <ul className="grid gap-3 sm:grid-cols-3">
            {WHY_STATS.map(({ Icon, n, l }) => (
              <li key={l} className="rounded-xl border border-forest/20 bg-white p-4 text-center">
                <Icon className="mx-auto h-6 w-6 text-forest-500" />
                <div className="mt-2 font-display text-3xl font-semibold text-forest">{n}</div>
                <div className="text-sm font-semibold text-ink-700">{l}</div>
              </li>
            ))}
          </ul>
          <ul className="mt-6 space-y-3">
            {WHY.map(({ Icon, title, desc }, i) => (
              <li key={title}>
                <AnimatedSection delay={i * 0.08} className="flex items-start gap-4 rounded-xl border border-forest/15 bg-white p-4">
                  <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-full ${['bg-tangerine-mid', 'bg-teal-mid', 'bg-lime-mid'][i]} text-forest-950`}><Icon className="h-5 w-5" /></span>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-ink">{title}</h3>
                    <p className="text-ink-700">{desc}</p>
                  </div>
                </AnimatedSection>
              </li>
            ))}
          </ul>
        </div>
        <PhoneMockup initialTab="ads" />
      </div>
    </section>

    <CTASection
      heading="Ready to Scale Your Revenue?"
      sub="Get a free growth audit and discover how to 3x your digital marketing ROI in 90 days."
      primary={{ to: '/contact', label: 'Get Free Growth Audit' }}
      secondary={{ to: '/quote', label: 'Get Custom Quote' }}
      onPrimaryClick={() => track('cta_click', { location: 'services_bottom_cta' })}
    />
  </>
)

export default Services
