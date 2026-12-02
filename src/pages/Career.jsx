import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, BarChart3, Briefcase, CheckCircle, Clock, Cloud, GraduationCap, LineChart, MapPin, MousePointerClick, Megaphone, Rocket, ShieldCheck, Trophy, X } from 'lucide-react'
import AnimatedSection from '../components/AnimatedSection'
import CTASection from '../components/CTASection'
import { DemoForm } from '../components/Form'
import { PageHero, SectionHeading } from '../components/Section'
import { IlloJobs } from '../components/Illustrations'
import { TONES } from '../data/services'
import { track } from '../utils/tracking'

const ROLES = [
  {
    title: 'Performance Marketing Manager (Paid Media)',
    department: 'Growth Marketing',
    location: 'Remote / Hybrid',
    type: 'Full-time',
    experience: '4-6 years',
    Icon: Megaphone,
    tone: 'tangerine',
    description: 'Own ROAS-driven campaigns across Google, Meta, and LinkedIn. You will manage budgets, build experiments, and scale winners to hit CAC/LTV targets.',
    requirements: ['Hands-on with Google Ads, Facebook Ads, and LinkedIn Ads', 'Deep understanding of attribution and pixel/server-side tracking', 'Strong command of A/B testing and creative iteration', 'Proven track record managing 6-7 figure monthly budgets'],
  },
  {
    title: 'SEO & Content Lead',
    department: 'Organic Growth',
    location: 'Remote',
    type: 'Full-time',
    experience: '4+ years',
    Icon: BarChart3,
    tone: 'teal',
    description: 'Lead our SEO strategy: technical audits, topical maps, briefs, and content velocity to capture high-intent traffic and monetize via funnels.',
    requirements: ['Technical SEO (Core Web Vitals, schema, internal linking)', 'Editorial strategy and content operations', 'Experience with Ahrefs/Semrush/Search Console', 'Results improving rankings and organic conversions'],
  },
  {
    title: 'CRO/Analytics Specialist',
    department: 'Conversion & Monetisation',
    location: 'Remote',
    type: 'Full-time',
    experience: '3-5 years',
    Icon: LineChart,
    tone: 'ochre',
    description: 'Increase revenue per visitor using experimentation. You will design hypotheses, implement tests, and quantify uplift end-to-end.',
    requirements: ['GA4, GTM, Looker/Data Studio proficiency', 'Experiment design with Optimizely/VWO/Google Optimize alternatives', 'SQL or spreadsheet modeling skills', 'Comfort collaborating with design and engineering'],
  },
  {
    title: 'Affiliate Partnerships Manager',
    department: 'Monetisation',
    location: 'Remote',
    type: 'Full-time',
    experience: '3+ years',
    Icon: MousePointerClick,
    tone: 'lime',
    description: 'Build and manage affiliate programs. Source partners, negotiate terms, and optimize EPC/CR with creative and landing page improvements.',
    requirements: ['Experience with affiliate networks and tracking platforms', 'Strong partner management and negotiation skills', 'Understanding of funnels and payout structures', 'Copy/creative feedback for higher CTR/CVR'],
  },
  {
    title: 'MarTech Engineer (Tracking/Automation)',
    department: 'Engineering',
    location: 'Remote',
    type: 'Full-time',
    experience: '3-5 years',
    Icon: Cloud,
    tone: 'moss',
    description: 'Own analytics and automation: server-side tagging, ETL to warehouse, and marketing data pipelines to enable precise attribution.',
    requirements: ['GTM server-side/Segment/RudderStack experience', 'Event schemas and data modelling', 'APIs, webhooks, and automation tools (Zapier/Make)', 'Privacy compliance and data governance awareness'],
  },
]

const BENEFITS = [
  { Icon: Trophy, tone: 'lime', title: 'Performance Bonuses', text: 'Revenue-share and KPI bonuses for real impact' },
  { Icon: GraduationCap, tone: 'teal', title: 'Learning Budget', text: 'Courses, tools, and conferences covered' },
  { Icon: ShieldCheck, tone: 'moss', title: 'Remote-first Culture', text: 'Flexible hours and async collaboration' },
  { Icon: Rocket, tone: 'tangerine', title: 'High-growth Environment', text: 'Ship fast, measure, and scale winners' },
]

