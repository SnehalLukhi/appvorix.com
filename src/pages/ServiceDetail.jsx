import { Link, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  Check,
  FileText,
  FlaskConical,
  LineChart,
  Link2,
  Mail,
  Megaphone,
  Puzzle,
  Rocket,
  Search,
  Shield,
  Target,
  TrendingUp,
  Users,
  Wallet,
} from 'lucide-react'
import AnimatedSection from '../components/AnimatedSection'
import CTASection from '../components/CTASection'
import PhoneMockup from '../components/PhoneMockup'
import Photo from '../components/Photo'
import { PageHero, SectionHeading } from '../components/Section'
import { ServiceIllo } from '../components/Illustrations'
import { DETAILS, SERVICES, SERVICE_CARDS, TONES, getService } from '../data/services'
import { track } from '../utils/tracking'
import NotFound from './NotFound'

const ICONS = { Search, Megaphone, FileText, Mail, Puzzle, Rocket, BarChart3, Link2, Shield, FlaskConical, LineChart, Users, Target, TrendingUp, Wallet }

const IconBadge = ({ name, tone }) => {
  const Cmp = ICONS[name]
  if (!Cmp) return null
  return (
    <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-forest text-forest ${TONES[tone].soft}`}>
      <Cmp className="h-6 w-6" />
    </span>
  )
}

const Bullets = ({ items, tone }) => (
  <ul className="mt-5 space-y-2.5">
    {items.map((b) => (
      <li key={b} className="flex items-start gap-2.5 text-[15px] font-bold text-ink-700">
        <span className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-md text-forest-950 ${TONES[tone].solid}`}>
          <Check className="h-3 w-3" strokeWidth={4} />
        </span>
        {b}
      </li>
    ))}
  </ul>
)

const gridFor = (n) => (n % 3 === 0 ? 'lg:grid-cols-3' : n === 4 ? 'lg:grid-cols-4' : n === 2 ? 'lg:grid-cols-2' : 'lg:grid-cols-3')

