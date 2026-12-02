import logoLight from '../assets/Appvorix_1.svg'
import logoOnWhite from '../assets/Appvorix_1_onwhite.svg'

// Official Appvorix logo, used as supplied. The source file has a lot of empty canvas around
// the artwork, so the image sits inside a clipping box matching the artwork's real bounds
// (x 94.2, y 664.6, 3700.9 x 919.9 of a 5349 x 2402 canvas). Proportions are preserved.
// The wordmark in the file is white; onWhite swaps in a copy with that wordmark in the
// brand's deep teal (#163B45) for light backgrounds.
const Logo = ({ className = 'h-8', onWhite = false }) => (
  <span
    role="img"
    aria-label="Appvorix"
    className={`relative block shrink-0 overflow-hidden ${className}`}
    style={{ aspectRatio: '3700.9 / 919.9' }}
  >
    <img
      src={onWhite ? logoOnWhite : logoLight}
      alt=""
      aria-hidden="true"
      draggable="false"
      className="absolute max-w-none select-none"
      style={{ width: '144.53%', left: '-2.545%', top: '-72.24%', height: 'auto' }}
    />
  </span>
)

export default Logo
