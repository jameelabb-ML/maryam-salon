import { useState } from 'react'

/**
 * SmartImage renders a photo, but if the source ever fails to load (broken
 * link, offline CDN, etc.) it swaps to an on-brand gradient + swatch mark
 * instead of the browser's broken-image icon.
 */
export default function SmartImage({ src, alt, className = '', style, loading = 'lazy', ...rest }) {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex items-center justify-center bg-gradient-to-br from-charcoal-soft via-charcoal to-charcoal-deep ${className}`}
        style={style}
      >
        <div className="flex items-center -space-x-1">
          <span className="h-3 w-3 rounded-full bg-champagne-deep ring-2 ring-charcoal" />
          <span className="h-3 w-3 rounded-full bg-champagne ring-2 ring-charcoal" />
          <span className="h-3 w-3 rounded-full bg-champagne-light ring-2 ring-charcoal" />
        </div>
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      className={className}
      style={style}
      onError={() => setFailed(true)}
      {...rest}
    />
  )
}
