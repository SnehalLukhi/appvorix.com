import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import {
  ArrowRight,
  Award,
  Clock,
  DollarSign,
  Download,
  Heart,
  MessageCircle,
  MousePointer,
  Search,
  Shield,
  Sparkles,
  Target,
  Wallet,
} from 'lucide-react'
import AnimatedSection from '../components/AnimatedSection'
import PhoneMockup from '../components/PhoneMockup'
import CTASection from '../components/CTASection'
import AdBanner from '../components/AdBanner'
import Photo from '../components/Photo'
import Testimonials from '../components/Testimonials'
import { SectionHeading } from '../components/Section'
import { AppTile, Sparkline } from '../components/Illustrations'
import { SERVICES, TONES } from '../data/services'
import { track } from '../utils/tracking'

const TESTIMONIALS = [
  {
    name: 'Sarah Johnson',
    company: 'TechStart Inc.',
    role: 'CEO',
    content: 'Appvorix transformed our digital presence. Their team delivered an exceptional web application that exceeded our expectations.',
    rating: 5,
  },
  {
    name: 'Michael Chen',
    company: 'E-commerce Solutions',
    role: 'CTO',
    content: "Outstanding mobile app development. The team's expertise and attention to detail made all the difference.",
    rating: 5,
  },
  {
    name: 'Emily Rodriguez',
    company: 'Creative Agency',
    role: 'Creative Director',
    content: 'Professional, reliable, and innovative. Appvorix helped us achieve our digital transformation goals.',
    rating: 5,
  },
]

const STATS = [
  { number: '5x', label: 'Avg. ROAS on Paid' },
  { number: '+210%', label: 'Organic Traffic YoY' },
  { number: '+32%', label: 'CVR Uplift from CRO' },
  { number: '24/7', label: 'Monitoring & Support' },
]

const TRUST = [
  { Icon: Shield, label: 'GDPR Compliant' },
  { Icon: Award, label: 'Certified Experts' },
  { Icon: Clock, label: '24/7 Support' },
]

const WHY = [
  { Icon: Award, tone: 'teal', title: 'Expert Team', text: 'Our certified digital marketing experts bring years of experience and proven strategies to every project, ensuring maximum ROI.' },
  { Icon: Clock, tone: 'lime', title: 'Fast Results', text: 'We understand the importance of speed in digital marketing. Our optimized processes deliver measurable results within 30 days.' },
  { Icon: MessageCircle, tone: 'tangerine', title: '24/7 Support', text: 'Our dedicated support team is always available to help you optimize campaigns, troubleshoot issues, and maximize performance.' },
]

const STEPS = [
  { n: '01', title: 'Audit & Analysis', text: 'Comprehensive analysis of your current digital presence, competitors, and growth opportunities.', tone: 'tangerine' },
  { n: '02', title: 'Strategy Development', text: 'Custom growth strategy tailored to your business goals, target audience, and market position.', tone: 'teal' },
  { n: '03', title: 'Implementation', text: 'Rapid deployment of campaigns across all channels with continuous optimization and testing.', tone: 'ochre' },
  { n: '04', title: 'Scale & Optimize', text: 'Continuous monitoring, optimization, and scaling to maximize ROI and sustainable growth.', tone: 'moss' },
]

