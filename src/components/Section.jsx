import AnimatedSection from './AnimatedSection'

// Section heading: big left-aligned type; when there is a sub line it sits to the right on wide screens.
export const SectionHeading = ({ kicker, title, sub, center = true, className = '' }) => {
  const split = center !== false && sub
  return (
    <AnimatedSection className={`mb-10 md:mb-14 ${split ? 'grid gap-5 lg:grid-cols-[1.35fr_0.65fr] lg:items-end lg:gap-14' : 'max-w-3xl'} ${className}`}>
      <div>
        {kicker && <span className="kicker mb-5">{kicker}</span>}
        <h2 className="text-3xl font-semibold leading-[1.05] sm:text-4xl md:text-5xl">{title}</h2>
      </div>
      {sub && <p className={`text-lg leading-relaxed text-ink-700 ${split ? 'lg:pb-1' : 'mt-4'}`}>{sub}</p>}
    </AnimatedSection>
  )
}

const PANEL = {
  tangerine: 'bg-tangerine-soft',
  teal: 'bg-teal-soft',
  moss: 'bg-moss-soft',
  lime: 'bg-lime-soft',
  ochre: 'bg-ochre-soft',
  sun: 'bg-ochre-soft',
  sky: 'bg-teal-soft',
  mint: 'bg-lime-soft',
  lilac: 'bg-moss-soft',
  coral: 'bg-tangerine-soft',
}

// Shared page hero: warm sand, ruled like a spec sheet, oversized type, visual in an offset-tab frame.
export const PageHero = ({ kicker, title, sub, children, visual, tone = 'sun' }) => (
  <section className="relative overflow-hidden border-b border-forest/15 pb-12 pt-10 md:pb-20 md:pt-16">
    <div className="grid-lines absolute inset-0" aria-hidden="true" />
    <div className="absolute inset-y-0 left-0 hidden w-2 bg-forest md:block" aria-hidden="true" />
    <div className={`wrap relative grid items-center gap-10 ${visual ? 'lg:grid-cols-[1.2fr_0.8fr]' : ''}`}>
      <AnimatedSection>
        {kicker && <span className="kicker mb-6">{kicker}</span>}
        <h1 className="text-[2.5rem] font-semibold leading-[1.02] sm:text-6xl md:text-7xl">{title}</h1>
        {sub && <p className="mt-6 max-w-2xl border-l-4 border-lime pl-4 text-lg leading-relaxed text-ink-700 md:text-xl">{sub}</p>}
        {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
      </AnimatedSection>
      {visual && (
        <AnimatedSection delay={0.15} direction="left" className="mx-auto w-full max-w-md lg:max-w-none">
          <div className={`rounded-2xl border border-forest p-5 shadow-tab sm:p-8 ${PANEL[tone] || 'bg-lime-soft'}`}>{visual}</div>
        </AnimatedSection>
      )}
    </div>
  </section>
)
