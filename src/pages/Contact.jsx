import { Clock, ExternalLink, Mail, MessageCircle, Zap } from 'lucide-react'
import AnimatedSection from '../components/AnimatedSection'
import Accordion from '../components/Accordion'
import { DemoForm } from '../components/Form'
import { PageHero, SectionHeading } from '../components/Section'
import { IlloMail } from '../components/Illustrations'
import { CONTACT } from '../data/services'

const SERVICE_OPTIONS = [
  'Web Development',
  'Mobile App Development',
  'Game Development',
  'UI/UX Design',
  'Custom Software',
  'Cloud Solutions',
  'Cybersecurity',
  'Digital Transformation',
]

const FIELDS = [
  { name: 'name', label: 'Name', required: true, half: true, placeholder: 'Your full name', autoComplete: 'name' },
  { name: 'email', label: 'Email', type: 'email', required: true, half: true, placeholder: 'info@appvorix.com', autoComplete: 'email' },
  { name: 'phone', label: 'Phone', type: 'tel', half: true, autoComplete: 'tel' },
  { name: 'company', label: 'Company', half: true, placeholder: 'Your company name' },
  { name: 'service', label: 'Service Interested In', type: 'select', placeholder: 'Select a service', options: SERVICE_OPTIONS },
  { name: 'message', label: 'Message', type: 'textarea', required: true, rows: 5, placeholder: 'Tell us about your project...' },
]

const FAQ = [
  { q: 'How long does a typical project take?', a: 'Project timelines vary depending on complexity and scope. Simple websites typically take 2-4 weeks, while complex applications can take 3-6 months. We provide detailed timelines during the planning phase.' },
  { q: 'Do you provide ongoing support?', a: 'Yes, we offer comprehensive maintenance and support packages to keep your solution running smoothly and up-to-date with the latest technologies.' },
  { q: 'What technologies do you use?', a: 'We use modern, industry-standard technologies including React, Node.js, Python, AWS, and more. We choose the best technology stack for each specific project.' },
]

const Contact = () => (
  <>
    <PageHero
      kicker={<><MessageCircle className="h-4 w-4 text-tangerine" /> Let&apos;s talk</>}
      tone="teal"
      title="Contact Us"
      sub="Ready to start your next project? We'd love to hear from you. Send us a message and we'll respond as soon as possible."
      visual={<IlloMail className="mx-auto w-full max-w-sm animate-float-slow" />}
    />

    <section className="pb-16 md:pb-24">
      <div className="wrap grid items-start gap-10 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="space-y-5">
          {[
            { Icon: Mail, tone: 'bg-tangerine-soft text-tangerine-deep', title: 'Email', body: <a href={`mailto:${CONTACT.email}`} className="break-all font-bold text-ink hover:text-tangerine-deep">{CONTACT.email}</a>, note: 'Send us an email anytime' },
            { Icon: Clock, tone: 'bg-lime-soft text-lime-deep', title: 'Business Hours', body: <span className="font-bold text-ink">{CONTACT.hours.map((l) => <span key={l} className="block">{l}</span>)}</span>, note: "We're here to help" },
          ].map(({ Icon, tone, title, body, note }, i) => (
            <AnimatedSection key={title} delay={i * 0.08}>
              <div className="pop-card flex items-start gap-4 p-5 sm:p-6">
                <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-2xl ${tone}`}><Icon className="h-6 w-6" /></span>
                <div className="min-w-0">
                  <h2 className="font-display text-lg font-semibold">{title}</h2>
                  <div className="mt-1 leading-relaxed">{body}</div>
                  <p className="mt-1 text-sm text-ink-500">{note}</p>
                </div>
              </div>
            </AnimatedSection>
          ))}

          <AnimatedSection delay={0.25}>
            <h2 className="mb-3 font-display text-2xl font-semibold">Find Us</h2>
            <div className="overflow-hidden rounded-4xl bg-white p-2 shadow-soft">
              <div className="relative h-56 w-full overflow-hidden rounded-3xl">
                <iframe
                  title="Map"
                  src="https://www.google.com/maps?ll=51.5074,-0.1278&z=15&output=embed"
                  className="h-full w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                {/* General map view - no business address or marker shown. Opens Google Maps with no predefined location. */}
                <a
                  href="https://www.google.com/maps"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[13px] font-semibold text-forest shadow-tab transition-colors hover:bg-lime-soft"
                >
                  Open in Maps
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.1}>
            <div className="rounded-2xl border border-forest bg-ochre-soft p-5 shadow-tab sm:p-6">
              <h3 className="flex items-center gap-2 font-display text-lg font-semibold"><Zap className="h-5 w-5" /> Quick Response</h3>
              <p className="mt-1 text-ink-700">We typically respond to all inquiries within 24 hours. For urgent matters, please email us directly.</p>
              <h3 className="mt-4 font-display text-lg font-semibold">Free Consultation</h3>
              <p className="mt-1 text-ink-700">Schedule a free 30-minute consultation to discuss your project requirements and get expert advice.</p>
            </div>
          </AnimatedSection>
        </div>

        <AnimatedSection delay={0.1} direction="left">
          <h2 className="mb-4 font-display text-3xl font-semibold">Send Us a Message</h2>
          <DemoForm
            fields={FIELDS}
            submitLabel="Send Message"
            eventName="contact_submit"
            successTitle="Thank you for your message!"
            successText="Your details passed validation. In a live version this is where your message would land with our team."
          />
        </AnimatedSection>
      </div>
    </section>

    <section className="border-y border-forest/15 bg-white py-16 md:py-24">
      <div className="wrap max-w-4xl">
        <SectionHeading title="Frequently Asked Questions" />
        <Accordion items={FAQ} />
      </div>
    </section>
  </>
)

export default Contact
