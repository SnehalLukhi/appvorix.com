import { useState, useId } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Plus } from 'lucide-react'

const Item = ({ q, a, open, onToggle, id, n }) => (
  <div className={`border-t border-forest/20 transition-colors duration-300 last:border-b ${open ? 'bg-white' : ''}`}>
    <h3 className="m-0">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        aria-controls={`${id}-panel`}
        id={`${id}-button`}
        className="group flex w-full items-start gap-4 px-3 py-5 text-left md:gap-6 md:px-5 md:py-6"
      >
        <span className={`font-display text-3xl font-semibold leading-none transition-colors duration-300 md:text-5xl ${open ? 'text-tangerine' : 'text-forest/30 group-hover:text-forest'}`}>{String(n).padStart(2, '0')}</span>
        <span className="flex-1 pt-0.5 font-display text-lg font-semibold leading-snug text-forest-900 md:text-2xl">{q}</span>
        <motion.span
          animate={{ rotate: open ? 135 : 0 }}
          transition={{ type: 'spring', stiffness: 380, damping: 22 }}
          className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-forest ${open ? 'bg-lime text-forest-950' : 'bg-white text-forest'}`}
        >
          <Plus className="h-5 w-5" />
        </motion.span>
      </button>
    </h3>
    <AnimatePresence initial={false}>
      {open && (
        <motion.div
          id={`${id}-panel`}
          role="region"
          aria-labelledby={`${id}-button`}
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className="overflow-hidden"
        >
          <p className="px-3 pb-6 text-base leading-relaxed text-ink-700 md:pl-[5.5rem] md:pr-14 md:text-lg">{a}</p>
        </motion.div>
      )}
    </AnimatePresence>
  </div>
)

const Accordion = ({ items, defaultOpen = 0 }) => {
  const [openIndex, setOpenIndex] = useState(defaultOpen)
  const base = useId()
  return (
    <div>
      {items.map((it, i) => (
        <Item
          key={it.q}
          id={`${base}-${i}`}
          n={i + 1}
          q={it.q}
          a={it.a}
          open={openIndex === i}
          onToggle={() => setOpenIndex(openIndex === i ? -1 : i)}
        />
      ))}
    </div>
  )
}

export default Accordion