const ENGINE = [
  { Icon: Target, title: 'Paid Media', text: 'ROAS-driven campaigns on Google, Meta and LinkedIn with continuous creative testing.', image: 'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=300&h=200&fit=crop' },
  { Icon: Search, title: 'SEO Growth', text: 'Technical fixes, topical maps and content velocity to capture high-intent demand.', image: 'https://images.unsplash.com/photo-1553484771-371a605b060b?w=300&h=200&fit=crop' },
  { Icon: MousePointer, title: 'CRO & Experimentation', text: 'A/B tests, funnel analysis and UX improvements for higher conversion rates.', image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=300&h=200&fit=crop' },
  { Icon: DollarSign, title: 'Affiliate Monetisation', text: 'Partner sourcing, payout optimization and tracking to add incremental revenue.', image: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?w=300&h=200&fit=crop' },
]

const fmt = (n) => n.toLocaleString('en-US', { maximumFractionDigits: 0 })

const Slider = ({ id, label, value, onChange, min, max, step, display }) => (
  <div>
    <div className="mb-2 flex items-baseline justify-between gap-3">
      <label htmlFor={id} className="font-display text-base font-semibold text-forest-900">{label}</label>
      <output htmlFor={id} className="rounded-md border border-forest/25 bg-white px-3 py-1 font-display text-sm font-semibold text-forest-900">{display}</output>
    </div>
    <input
      id={id}
      type="range"
      min={min}
      max={max}
      step={step}
      value={value}
      onChange={(e) => onChange(Number(e.target.value))}
      className="h-2 w-full cursor-pointer appearance-none rounded-sm bg-forest-200 accent-forest"
    />
  </div>
)

const Playground = () => {
  const [dau, setDau] = useState(20000)
  const [views, setViews] = useState(4)
  const [ecpm, setEcpm] = useState(6)
  const daily = (dau * views * ecpm) / 1000
  const mon = SERVICES.find((s) => s.slug === 'monetisation')
  return (
    <section className="section">
      <div className="wrap">
        <div className="grid items-stretch gap-0 overflow-hidden rounded-2xl border border-forest lg:grid-cols-[0.9fr_1.1fr]">
          <AnimatedSection direction="right" className="h-full">
            <div className="icons-on-forest relative h-full bg-forest p-7 text-white sm:p-10 lg:p-12">
              <div className="text-sm font-semibold uppercase tracking-[0.14em] text-forest-200">Rough revenue, per day</div>
              <motion.div
                key={Math.round(daily)}
                initial={{ y: 8, opacity: 0.5 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 400, damping: 24 }}
                className="mt-2 break-words font-display text-6xl font-semibold leading-none text-lime sm:text-7xl"
              >
                ${fmt(daily)}
              </motion.div>
              <div className="mt-8 text-sm font-semibold uppercase tracking-[0.14em] text-forest-200">Over 30 days</div>
              <div className="font-display text-3xl font-semibold sm:text-4xl">${fmt(daily * 30)}</div>
              <div className="mt-8 h-3 overflow-hidden rounded-sm bg-white/15">
                <motion.div
                  className="h-full bg-lime"
                  animate={{ width: `${Math.min(100, (daily / 25000) * 100)}%` }}
                  transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                />
              </div>
              <p className="mt-8 rounded-lg border border-white/20 bg-forest-950/50 p-4 text-sm leading-relaxed text-forest-100">
                Back-of-envelope maths: users x views x eCPM / 1,000. It is an illustration, not a forecast. Real earnings depend on fill rate, regions, formats, seasonality and much more.
              </p>
            </div>
          </AnimatedSection>
          <AnimatedSection delay={0.1} direction="left" className="h-full">
            <div className="h-full bg-white p-7 sm:p-10 lg:p-12">
              <span className="kicker mb-4"><Wallet className="h-4 w-4" /> {mon.title}</span>
              <h2 className="text-3xl font-semibold leading-[1.05] sm:text-4xl">{mon.short}</h2>
              <ul className="mt-5 flex flex-wrap gap-2">
                {mon.features.map((f) => (
                  <li key={f} className={`rounded-md px-2.5 py-1 text-xs font-semibold text-forest-900 ${TONES.lime.soft}`}>{f}</li>
                ))}
              </ul>
              <Link to="/service/monetisation" className="mt-5 inline-flex items-center gap-1.5 font-display font-semibold text-forest hover:underline">
                Learn More <ArrowRight className="h-4 w-4" />
              </Link>
              <div className="mt-8 space-y-6">
                <Slider id="dau" label="Daily active users" value={dau} onChange={setDau} min={1000} max={200000} step={1000} display={fmt(dau)} />
                <Slider id="views" label="Ad views per user, per day" value={views} onChange={setViews} min={1} max={12} step={1} display={views} />
                <Slider id="ecpm" label="eCPM (revenue per 1,000 views)" value={ecpm} onChange={setEcpm} min={1} max={20} step={0.5} display={`$${ecpm.toFixed(2)}`} />
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}

// Sticky-scroll process: the heading and a big step counter stay put while the steps scroll past.
const Process = () => {
  const [active, setActive] = useState(0)
  return (
    <section className="border-y border-forest/15 bg-white py-16 md:py-24">
      <div className="wrap grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            center={false}
            title={<>Our <span className="marker">Proven Process</span></>}
            sub="A systematic approach to digital marketing success that has generated millions in revenue for our clients."
            className="!mb-8"
          />
          <div className="hidden items-end gap-5 lg:flex" aria-hidden="true">
            <div className="font-display text-[9rem] font-semibold leading-[0.8] text-forest">{STEPS[active].n}</div>
            <div className="flex flex-1 flex-col gap-2 pb-2">
              {STEPS.map((s, i) => (
                <span key={s.n} className={`h-1.5 rounded-sm transition-all duration-500 ${i <= active ? 'bg-forest' : 'bg-forest/15'}`} style={{ width: i === active ? '100%' : '55%' }} />
              ))}
            </div>
          </div>
        </div>
        <ol>
          {STEPS.map((s, i) => (
            <motion.li
              key={s.n}
              onViewportEnter={() => setActive(i)}
              viewport={{ margin: '-45% 0px -45% 0px' }}
              className="border-t border-forest/20 py-8 last:border-b md:py-12"
            >
              <AnimatedSection className="flex gap-5 md:gap-8">
                <span className={`grid h-14 w-14 shrink-0 place-items-center rounded-xl border border-forest font-display text-xl font-semibold text-forest-950 shadow-[4px_4px_0_0_#163b45] ${TONES[s.tone].mid}`}>{s.n}</span>
                <div>
                  <h3 className="text-2xl font-semibold md:text-3xl">{s.title}</h3>
                  <p className="mt-2 max-w-md text-lg leading-relaxed text-ink-700">{s.text}</p>
                </div>
              </AnimatedSection>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}

const Home = () => {
  const reduce = useReducedMotion()
  const card = 'absolute z-20 flex items-center gap-3 rounded-xl border border-forest bg-white px-3 py-2.5 shadow-[4px_4px_0_0_#163b45]'
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-forest/15 pb-16 pt-10 md:pb-24 md:pt-16">
        <div className="grid-lines absolute inset-0" aria-hidden="true" />
        <div className="wrap relative grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr]">
          <AnimatedSection>
            <span className="kicker mb-7">
              <Sparkles className="h-4 w-4" /> Digital Marketing &amp; Revenue Growth Experts
            </span>
            <h1 className="text-[2.9rem] font-semibold leading-[0.98] sm:text-7xl xl:text-[5.2rem]">
              Scale <span className="marker">Revenue</span> With Performance Marketing
            </h1>
            <p className="mt-8 max-w-xl border-l-4 border-forest pl-5 text-lg leading-relaxed text-ink-700 md:text-xl">
              Search Arbitrage, Social Media, Digital Marketing and Monetisation - executed by experts, measured daily, and optimized for ROAS, CPA and LTV.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link to="/contact" onClick={() => track('cta_click', { location: 'home_hero_primary' })} className="btn btn-primary">
                Get Free Growth Audit <ArrowRight className="h-5 w-5" />
              </Link>
              <Link to="/service" className="btn btn-white">Explore Services</Link>
            </div>
            <ul className="mt-10 grid max-w-xl grid-cols-2 gap-x-6 gap-y-5 border-t border-forest/20 pt-6 sm:grid-cols-4">
              {STATS.map((st) => (
                <li key={st.label}>
                  <div className="font-display text-2xl font-semibold text-forest md:text-3xl">{st.number}</div>
                  <div className="mt-1 text-xs font-semibold text-ink-500">{st.label}</div>
                </li>
              ))}
            </ul>
          </AnimatedSection>

          {/* Layered app-growth composition */}
          <AnimatedSection delay={0.15} direction="left" className="relative mx-auto w-full max-w-[430px] py-6">
            <div className="absolute inset-x-3 bottom-2 top-10 -rotate-3 rounded-3xl border border-forest bg-lime" aria-hidden="true" />
            <div className="icons-on-lime absolute inset-x-3 bottom-2 top-10 -rotate-3 rounded-3xl" aria-hidden="true" />
            {/* back phone, static decoration */}
            <div className="absolute -left-2 top-24 hidden h-72 w-40 -rotate-12 rounded-[1.8rem] border border-forest bg-forest-950 p-2 shadow-phone sm:block" aria-hidden="true">
              <div className="grid h-full grid-cols-2 content-start gap-2 rounded-[1.4rem] bg-forest p-2.5 pt-6">
                <AppTile className="h-12" fill="#3b82a0" stroke="#3b82a0" />
                <AppTile className="h-12" fill="#2f7491" stroke="#2f7491" />
                <AppTile className="h-12" fill="#ffffff" stroke="#ffffff" />
                <AppTile className="h-12" fill="#2f7490" stroke="#2f7490" />
                <AppTile className="h-12" fill="#3b82a0" stroke="#3b82a0" />
                <AppTile className="h-12" fill="#3b82a0" stroke="#3b82a0" />
              </div>
            </div>
            <motion.div
              className={`${card} -left-1 top-2 sm:-left-6 sm:top-8`}
              animate={reduce ? undefined : { y: [0, -8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            >
              <span className="grid h-9 w-9 place-items-center rounded-lg bg-teal-soft text-teal-deep"><Download className="h-4 w-4" /></span>
              <span>
                <span className="block font-display text-sm font-semibold leading-tight text-forest-900">New install!</span>
                <Sparkline className="mt-0.5 h-4 w-16" color="#3b82a0" />
              </span>
            </motion.div>
            <motion.div
              className={`${card} -right-1 top-[34%] sm:-right-8`}
              animate={reduce ? undefined : { y: [0, 8, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            >
              <span className="grid h-9 w-9 place-items-center rounded-lg bg-lime text-forest-950"><Wallet className="h-4 w-4" /></span>
              <span>
                <span className="block font-display text-sm font-semibold leading-tight text-forest-900">Ad revenue</span>
                <Sparkline className="mt-0.5 h-4 w-16" color="#2a6a85" d="M0 28C12 26 22 22 34 14S54 18 68 8 90 10 100 2" />
              </span>
            </motion.div>
            <motion.div
              className={`${card} bottom-[9.5rem] left-0 sm:-left-10 sm:bottom-24`}
              animate={reduce ? undefined : { y: [0, -6, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
            >
              <span className="grid h-9 w-9 place-items-center rounded-lg bg-tangerine-soft text-tangerine-deep"><Heart className="h-4 w-4 fill-current" /></span>
              <span className="font-display text-sm font-semibold text-forest-900">Day-1 return</span>
            </motion.div>
            <div className="relative z-10">
              <PhoneMockup initialTab="earnings" />
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* TICKER */}
      <div className="overflow-hidden border-b border-forest bg-forest py-4" aria-hidden="true">
        <div className="flex w-max animate-marquee gap-10 whitespace-nowrap font-display text-xl font-semibold text-white">
          {[0, 1].map((k) => (
            <div key={k} className="flex shrink-0 items-center gap-10">
              {SERVICES.map((sv, i) => (
                <span key={sv.slug} className="flex items-center gap-10">
                  {sv.title}
                  <AppTile className="h-5 w-5" fill={['#3b82a0', '#2f7491', '#ffffff', '#2f7490', '#3b82a0', '#3b82a0'][i]} stroke="transparent" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* TRUST STRIP */}
      <section className="border-b border-forest/15 bg-white" aria-label="Trust">
        <ul className="wrap flex flex-wrap items-center justify-center gap-x-10 gap-y-3 py-5 text-sm font-semibold text-forest-900">
          {TRUST.map(({ Icon, label }) => (
            <li key={label} className="flex items-center gap-2"><Icon className="h-4 w-4 text-forest-500" /> {label}</li>
          ))}
        </ul>
      </section>

      {/* SERVICES: numbered rows that reveal their picture on hover */}
      <section className="section">
        <div className="wrap">
          <SectionHeading
            kicker="What We Do"
            title={<>Complete <span className="marker">Growth Engine</span></>}
            sub="From traffic acquisition to revenue optimization - we build the complete digital marketing and monetization system that scales your business."
          />
          <AnimatedSection className="mb-10">
            <AdBanner
              title="Sponsored"
              image="https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=1200&h=300&fit=crop"
              to="/offer"
              onClick={() => track('ad_click', { location: 'home_top_ad' })}
            />
          </AnimatedSection>
          <ul className="border-t border-forest">
            {SERVICES.map((s, i) => (
              <li key={s.slug} className="border-b border-forest/30">
                <AnimatedSection delay={(i % 3) * 0.05}>
                  <Link
                    to={`/service/${s.slug}`}
                    className="group relative grid items-center gap-x-6 gap-y-3 overflow-hidden px-2 py-7 transition-colors duration-300 hover:bg-white md:grid-cols-[4.5rem_1.1fr_1fr_auto] md:px-4 md:py-9"
                  >
                    <span className="font-display text-2xl font-semibold text-forest/40 transition-colors group-hover:text-tangerine md:text-3xl">{String(i + 1).padStart(2, '0')}</span>
                    <div>
                      <h3 className="text-3xl font-semibold leading-none transition-transform duration-300 group-hover:translate-x-2 md:text-5xl">{s.title}</h3>
                      <ul className="mt-4 flex flex-wrap gap-2">
                        {s.features.map((c) => (
                          <li key={c} className={`rounded-md px-2.5 py-1 text-xs font-semibold text-forest-900 ${TONES[s.tone].soft}`}>{c}</li>
                        ))}
                      </ul>
                    </div>
                    <p className="max-w-md text-base leading-relaxed text-ink-700 md:pr-24 lg:pr-40">{s.short}</p>
                    <span className="inline-flex items-center gap-2 font-display font-semibold text-forest-900">
                      Learn More
                      <span className="grid h-10 w-10 place-items-center rounded-full border border-forest bg-white transition-all duration-300 group-hover:translate-x-1 group-hover:bg-lime">
                        <ArrowRight className="h-4 w-4" />
                      </span>
                    </span>
                    <Photo
                      src={s.image}
                      alt={s.title}
                      className="pointer-events-none absolute right-40 top-1/2 hidden h-40 w-52 -translate-y-1/2 translate-x-6 rotate-3 rounded-xl border border-forest object-cover opacity-0 shadow-tab transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100 lg:block xl:right-52"
                    />
                  </Link>
                </AnimatedSection>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* WHY: ruled list beside a sticky heading */}
      <section className="border-y border-forest/15 bg-white py-16 md:py-24">
        <div className="wrap grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              center={false}
              title={<>Why Choose <span className="marker">Appvorix?</span></>}
              sub="We combine technical expertise with creative vision to deliver exceptional results that drive real business growth."
              className="!mb-0"
            />
          </div>
          <div className="grid gap-x-8 sm:grid-cols-3">
            {WHY.map(({ Icon, tone, title, text }, i) => (
              <AnimatedSection key={title} delay={(i % 3) * 0.07}>
                <div className="h-full border-t border-forest py-7">
                  <div className="flex items-center justify-between">
                    <span className={`grid h-12 w-12 place-items-center rounded-xl border border-forest ${TONES[tone].soft} ${TONES[tone].text}`}>
                      <Icon className="h-6 w-6" />
                    </span>
                    <span className="font-display text-sm font-semibold text-forest/40">{String(i + 1).padStart(2, '0')}</span>
                  </div>
                  <h3 className="mt-5 text-2xl font-semibold">{title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-ink-700">{text}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <Process />

      {/* REVENUE ENGINE */}
      <section className="section">
        <div className="wrap">
          <SectionHeading
            title={<>Complete <span className="marker">Revenue Engine</span></>}
            sub="Our end-to-end system turns traffic into profit using paid media, SEO, CRO, affiliates and accurate analytics."
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {ENGINE.map(({ Icon, title, text, image }, i) => (
              <AnimatedSection key={title} delay={i * 0.07} className="h-full">
                <div className="pop-card flex h-full flex-col p-6">
                  <span className="grid h-12 w-12 place-items-center rounded-xl border border-forest bg-lime-soft text-forest"><Icon className="h-6 w-6" /></span>
                  <h3 className="mt-4 text-xl font-semibold">{title}</h3>
                  <p className="mt-2 flex-1 leading-relaxed text-ink-700">{text}</p>
                  <Photo src={image} alt={title} className="mt-5 h-28 w-full rounded-xl border border-forest/20 object-cover" />
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <Playground />

      {/* CLIENT SUCCESS STORIES */}
      <Testimonials items={TESTIMONIALS} />

      <div className="pt-16 md:pt-24">
        <CTASection
          heading="Ready to Scale Your Revenue?"
          sub="Get a free growth audit and discover how to 3x your digital marketing ROI in 90 days."
          primary={{ to: '/contact', label: 'Get Free Audit' }}
          secondary={{ to: '/service', label: 'View Services' }}
          onPrimaryClick={() => track('cta_click', { location: 'home_bottom_cta' })}
        />
      </div>
    </>
  )
}

export default Home
