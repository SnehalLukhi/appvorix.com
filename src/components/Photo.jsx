import { useState } from 'react'

// Remote photo with a graceful fallback: tries `fallback` once, then collapses to a tinted block.
const Photo = ({ src, alt, fallback, className = '' }) => {
  const [url, setUrl] = useState(src)
  const [failed, setFailed] = useState(false)
  if (failed) return <div className={`bg-forest-100 ${className}`} role="img" aria-label={alt} />
  return (
    <img
      src={url}
      alt={alt}
      loading="lazy"
      decoding="async"
      className={className}
      onError={() => {
        if (fallback && url !== fallback) setUrl(fallback)
        else setFailed(true)
      }}
    />
  )
}

export default Photo
