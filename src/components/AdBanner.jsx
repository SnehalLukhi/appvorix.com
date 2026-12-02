import { ArrowUpRight, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import Photo from './Photo'

// Sponsored banner (original "Ad space" strip), styled as a ruled card with a photo header.
const AdBanner = ({ title = 'Sponsored', image, to = '/offer', label = 'Learn More', onClick }) => (
  <div className="overflow-hidden rounded-2xl border border-forest bg-white shadow-tab">
    {image && (
      <Link to={to} onClick={onClick} tabIndex={-1} aria-hidden="true">
        <Photo src={image} alt="" className="h-32 w-full object-cover" />
      </Link>
    )}
    <div className="flex items-center justify-between gap-4 p-4 sm:px-6">
      <div>
        <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide text-ink-500">
          <Sparkles className="h-3 w-3 text-forest-500" /> {title}
        </div>
        <div className="text-sm text-ink-700">Ad space - 300x250</div>
      </div>
      <Link to={to} onClick={onClick} className="inline-flex items-center gap-1.5 font-display text-sm font-semibold text-forest hover:underline">
        {label}
        <ArrowUpRight className="h-4 w-4" />
      </Link>
    </div>
  </div>
)

export default AdBanner
