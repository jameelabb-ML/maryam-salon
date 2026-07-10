import Reveal from '../components/Reveal.jsx'
import SmartImage from '../components/SmartImage.jsx'
import SwatchMark from '../components/SwatchMark.jsx'
import RatingBadge from '../components/RatingBadge.jsx'
import Button from '../components/Button.jsx'
import { businessInfo, hours, heroImage, galleryImages } from '../data/salonData.js'

export default function Home({ setView }) {
  const today = new Date().toLocaleDateString('en-US', { weekday: 'long' })

  return (
    <main>
      {/* Hero */}
      <section className="relative flex min-h-screen items-center overflow-hidden bg-charcoal pt-28">
        <div className="absolute inset-0">
          <SmartImage
            src={heroImage}
            alt="Champagne blonde hair coloring by Meryam Asghar"
            width={1600}
            height={1067}
            className="h-full w-full object-cover opacity-45"
            loading="eager"
            fetchpriority="high"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/70 to-charcoal/30" />
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal/95 via-charcoal/40 to-transparent" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 md:px-10">
          <Reveal>
            <SwatchMark label="Garden East, Karachi" dark />
          </Reveal>
          <Reveal delay={120}>
            <h1 className="mt-6 max-w-3xl font-display text-5xl italic leading-[1.05] text-pearl sm:text-6xl md:text-7xl">
              Pakistan's premier hair coloring trendsetter
            </h1>
          </Reveal>
          <Reveal delay={240}>
            <p className="mt-6 max-w-xl font-body text-base leading-relaxed text-pearl/60 md:text-lg">
              {businessInfo.name} redefines color artistry in Karachi — from
              champagne blonde balayage to bold transformations, every service
              begins with the health of your hair.
            </p>
          </Reveal>
          <Reveal delay={360}>
            <div className="mt-8">
              <RatingBadge rating={businessInfo.rating} count={businessInfo.reviewCount} dark />
            </div>
          </Reveal>
          <Reveal delay={480}>
            <div className="mt-10 flex flex-wrap gap-4">
              <Button variant="primary" onClick={() => setView('booking')}>
                Book Your Appointment
              </Button>
              <Button variant="outline" onClick={() => setView('appointment')}>
                View Appointment Guide
              </Button>
            </div>
          </Reveal>
        </div>

        <div className="absolute bottom-10 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 md:flex">
          <span className="h-10 w-px bg-pearl/25" />
        </div>
      </section>

      {/* Hours strip */}
      <section className="bg-alabaster px-6 py-20 md:px-10">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <SwatchMark label="Studio Hours" />
            <h2 className="mt-4 font-display text-3xl italic text-charcoal md:text-4xl">
              When to find us
            </h2>
          </Reveal>

          <div className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-charcoal/8 bg-charcoal/8 md:grid-cols-7">
            {hours.map((h, i) => {
              const isToday = h.day === today
              return (
                <Reveal
                  key={h.day}
                  delay={i * 60}
                  className={`flex flex-col justify-between gap-6 px-5 py-6 ${
                    h.closed ? 'bg-charcoal/[0.03]' : 'bg-pearl'
                  } ${isToday ? 'ring-2 ring-inset ring-champagne' : ''}`}
                >
                  <span className="font-body text-[11px] font-semibold uppercase tracking-widest2 text-charcoal/40">
                    {h.day.slice(0, 3)}
                    {isToday && <span className="ml-1.5 text-champagne-deep">· Today</span>}
                  </span>
                  <span
                    className={`font-display text-lg italic ${
                      h.closed ? 'text-charcoal/30' : 'text-charcoal'
                    }`}
                  >
                    {h.time}
                  </span>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="bg-pearl px-6 py-20 md:px-10">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <SwatchMark label="Recent Artistry" />
            <h2 className="mt-4 max-w-xl font-display text-3xl italic text-charcoal md:text-4xl">
              Color that's engineered around your hair's health
            </h2>
          </Reveal>

          <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3">
            {galleryImages.map((img, i) => (
              <Reveal
                key={img.src}
                delay={i * 90}
                className={`overflow-hidden rounded-2xl ${
                  i === 0 ? 'col-span-2 row-span-2 md:col-span-1' : ''
                }`}
              >
                <SmartImage
                  src={img.src}
                  alt={img.alt}
                  width={600}
                  height={750}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-[1200ms] ease-editorial hover:scale-105"
                  style={{ aspectRatio: '4 / 5' }}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA banner */}
      <section className="bg-charcoal px-6 py-24 md:px-10">
        <Reveal className="mx-auto flex max-w-4xl flex-col items-center gap-6 text-center">
          <SwatchMark label="Ready When You Are" dark />
          <h2 className="font-display text-4xl italic text-pearl md:text-5xl">
            Your color journey starts with one consultation
          </h2>
          <p className="max-w-lg font-body text-sm leading-relaxed text-pearl/55">
            Read the full arrival and strand-test process before your visit,
            or reach out directly to the studio.
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-4">
            <Button variant="primary" onClick={() => setView('booking')}>
              Book Your Appointment
            </Button>
            <Button variant="outline" onClick={() => setView('contact')}>
              Get in Touch
            </Button>
          </div>
        </Reveal>
      </section>
    </main>
  )
}
