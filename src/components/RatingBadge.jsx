export default function RatingBadge({ rating, count, dark = false }) {
  const full = Math.floor(rating)
  const hasHalf = rating - full >= 0.5

  return (
    <div
      className={`inline-flex items-center gap-2.5 rounded-full border px-4 py-2 ${
        dark ? 'border-pearl/15 bg-pearl/5' : 'border-charcoal/10 bg-alabaster'
      }`}
    >
      <span className="flex items-center gap-0.5 text-champagne">
        {Array.from({ length: 5 }).map((_, i) => (
          <span key={i} className="text-sm leading-none">
            {i < full ? '★' : i === full && hasHalf ? '★' : '☆'}
          </span>
        ))}
      </span>
      <span className={`font-body text-xs font-semibold ${dark ? 'text-pearl' : 'text-charcoal'}`}>
        {rating.toFixed(1)}
      </span>
      <span className={`font-body text-xs ${dark ? 'text-pearl/50' : 'text-charcoal/50'}`}>
        ({count} Reviews)
      </span>
    </div>
  )
}
