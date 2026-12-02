import { Quote, Star } from 'lucide-react'
import AnimatedSection from './AnimatedSection'
import { SectionHeading } from './Section'

const TILT = ['md:-rotate-1', 'md:rotate-1', 'md:-rotate-1']

// "Client Love / What Clients Say" block, rendered as offset-shadow quote cards.
const Testimonials = ({ items = [] }) => {
  if (!items.length) return null
  return (
    <section className="border-y border-forest/15 bg-forest-50 py-16 md:py-24">
      <div className="wrap">
        <SectionHeading kicker="Client Love" title={<>What Clients <span className="marker">Say</span></>} />
        <div className="grid gap-6 md:grid-cols-3">
          {items.map((t, i) => (
            <AnimatedSection key={t.name} delay={i * 0.08} className="h-full">
              <figure className={`relative flex h-full flex-col rounded-2xl border border-forest bg-white p-7 shadow-tab ${TILT[i % 3]}`}>
                <Quote className="absolute right-6 top-6 h-8 w-8 text-forest/20" aria-hidden="true" />
                <div className="mb-4 flex gap-0.5" role="img" aria-label={`${t.rating || 5} out of 5 stars`}>
                  {[...Array(t.rating || 5)].map((_, idx) => (
                    <Star key={idx} className="h-4 w-4 fill-current text-forest-500" />
                  ))}
                </div>
                <blockquote className="flex-1 text-lg leading-relaxed text-ink-700">&ldquo;{t.content}&rdquo;</blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-forest/15 pt-4">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-forest font-display font-semibold text-white">{(t.name || '?').charAt(0)}</span>
                  <span>
                    <span className="block font-display text-base font-semibold text-forest-900">{t.name}</span>
                    <span className="block text-sm text-ink-500">{t.role}{t.company ? `, ${t.company}` : ''}</span>
                  </span>
                </figcaption>
              </figure>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials
