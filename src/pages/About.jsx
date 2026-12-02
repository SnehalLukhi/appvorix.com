
import { Award, BarChart3, Brain, CheckCircle, DollarSign, Eye, Rocket, Search, Shield, Sparkles, Target, TrendingUp, Zap } from 'lucide-react'
import AnimatedSection from '../components/AnimatedSection'
import AdBanner from '../components/AdBanner'
import CTASection from '../components/CTASection'
import Photo from '../components/Photo'
import Testimonials from '../components/Testimonials'
import { PageHero, SectionHeading } from '../components/Section'
import { IlloTeam } from '../components/Illustrations'
import { TONES } from '../data/services'
import { track } from '../utils/tracking'

const VALUES = [
  { Icon: Target, tone: 'tangerine', title: 'Performance-Driven', description: 'We focus on measurable results and ROI-driven strategies that deliver real business value' },
  { Icon: Brain, tone: 'teal', title: 'Data Intelligence', description: 'We leverage advanced analytics and AI to make informed decisions and optimize campaigns' },
  { Icon: Zap, tone: 'ochre', title: 'Innovation First', description: 'We embrace cutting-edge technologies and creative solutions to stay ahead of the curve' },
  { Icon: Shield, tone: 'lime', title: 'Transparency', description: 'We maintain complete transparency in our processes, reporting, and client relationships' },
]

const TEAM = [
  {
    name: 'Sarah Johnson',
    role: 'CEO & Founder',
    expertise: 'Digital Strategy & Growth',
    image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=300&h=300&fit=crop',
    description: '15+ years in digital marketing, former Google Ads strategist',
  },
  {
    name: 'Michael Chen',
    role: 'CTO',
    expertise: 'Technical Innovation',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop',
    description: 'Expert in marketing automation and analytics platforms',
  },
  {
    name: 'Emily Rodriguez',
    role: 'Head of Growth',
    expertise: 'Performance Marketing',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop',
    description: 'Specialized in paid media and conversion optimization',
  },
]

const SKILLS = [
  { Icon: Search, tone: 'tangerine', title: 'Search Marketing', desc: 'SEO specialists and Google Ads experts who drive qualified traffic and maximize conversion rates.' },
  { Icon: BarChart3, tone: 'teal', title: 'Analytics & CRO', desc: 'Data analysts and conversion optimization experts who turn insights into revenue growth.' },
  { Icon: Rocket, tone: 'lime', title: 'Growth Strategy', desc: 'Strategic thinkers who develop scalable marketing systems and revenue optimization strategies.' },
]

const ACHIEVEMENTS = [
  { Icon: DollarSign, title: '$50M+ Revenue Generated', description: 'For our clients through strategic digital marketing campaigns' },
  { Icon: BarChart3, title: '500% Average ROAS', description: 'Across all paid media campaigns we manage' },
  { Icon: TrendingUp, title: '300% Growth Rate', description: 'Average client revenue increase within first year' },
  { Icon: Award, title: 'Industry Recognition', description: 'Certified Google, Meta, and LinkedIn marketing partners' },
]

const STATS = [
  { n: '5+', l: 'Years Experience' },
  { n: '500+', l: 'Campaigns Managed' },
  { n: '150+', l: 'Happy Clients' },
  { n: '24/7', l: 'Support' },
]

const TESTIMONIALS = [
  {
    name: 'Alex Morgan',
    company: 'FinTech Co.',
    role: 'Founder',
    content: 'Appvorix accelerated our launch and improved conversions by 35%. Their data-driven approach transformed our marketing ROI.',
    rating: 5,
  },
  {
    name: 'Sarah Williams',
    company: 'E-commerce Solutions',
    role: 'CMO',
    content: 'The team delivered exceptional results across all channels. Our revenue increased by 300% within the first year.',
    rating: 5,
  },
  {
    name: 'David Chen',
    company: 'SaaS Startup',
    role: 'CEO',
    content: 'Outstanding expertise in digital marketing. They built a scalable growth system that continues to drive results.',
    rating: 5,
  },
]