const HIRING = [
  { title: 'Application', text: 'Share your resume, portfolio, and impact highlights' },
  { title: 'Initial Review', text: "We assess experience and outcomes you've driven" },
  { title: 'Interview', text: 'Skills chat and a short practical exercise' },
  { title: 'Decision', text: 'Offer with clear KPIs and growth path' },
]

const quickFields = (role) => [
  { name: 'position', label: 'Position', readOnly: true, default: role },
  { name: 'fullName', label: 'Full Name', required: true, half: true, placeholder: 'Your full name', autoComplete: 'name' },
  { name: 'email', label: 'Email', type: 'email', required: true, half: true, placeholder: 'you@example.com', autoComplete: 'email' },
  { name: 'phone', label: 'Phone', type: 'tel', required: true, placeholder: 'Your phone number', autoComplete: 'tel' },
  { name: 'message', label: 'Message', type: 'textarea', required: true, rows: 4, placeholder: "Tell us why you're a great fit" },
]

const ApplyModal = ({ role, onClose }) => {
  const closeRef = useRef(null)
  useEffect(() => {
    closeRef.current?.focus()
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [onClose])

  return (
    <motion.div
      className="fixed inset-0 z-[60] flex items-end justify-center bg-ink/60 p-3 backdrop-blur-sm sm:items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={`Apply for ${role}`}
        initial={{ y: 40, scale: 0.96 }}
        animate={{ y: 0, scale: 1 }}
        exit={{ y: 40, scale: 0.96 }}
        transition={{ type: 'spring', stiffness: 360, damping: 28 }}
        className="max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-forest bg-sand p-4 sm:p-6"
      >
        <div className="mb-4 flex items-start justify-between gap-3 px-2 pt-2">
          <div>
            <h2 className="text-xl font-semibold leading-tight sm:text-2xl">Apply for {role}</h2>
            <p className="mt-1 text-sm font-bold text-ink-500">Fill in all required fields to submit your application</p>
          </div>
          <button ref={closeRef} type="button" onClick={onClose} aria-label="Close" className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white text-ink shadow-soft transition-transform hover:rotate-90">
            <X className="h-5 w-5" />
          </button>
        </div>
        <DemoForm
          fields={quickFields(role)}
          submitLabel="Submit Application"
          eventName="apply_quick_submit"
          successTitle="Application looks good!"
          successText="Your details passed validation. A full application with a resume is available from the role card."
          cancelLabel="Cancel"
          onCancel={onClose}
        />
      </motion.div>
    </motion.div>
  )
}

const Career = () => {
  const navigate = useNavigate()
  const [role, setRole] = useState(null)

  const quick = (title) => {
    track('apply_modal_open', { role: title })
    setRole(title)
  }
  const full = (title) => {
    track('apply_full_click', { role: title })
    navigate('/career/apply', { state: { role: title } })
  }

  return (
    <>
      <PageHero
        kicker={<><Briefcase className="h-4 w-4 text-tangerine" /> We&apos;re hiring</>}
        tone="lime"
        title={<>Join Our <span className="marker">Growth &amp; Monetisation</span> Team</>}
        sub="Help brands acquire users, increase conversions, and scale revenue through paid media, SEO, CRO, and partnerships."
        visual={<IlloJobs className="mx-auto w-full max-w-md animate-float-slow" />}
      >
        <a href="#roles" className="btn btn-primary">Open Roles <ArrowRight className="h-5 w-5" /></a>
      </PageHero>

      <section className="pb-16 md:pb-24">
        <div className="wrap">
          <SectionHeading
            title="Why Work at Appvorix?"
            sub="Own outcomes, not tickets. We reward experiments that move the needle on revenue and customer lifetime value."
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {BENEFITS.map(({ Icon, tone, title, text }, i) => (
              <AnimatedSection key={title} delay={i * 0.07}>
                <div className={`pop-card h-full p-6 ${TONES[tone].soft}`}>
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white text-ink shadow-soft"><Icon className="h-6 w-6" /></span>
                  <h3 className="mt-4 text-xl font-semibold">{title}</h3>
                  <p className="mt-2 leading-relaxed text-ink-700">{text}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <section id="roles" className="scroll-mt-28 border-y border-forest/15 bg-white py-16 md:py-24">
        <div className="wrap">
          <SectionHeading title="Open Roles" sub="We hire builders who think in experiments, unit economics, and growth loops." />
          <div className="grid gap-6 lg:grid-cols-2">
            {ROLES.map((r, i) => (
              <AnimatedSection key={r.title} delay={(i % 2) * 0.08}>
                <article className="pop-card flex h-full flex-col p-6 sm:p-8">
                  <div className="flex items-start gap-4">
                    <span className={`grid h-14 w-14 shrink-0 place-items-center rounded-2xl ${TONES[r.tone].soft} ${TONES[r.tone].text}`}>
                      <r.Icon className="h-7 w-7" />
                    </span>
                    <div>
                      <h3 className="text-xl font-semibold leading-snug">{r.title}</h3>
                      <p className="mt-1 text-sm font-bold text-ink-500">{r.department}</p>
                    </div>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2 text-xs font-extrabold text-ink">
                    <span className="inline-flex items-center gap-1 rounded-md border border-forest/15 bg-white px-3 py-1.5"><MapPin className="h-3.5 w-3.5" />{r.location}</span>
                    <span className="inline-flex items-center gap-1 rounded-md border border-forest/15 bg-white px-3 py-1.5"><Briefcase className="h-3.5 w-3.5" />{r.type}</span>
                    <span className="inline-flex items-center gap-1 rounded-md border border-forest/15 bg-white px-3 py-1.5"><Clock className="h-3.5 w-3.5" />{r.experience}</span>
                  </div>
                  <p className="mt-4 leading-relaxed text-ink-700">{r.description}</p>
                  <h4 className="mt-4 font-display text-base font-semibold">Requirements:</h4>
                  <ul className="mt-2 flex-1 space-y-1.5 text-[15px] text-ink-700">
                    {r.requirements.map((q) => (
                      <li key={q} className="flex items-start gap-2.5">
                        <CheckCircle className={`mt-0.5 h-4 w-4 shrink-0 ${TONES[r.tone].text}`} />
                        {q}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 flex flex-wrap gap-2.5">
                    <button type="button" onClick={() => quick(r.title)} className="btn btn-primary btn-sm">Quick Apply</button>
                    <button type="button" onClick={() => full(r.title)} className="btn btn-white btn-sm">Full Application</button>
                  </div>
                </article>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <SectionHeading title="Our Hiring Process" sub="Simple, transparent, and fast. Here's how we collaborate from the first chat to joining." />
          <ol className="grid gap-5 md:grid-cols-4">
            {HIRING.map((h, i) => (
              <li key={h.title}>
                <AnimatedSection delay={i * 0.08} className="h-full">
                  <div className="pop-card h-full p-6">
                    <span className="grid h-12 w-12 place-items-center rounded-full bg-ochre font-display text-xl font-semibold text-white">{i + 1}</span>
                    <h3 className="mt-4 text-xl font-semibold">{h.title}</h3>
                    <p className="mt-2 leading-relaxed text-ink-700">{h.text}</p>
                  </div>
                </AnimatedSection>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CTASection
        heading="Don't see your role?"
        sub="Send your resume and portfolio. We'll reach out when there's a fit."
        onPrimaryClick={() => track('cta_click', { location: 'career_bottom_cta' })}
      />

      <AnimatePresence>{role && <ApplyModal role={role} onClose={() => setRole(null)} />}</AnimatePresence>
    </>
  )
}

export default Career
