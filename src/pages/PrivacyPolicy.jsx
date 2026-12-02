import { Mail, MapPin, ShieldCheck } from 'lucide-react'
import AnimatedSection from '../components/AnimatedSection'
import { PageHero } from '../components/Section'
import { IlloShield } from '../components/Illustrations'
import { CONTACT } from '../data/services'

const SECTIONS = [
  {
    id: 'collect',
    title: 'Information We Collect',
    body: [
      'At Appvorix, we collect information you provide directly to us (for example when you request a quote, subscribe, or contact support). This can include your name, company, email, phone, website URL, budget range and project details you share. We also collect certain data automatically such as device information, IP address, pages visited and interactions with our site.',
    ],
  },
  {
    id: 'use',
    title: 'How We Use Your Information',
    body: ['We use the information we collect to:'],
    list: [
      'Provide, maintain, and improve our services',
      'Process transactions and send related information',
      'Send technical notices, updates, and support messages',
      'Respond to your comments and questions',
      'Monitor and analyze trends and usage',
      'Run digital marketing campaigns (paid media, email) with your consent',
      'Measure conversions and attribute revenue to campaigns',
    ],
  },
  {
    id: 'sharing',
    title: 'Information Sharing',
    body: [
      'We do not sell, trade, or otherwise transfer your personal information to third parties without your consent, except as described in this policy. We may share your information in certain limited circumstances, such as with service providers who assist us in operating our website or conducting our business.',
    ],
  },
  {
    id: 'cookies',
    title: 'Cookies, Pixels and Analytics',
    body: [
      'We use cookies and similar technologies (including pixels and tags) to operate the site, remember preferences and understand performance. We also use analytics tools (e.g., Google Analytics 4) to measure usage, and advertising platforms (e.g., Google/Meta/LinkedIn) to run campaigns and measure conversions.',
    ],
    list: [
      'You can control cookies via your browser settings.',
      'We may use server-side tagging or third-party platforms for more accurate attribution.',
      'Data is aggregated and not used to identify you personally unless you submit forms.',
    ],
  },
  {
    id: 'affiliate',
    title: 'Affiliate Links and Monetisation',
    body: [
      'Some pages may contain affiliate links or promotional offers. If you click an affiliate link and make a purchase, we may receive a commission at no additional cost to you. We only recommend tools or services we believe can provide value.',
    ],
  },
  {
    id: 'security',
    title: 'Data Security',
    body: [
      'We implement appropriate security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the internet or electronic storage is 100% secure, so we cannot guarantee absolute security.',
    ],
  },
  {
    id: 'choices',
    title: 'Your Choices',
    body: ['You can opt-out of marketing communications at any time and request access, correction or deletion of your data, subject to applicable law.'],
  },
  {
    id: 'legal',
    title: 'Legal Basis',
    body: ['We process personal data based on consent, contract performance, legitimate interests and/or legal obligations, depending on the context.'],
  },
  {
    id: 'changes',
    title: 'Changes to This Policy',
    body: [
      'We may update this privacy policy from time to time. We will notify you of any changes by posting the new privacy policy on this page and updating the "Last updated" date.',
    ],
  },
]

const PrivacyPolicy = () => (
  <>
    <PageHero
      kicker={<><ShieldCheck className="h-4 w-4 text-tangerine" /> Privacy</>}
      tone="lime"
      title="Privacy Policy"
      sub={`Last updated: ${new Date().toLocaleDateString()}`}
      visual={<IlloShield className="mx-auto w-full max-w-xs animate-float-slow" />}
    />
    <section className="pb-16 md:pb-24">
      <div className="wrap grid items-start gap-8 lg:grid-cols-[0.35fr_1fr]">
        <nav aria-label="On this page" className="rounded-4xl bg-white p-5 shadow-soft lg:sticky lg:top-28">
          <div className="mb-3 font-display text-lg font-semibold text-ink">On this page</div>
          <ol className="space-y-1">
            {SECTIONS.map((s, i) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="flex gap-2 rounded-xl px-2 py-1.5 text-[15px] font-bold text-ink-700 transition-colors hover:bg-lime-soft hover:text-ink">
                  <span className="text-tangerine-deep">{i + 1}.</span> {s.title}
                </a>
              </li>
            ))}
            <li>
              <a href="#contact" className="flex gap-2 rounded-xl px-2 py-1.5 text-[15px] font-bold text-ink-700 transition-colors hover:bg-lime-soft hover:text-ink">
                <span className="text-tangerine-deep">{SECTIONS.length + 1}.</span> Contact Us
              </a>
            </li>
          </ol>
        </nav>

        <div className="space-y-5">
          {SECTIONS.map((s, i) => (
            <AnimatedSection key={s.id}>
              <section id={s.id} className="scroll-mt-28 rounded-4xl bg-white p-6 shadow-soft sm:p-8">
                <h2 className="text-2xl font-semibold">
                  <span className="mr-2 text-tangerine-deep">{i + 1}.</span>
                  {s.title}
                </h2>
                {s.body.map((p) => (
                  <p key={p.slice(0, 20)} className="mt-3 leading-relaxed text-ink-700">{p}</p>
                ))}
                {s.list && (
                  <ul className="mt-3 space-y-2">
                    {s.list.map((l) => (
                      <li key={l} className="flex items-start gap-3 text-ink-700">
                        <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-lime" />
                        {l}
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            </AnimatedSection>
          ))}
          <AnimatedSection>
            <section id="contact" className="scroll-mt-28 rounded-4xl border border-forest bg-lime-soft p-6 sm:p-8">
              <h2 className="text-2xl font-semibold">
                <span className="mr-2 text-tangerine-deep">{SECTIONS.length + 1}.</span>Contact Us
              </h2>
              <p className="mt-3 text-ink-700">If you have any questions about this privacy policy, please contact us at:</p>
              <div className="mt-4 space-y-3 font-bold text-ink">
                <a href={`mailto:${CONTACT.email}`} className="flex items-center gap-3 hover:text-tangerine-deep"><Mail className="h-5 w-5" /> <span><strong>Email:</strong> {CONTACT.email}</span></a>
                <div className="flex items-start gap-3"><MapPin className="mt-0.5 h-5 w-5 shrink-0" /> <span><strong>Address:</strong> {CONTACT.address.join(', ')}</span></div>
              </div>
            </section>
          </AnimatedSection>
        </div>
      </div>
    </section>
  </>
)

export default PrivacyPolicy