const About = () => (
  <>
    <PageHero
      kicker={<><Sparkles className="h-4 w-4 text-tangerine" /> About Our Mission</>}
      tone="ochre"
      title={<>About <span className="marker">Appvorix</span></>}
      sub="We're the digital marketing and revenue growth experts who turn traffic into profit. Our data-driven approach and innovative strategies help businesses scale faster than ever."
      visual={<IlloTeam className="mx-auto w-full max-w-lg" />}
    />

    {/* WHO WE ARE */}
    <section className="section">
      <div className="wrap grid items-start gap-10 lg:grid-cols-2">
        <AnimatedSection>
          <span className="kicker mb-4">Our Story</span>
          <h2 className="text-3xl font-semibold leading-tight sm:text-4xl md:text-5xl">Who We Are</h2>
          <div className="mt-6 space-y-5 text-lg leading-relaxed text-ink-700">
            <p>
              Appvorix is a performance-driven digital marketing agency specializing in revenue growth, conversion optimization, and scalable marketing systems. Founded in 2019, we&apos;ve evolved from a small startup to a trusted growth partner for businesses worldwide.
            </p>
            <p>
              Our team of certified digital marketing experts, data analysts, and growth strategists work together to deliver measurable results that drive business growth and maximize ROI across all digital channels.
            </p>
          </div>
          <ul className="mt-8 grid grid-cols-2 gap-4 border-t border-forest/20 pt-6 sm:grid-cols-4">
            {STATS.map((s) => (
              <li key={s.l}>
                <div className="font-display text-3xl font-semibold text-forest">{s.n}</div>
                <div className="text-sm font-semibold text-ink-500">{s.l}</div>
              </li>
            ))}
          </ul>
        </AnimatedSection>
        <AnimatedSection delay={0.1} direction="left">
          <div className="relative">
            <div className="overflow-hidden rounded-2xl border border-forest shadow-tab">
              <Photo
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&h=400&fit=crop"
                fallback="https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=600&h=400&fit=crop"
                alt="Our Digital Marketing Team"
                className="aspect-[3/2] w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-5 left-4 flex items-center gap-3 rounded-xl border border-forest bg-white px-4 py-3 shadow-[4px_4px_0_0_#163b45]">
              <TrendingUp className="h-6 w-6 text-forest-500" />
              <div>
                <div className="font-display text-xl font-semibold leading-none text-forest">500% ROAS</div>
                <div className="text-xs font-semibold text-ink-500">Average</div>
              </div>
            </div>
            <div className="absolute right-2 -top-5 flex items-center gap-3 rounded-xl border border-forest bg-lime px-4 py-3 shadow-[4px_4px_0_0_#163b45]">
              <DollarSign className="h-6 w-6 text-forest-950" />
              <div>
                <div className="font-display text-xl font-semibold leading-none text-forest-950">$50M+</div>
                <div className="text-xs font-semibold text-forest-900">Revenue Generated</div>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>

    {/* VALUES */}
    <section className="border-y border-forest/15 bg-white py-16 md:py-24">
      <div className="wrap">
        <SectionHeading
          title={<>Our Core <span className="marker">Values</span></>}
          sub="These values guide everything we do and shape our company culture in the digital marketing space."
        />
        <AnimatedSection className="mb-10">
          <AdBanner
            title="Partner Offer"
            image="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1200&h=300&fit=crop"
            to="/offer"
            onClick={() => track('ad_click', { location: 'about_top_ad' })}
          />
        </AnimatedSection>
        <div className="grid gap-5 md:grid-cols-2">
          {VALUES.map(({ Icon, tone, title, description }, i) => (
            <AnimatedSection key={title} delay={(i % 2) * 0.08}>
              <div className="pop-card flex h-full items-start gap-5 p-6 sm:p-8">
                <span className={`grid h-14 w-14 shrink-0 place-items-center rounded-full ${TONES[tone].soft} ${TONES[tone].text}`}><Icon className="h-7 w-7" /></span>
                <div>
                  <h3 className="text-xl font-semibold">{title}</h3>
                  <p className="mt-2 leading-relaxed text-ink-700">{description}</p>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>

    {/* MISSION & VISION */}
    <section className="section">
      <div className="wrap grid gap-6 md:grid-cols-2">
        <AnimatedSection className="h-full">
          <div className="h-full rounded-2xl border border-forest bg-teal-soft p-7 shadow-tab sm:p-10">
            <span className="grid h-14 w-14 place-items-center rounded-2xl bg-white text-forest ring-1 ring-forest/20"><Target className="h-7 w-7" /></span>
            <h2 className="mt-5 text-3xl font-semibold">Our Mission</h2>
            <p className="mt-3 text-lg leading-relaxed text-ink-700">
              To empower businesses through data-driven digital marketing strategies that drive measurable growth, enhance conversion rates, and create sustainable revenue streams that scale with their success.
            </p>
          </div>
        </AnimatedSection>
        <AnimatedSection delay={0.1} className="h-full">
          <div className="h-full rounded-2xl border border-forest bg-lime p-7 shadow-tab sm:p-10">
            <span className="grid h-14 w-14 place-items-center rounded-2xl bg-white text-forest ring-1 ring-forest/20"><Eye className="h-7 w-7" /></span>
            <h2 className="mt-5 text-3xl font-semibold">Our Vision</h2>
            <p className="mt-3 text-lg leading-relaxed text-forest-900">
              To be the leading digital marketing and monetization partner, recognized globally for our innovative approach, exceptional ROI delivery, and commitment to transforming businesses into revenue-generating powerhouses.
            </p>
          </div>
        </AnimatedSection>
      </div>
    </section>

    {/* TEAM */}
    <section className="border-y border-forest/15 bg-forest-50 py-16 md:py-24">
      <div className="wrap">
        <SectionHeading
          title={<>Meet Our <span className="marker">Expert Team</span></>}
          sub="Our diverse team of certified digital marketing experts brings together years of experience, cutting-edge knowledge, and passion for driving measurable results."
        />
        <div className="grid gap-6 md:grid-cols-3">
          {TEAM.map((m, i) => (
            <AnimatedSection key={m.name} delay={i * 0.08} className="h-full">
              <div className="pop-card h-full p-7 text-center">
                <div className="relative mx-auto h-32 w-32">
                  <Photo
                    src={m.image}
                    fallback="https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=300&h=300&fit=crop"
                    alt={m.name}
                    className="h-full w-full rounded-full border-2 border-forest object-cover"
                  />
                  <span className="absolute -bottom-1 -right-1 grid h-8 w-8 place-items-center rounded-full border border-forest bg-lime text-forest-950"><CheckCircle className="h-4 w-4" /></span>
                </div>
                <h3 className="mt-5 text-xl font-semibold">{m.name}</h3>
                <div className="mt-1 font-display font-semibold text-forest-500">{m.role}</div>
                <div className="text-sm font-bold text-ink-500">{m.expertise}</div>
                <p className="mt-3 leading-relaxed text-ink-700">{m.description}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {SKILLS.map(({ Icon, tone, title, desc }, i) => (
            <AnimatedSection key={title} delay={i * 0.08} className="h-full">
              <div className={`h-full rounded-2xl border border-forest p-6 ${TONES[tone].soft}`}>
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-white text-forest ring-1 ring-forest/20"><Icon className="h-6 w-6" /></span>
                <h3 className="mt-4 text-xl font-semibold">{title}</h3>
                <p className="mt-2 leading-relaxed text-ink-700">{desc}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>

    {/* ACHIEVEMENTS */}
    <section className="section">
      <div className="wrap">
        <SectionHeading
          title={<>Our <span className="marker">Achievements</span></>}
          sub="Real results that speak to our expertise and commitment to client success."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ACHIEVEMENTS.map(({ Icon, title, description }, i) => (
            <AnimatedSection key={title} delay={i * 0.07} className="h-full">
              <div className="h-full border-t-2 border-forest pt-5">
                <span className="grid h-12 w-12 place-items-center rounded-xl border border-forest bg-lime text-forest-950"><Icon className="h-6 w-6" /></span>
                <h3 className="mt-4 text-xl font-semibold">{title}</h3>
                <p className="mt-2 leading-relaxed text-ink-700">{description}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>

    <Testimonials items={TESTIMONIALS} />

    <div className="pt-16 md:pt-24">
      <CTASection
        heading="Ready to Scale Your Business?"
        sub="Get a free growth audit and discover how to 3x your digital marketing ROI in 90 days."
        primary={{ to: '/contact', label: 'Get Free Audit' }}
        secondary={{ to: '/service', label: 'View Services' }}
        onPrimaryClick={() => track('cta_click', { location: 'about_bottom_cta' })}
      />
    </div>
  </>
)

export default About
