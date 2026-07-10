import Reveal from '../components/Reveal.jsx'
import SwatchMark from '../components/SwatchMark.jsx'
import RatingBadge from '../components/RatingBadge.jsx'
import { businessInfo, reviews } from '../data/salonData.js'

export default function Reviews() {
  return (
    <main className="bg-pearl pt-32">
      <section className="px-6 md:px-10">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <SwatchMark label="Client Stories" className="justify-center" />
          </Reveal>
          <Reveal delay={100}>
            <h1 className="mt-6 font-display text-4xl italic text-charcoal md:text-6xl">
              Loved by Karachi's colored-hair community
            </h1>
          </Reveal>
          <Reveal delay={200}>
            <div className="mt-6 flex justify-center">
              <RatingBadge rating={businessInfo.rating} count={businessInfo.reviewCount} />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="mt-16 px-6 pb-24 md:px-10">
        <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-3">
          {reviews.map((r, i) => (
            <Reveal
              key={r.name}
              delay={i * 130}
              className="flex flex-col justify-between rounded-2xl border border-charcoal/8 bg-alabaster p-8 transition-all duration-500 ease-editorial hover:-translate-y-1.5 hover:shadow-[0_20px_40px_-20px_rgba(26,29,32,0.25)]"
            >
              <div>
                <span className="flex gap-0.5 text-champagne">
                  {Array.from({ length: r.rating }).map((_, s) => (
                    <span key={s}>★</span>
                  ))}
                </span>
                <p className="mt-5 font-display text-xl italic leading-relaxed text-charcoal">
                  "{r.quote}"
                </p>
              </div>
              <div className="mt-8 flex items-center justify-between border-t border-charcoal/8 pt-5">
                <span className="font-body text-sm font-semibold text-charcoal">{r.name}</span>
                <span className="font-body text-[11px] uppercase tracking-widest2 text-champagne-deep">
                  {r.service}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </main>
  )
}
