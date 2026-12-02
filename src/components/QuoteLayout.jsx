import { Link } from 'react-router-dom'
import { ArrowRight, Check, Star } from 'lucide-react'
import AnimatedSection from './AnimatedSection'
import CTASection from './CTASection'
import { DemoForm } from './Form'
import { PageHero, SectionHeading } from './Section'
import { TONES } from '../data/services'

const FormBlock = ({ fields, eventName, submitLabel, successText, note }) => (
  <DemoForm
    fields={fields}
    submitLabel={submitLabel}
    eventName={eventName}
    successTitle="Your request looks great!"
    successText={successText || 'Every required answer checked out. In a live version, this is where the team would pick it up.'}
    note={note}
  />
)

const tones = ['tangerine', 'teal', 'moss', 'lime', 'ochre']

const Label = ({ children }) => (
  <h4 className="mt-5 font-display text-sm font-semibold uppercase tracking-[0.12em] text-forest-600">{children}</h4>
)

// Layout for the quote pages.
// Simple variant (included list + form side by side) or rich variant (stats, showcase, form, why-us, CTA).
const QuoteLayout = ({
  kicker, title, sub, tone, illo,
  included, includedHeading = "What's included",
  stats, showcase, formHeading, formSub, why, cta,
  fields, eventName, submitLabel, note, learnMore, successText,
}) => {
  const rich = Boolean(showcase)
  return (
    <>
      <PageHero kicker={kicker} title={title} sub={sub} tone={tone} visual={illo} />

      {stats && (
        <section className="pb-14 md:pb-20">
          <div className="wrap grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map(({ value, label, Icon }, i) => (
              <AnimatedSection key={label} delay={i * 0.06} className="h-full">
                <div className="pop-card h-full p-6 text-center">
                  <span className="mx-auto mb-3 grid h-11 w-11 place-items-center rounded-xl border border-forest bg-lime text-forest-950"><Icon className="h-5 w-5" /></span>
                  <div className="font-display text-5xl font-semibold leading-none text-forest">{value}</div>
                  <div className="mt-2 text-sm font-bold text-ink-700">{label}</div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </section>
      )}

      {rich && (
        <section className="border-y border-forest/15 bg-white py-16 md:py-24">
          <div className="wrap">
            <SectionHeading title={showcase.heading} sub={showcase.sub} />
            <div className="grid gap-6 md:grid-cols-2">
              {showcase.items.map((p, i) => (
                <AnimatedSection key={p.name} delay={(i % 2) * 0.07}>
                  <div className="pop-card h-full p-7">
                    <div className="flex items-start gap-4">
                      <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-forest text-forest ${TONES[tones[i % tones.length]].soft}`}>
                        <p.Icon className="h-6 w-6" />
                      </span>
                      <div>
                        <h3 className="text-xl font-semibold">{p.name}</h3>
                        <p className="mt-1 leading-relaxed text-ink-700">{p.description}</p>
                        {p.revenue && <span className="mt-3 inline-block rounded-md bg-lime px-3 py-1 text-sm font-bold text-forest-950">{p.revenue}</span>}
                      </div>
                    </div>
                    <Label>{showcase.featuresLabel}</Label>
                    <ul className="mt-3 space-y-2">
                      {p.features.map((f) => (
                        <li key={f} className="flex items-start gap-2.5 text-[15px] font-bold text-ink-700">
                          <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-md bg-lime text-forest-950"><Check className="h-3 w-3" strokeWidth={4} /></span>
                          {f}
                        </li>
                      ))}
                    </ul>
                    <Label>{showcase.benefitsLabel}</Label>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {p.benefits.map((b) => (
                        <span key={b} className="rounded-md bg-forest-100 px-3 py-1 text-xs font-bold text-forest-900">{b}</span>
                      ))}
                    </div>
                    {p.track && (
                      <>
                        <Label>{showcase.trackLabel}</Label>
                        <ul className="mt-3 space-y-1.5">
                          {p.track.map((t) => (
                            <li key={t} className="flex items-center gap-2 text-sm font-bold text-ink-700"><Star className="h-4 w-4 fill-current text-forest-500" />{t}</li>
                          ))}
                        </ul>
                      </>
                    )}
                  </div>
                </AnimatedSection>
              ))}
            </div>

            {showcase.framework && (
              <div className="mt-16">
                <SectionHeading title={showcase.framework.heading} sub={showcase.framework.sub} />
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                  {showcase.framework.items.map((s, i) => (
                    <AnimatedSection key={s.title} delay={i * 0.07} className="h-full">
                      <div className={`h-full rounded-2xl border border-forest p-6 shadow-[5px_5px_0_0_#163b45] ${TONES[tones[i % tones.length]].soft}`}>
                        <h3 className="text-xl font-semibold">{s.title}</h3>
                        <p className="mt-2 leading-relaxed text-ink-700">{s.description}</p>
                        <ul className="mt-4 space-y-2">
                          {s.features.map((f) => (
                            <li key={f} className="flex items-start gap-2.5 text-[15px] font-bold text-ink-700">
                              <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-md bg-white text-forest-950 ring-1 ring-forest/20"><Check className="h-3 w-3" strokeWidth={4} /></span>
                              {f}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </AnimatedSection>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      <section id="quote-form" className={rich ? 'py-16 md:py-24' : 'pb-16 md:pb-24'}>
        {rich ? (
          <div className="wrap max-w-3xl">
            <SectionHeading title={formHeading} sub={formSub} center={false} />
            <AnimatedSection delay={0.1}>
              <FormBlock fields={fields} eventName={eventName} submitLabel={submitLabel} successText={successText} note={note} />
            </AnimatedSection>
          </div>
        ) : (
          <div className="wrap grid items-start gap-8 lg:grid-cols-[0.8fr_1.2fr]">
            <AnimatedSection className="lg:sticky lg:top-28">
              <div className="rounded-2xl border border-forest/20 bg-white p-6 sm:p-8">
                <h2 className="text-2xl font-semibold">{includedHeading}</h2>
                <ul className="mt-5 space-y-3">
                  {included.map((i) => (
                    <li key={i} className="flex items-start gap-3 font-bold text-ink-700">
                      <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-md bg-lime text-forest-950">
                        <Check className="h-3.5 w-3.5" strokeWidth={4} />
                      </span>
                      {i}
                    </li>
                  ))}
                </ul>
                {learnMore && (
                  <Link to={learnMore.to} className="mt-6 inline-flex items-center gap-2 font-display font-semibold text-tangerine-deep hover:underline">
                    {learnMore.label} <ArrowRight className="h-4 w-4" />
                  </Link>
                )}
              </div>
            </AnimatedSection>
            <AnimatedSection delay={0.1} direction="left">
              <FormBlock fields={fields} eventName={eventName} submitLabel={submitLabel} successText={successText} note={note} />
            </AnimatedSection>
          </div>
        )}
      </section>

      {why && (
        <section className="border-y border-forest/15 bg-white py-16 md:py-24">
          <div className="wrap">
            <SectionHeading title={why.heading} sub={why.sub} />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {why.items.map(({ title, description, Icon }, i) => (
                <AnimatedSection key={title} delay={i * 0.07} className="h-full">
                  <div className="h-full border-t-2 border-forest pt-5">
                    <span className={`grid h-12 w-12 place-items-center rounded-xl border border-forest text-forest ${TONES[tones[i % tones.length]].soft}`}><Icon className="h-6 w-6" /></span>
                    <h3 className="mt-4 text-xl font-semibold">{title}</h3>
                    <p className="mt-2 leading-relaxed text-ink-700">{description}</p>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>
      )}

      {cta && (
        <div className="pt-16 md:pt-24">
          <CTASection heading={cta.heading} sub={cta.text} primary={cta.primary} secondary={cta.secondary} />
        </div>
      )}
    </>
  )
}

export default QuoteLayout