const Block = ({ block, tone, index }) => {
  const alt = index % 2 === 1 ? 'bg-white' : ''
  const wrap = (children) => (
    <section className={`py-16 md:py-24 ${alt}`}>
      <div className="wrap">{children}</div>
    </section>
  )

  if (block.type === 'cards') {
    return wrap(
      <>
        <SectionHeading title={block.heading} sub={block.sub} />
        <div className={`grid gap-6 md:grid-cols-2 ${gridFor(block.cards.length)}`}>
          {block.cards.map((c, i) => (
            <AnimatedSection key={c.title} delay={(i % 3) * 0.07}>
              <div className="pop-card h-full p-7">
                <IconBadge name={c.icon} tone={tone} />
                <h3 className="mt-4 text-xl font-semibold">{c.title}</h3>
                <p className="mt-2 leading-relaxed text-ink-700">{c.desc}</p>
                <Bullets items={c.bullets} tone={tone} />
              </div>
            </AnimatedSection>
          ))}
        </div>
      </>,
    )
  }

  if (block.type === 'overview') {
    return wrap(
      <div className="grid gap-5 md:grid-cols-3">
        {block.cards.map((c, i) => (
          <AnimatedSection key={c.title} delay={i * 0.07} className="h-full">
            <div className={`h-full rounded-2xl border border-forest p-6 shadow-[5px_5px_0_0_#163b45] ${TONES[tone].soft}`}>
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-white text-forest ring-1 ring-forest/20">
                {(() => { const Cmp = ICONS[c.icon]; return Cmp ? <Cmp className="h-6 w-6" /> : null })()}
              </span>
              <h3 className="mt-4 text-xl font-semibold">{c.title}</h3>
              <p className="mt-2 leading-relaxed text-ink-700">{c.desc}</p>
            </div>
          </AnimatedSection>
        ))}
      </div>,
    )
  }

  if (block.type === 'bulletCards') {
    return wrap(
      <>
        <SectionHeading title={block.heading} sub={block.sub} />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {block.items.map((c, i) => (
            <AnimatedSection key={c.title} delay={(i % 3) * 0.07}>
              <div className="pop-card h-full p-6">
                <h3 className="text-xl font-semibold">{c.title}</h3>
                <Bullets items={c.bullets} tone={tone} />
              </div>
            </AnimatedSection>
          ))}
        </div>
      </>,
    )
  }

  if (block.type === 'imgCards') {
    return wrap(
      <>
        <SectionHeading title={block.heading} sub={block.sub} />
        <div className={`grid gap-6 md:grid-cols-2 ${block.wide ? 'lg:grid-cols-3' : 'lg:grid-cols-4'}`}>
          {block.items.map((c, i) => (
            <AnimatedSection key={c.title} delay={(i % 3) * 0.07}>
              <div className="pop-card flex h-full flex-col overflow-hidden">
                <Photo src={c.img} alt={c.title} fallback={block.fallback} className="h-40 w-full border-b border-forest object-cover" />
                <div className="flex-1 p-6">
                  <h3 className="text-xl font-semibold">{c.title}</h3>
                  <Bullets items={c.bullets} tone={tone} />
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </>,
    )
  }

  if (block.type === 'engine') {
    return wrap(
      <div className="grid gap-6 md:grid-cols-3">
        {block.items.map((c, i) => (
          <AnimatedSection key={c.title} delay={i * 0.08} className="h-full">
            <div className="pop-card flex h-full flex-col overflow-hidden">
              <Photo src={c.img} alt={c.title} className="h-44 w-full border-b border-forest object-cover" />
              <div className="p-6">
                <div className="flex items-center gap-3">
                  <span className={`grid h-9 w-9 place-items-center rounded-lg border border-forest font-display text-sm font-semibold text-forest-950 ${TONES[tone].mid}`}>{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="text-2xl font-semibold">{c.title}</h3>
                </div>
                <p className="mt-3 leading-relaxed text-ink-700">{c.text}</p>
              </div>
            </div>
          </AnimatedSection>
        ))}
      </div>,
    )
  }

  if (block.type === 'info') {
    return wrap(
      <>
        <SectionHeading title={block.heading} sub={block.sub} />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {block.items.map((h, i) => (
            <AnimatedSection key={h.t} delay={i * 0.07}>
              <div className="h-full border-t-2 border-forest pt-5">
                <span className="font-display text-6xl font-semibold leading-none text-forest/25">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-4 text-xl font-semibold">{h.t}</h3>
                <p className="mt-2 leading-relaxed text-ink-700">{h.d}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </>,
    )
  }

  return null
}

// Services that only exist as cards on the original Home / Services pages (no dedicated detail copy).
const CardOnlyDetail = ({ s, card }) => {
  const tone = TONES[s.tone]
  const others = SERVICES.filter((x) => x.slug !== s.slug)
  return (
    <>
      <PageHero
        kicker={<><Link to="/service" className="inline-flex items-center gap-1.5 hover:underline"><ArrowLeft className="h-4 w-4" /> Our Services</Link></>}
        tone={s.tone}
        title={s.title}
        sub={card.description}
        visual={<PhoneMockup key={s.slug} initialTab={s.phoneTab} />}
      >
        <Link to="/contact" onClick={() => track('cta_click', { location: `detail_${s.slug}_contact` })} className="btn btn-primary">
          Get Started <ArrowRight className="h-5 w-5" />
        </Link>
        <Link to="/service" className="btn btn-white">See Services</Link>
      </PageHero>

      <section className="pb-16 md:pb-24">
        <div className="wrap grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <AnimatedSection>
            <div className="pop-card p-7 sm:p-9">
              <ul className="grid gap-3 sm:grid-cols-2">
                {card.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-[15px] font-bold text-ink-700">
                    <span className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-md text-forest-950 ${tone.solid}`}>
                      <Check className="h-3 w-3" strokeWidth={4} />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
              <div className="mt-6 border-t border-forest/15 pt-5 font-display text-xl font-semibold text-forest">{card.price}</div>
            </div>
          </AnimatedSection>
          <AnimatedSection delay={0.1} direction="left">
            <div className={`rounded-2xl border border-forest p-6 shadow-tab sm:p-10 ${tone.soft}`}>
              <ServiceIllo name={s.illo} className="mx-auto w-full max-w-sm animate-float-slow" />
            </div>
          </AnimatedSection>
        </div>
      </section>

      <section className="border-t border-forest/15 bg-white py-16 md:py-24">
        <div className="wrap">
          <SectionHeading title="Our Services" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {others.slice(0, 3).map((o) => (
              <Link key={o.slug} to={`/service/${o.slug}`} className="pop-card group flex items-center gap-4 p-5">
                <span className={`grid h-16 w-16 shrink-0 place-items-center overflow-hidden rounded-2xl ${TONES[o.tone].soft}`}>
                  <ServiceIllo name={o.illo} className="h-16 w-16 scale-125" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-display text-lg font-semibold leading-tight text-ink">{o.title}</span>
                  <span className="mt-0.5 block truncate text-sm text-ink-500">{o.short}</span>
                </span>
                <ArrowRight className="h-5 w-5 shrink-0 text-ink-500 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTASection onPrimaryClick={() => track('cta_click', { location: `detail_${s.slug}_bottom` })} />
    </>
  )
}

const ServiceDetail = () => {
  const { slug } = useParams()
  const s = getService(slug)
  if (!s) return <NotFound title="Service not found" action={{ to: '/service', label: 'Back to Services' }} />

  const d = DETAILS[s.slug]
  if (!d) return <CardOnlyDetail s={s} card={SERVICE_CARDS.find((c) => c.slug === s.slug)} />

  const tone = TONES[s.tone]
  const closing = d.closing

  return (
    <>
      <PageHero
        kicker={<><Link to="/service" className="inline-flex items-center gap-1.5 hover:underline"><ArrowLeft className="h-4 w-4" /> {d.kicker}</Link></>}
        tone={s.tone}
        title={d.title}
        sub={d.sub}
        visual={<PhoneMockup key={s.slug} initialTab={s.phoneTab} />}
      >
        {d.cta && (
          <Link to={d.cta.to} onClick={() => track('cta_click', { location: `detail_${s.slug}_quote` })} className="btn btn-primary">
            {d.cta.label} <ArrowRight className="h-5 w-5" />
          </Link>
        )}
      </PageHero>

      {/* INTRO */}
      {(d.intro || d.image) && (
        <section className="pb-16 md:pb-24">
          <div className="wrap grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
            <AnimatedSection className="space-y-5 text-lg leading-relaxed text-ink-700">
              {(d.intro || []).map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </AnimatedSection>
            <AnimatedSection delay={0.1} direction="left">
              <div className={`overflow-hidden rounded-2xl border border-forest shadow-tab ${tone.soft}`}>
                {d.image ? (
                  <Photo src={d.image.src} alt={d.image.alt} fallback={d.image.fallback} className="aspect-[4/3] w-full object-cover" />
                ) : (
                  <ServiceIllo name={s.illo} className="mx-auto w-full max-w-sm animate-float-slow p-6" />
                )}
              </div>
            </AnimatedSection>
          </div>
        </section>
      )}

      {d.blocks.map((b, i) => (
        <Block key={`${b.type}-${b.heading || i}`} block={b} tone={s.tone} index={i} />
      ))}

      {closing && (
        <CTASection
          heading={closing.heading}
          sub={closing.text}
          primary={{ to: closing.to, label: closing.label }}
          secondary={{ to: '/service', label: 'See Services' }}
          onPrimaryClick={() => track('cta_click', { location: `detail_${s.slug}_bottom` })}
        />
      )}
      {!closing && <CTASection onPrimaryClick={() => track('cta_click', { location: `detail_${s.slug}_bottom` })} />}
    </>
  )
}

export default ServiceDetail
