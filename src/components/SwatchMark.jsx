/**
 * SwatchMark is the studio's signature motif: a small strip of graduated
 * color chips, echoing the strand-test swatches at the heart of every
 * appointment. Used as a masthead marker instead of generic numbering.
 */
export default function SwatchMark({ label, dark = false, className = '' }) {
  const chips = ['bg-champagne-deep', 'bg-champagne', 'bg-champagne-light']

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <div className="flex items-center -space-x-1">
        {chips.map((chip, i) => (
          <span
            key={i}
            className={`h-2.5 w-2.5 rounded-full ring-2 ${chip} ${
              dark ? 'ring-charcoal' : 'ring-pearl'
            }`}
            style={{ zIndex: chips.length - i }}
          />
        ))}
      </div>
      {label && (
        <span
          className={`font-body text-[11px] font-semibold uppercase tracking-widest2 ${
            dark ? 'text-champagne-light' : 'text-champagne-deep'
          }`}
        >
          {label}
        </span>
      )}
    </div>
  )
}
