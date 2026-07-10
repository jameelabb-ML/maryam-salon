import Reveal from '../components/Reveal.jsx'
import SwatchMark from '../components/SwatchMark.jsx'
import { appointmentSteps, hours } from '../data/salonData.js'

export default function AppointmentGuide() {
  const today = new Date().toLocaleDateString('en-US', { weekday: 'long' })

  return (
    <main className="bg-pearl pt-32">
      <section className="px-6 md:px-10">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <SwatchMark label="Day-of Process" className="justify-center" />
          </Reveal>
          <Reveal delay={100}>
            <h1 className="mt-6 font-display text-4xl italic text-charcoal md:text-6xl">
              What to expect on appointment day
            </h1>
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-6 font-body text-base leading-relaxed text-charcoal/55">
              A clear, four-step flow designed to protect your hair and your time.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Timeline */}
      <section className="mt-20 px-6 md:px-10">
        <div className="mx-auto max-w-3xl">
          {appointmentSteps.map((step, i) => (
            <Reveal key={step.id} delay={i * 130} className="relative flex gap-6 pb-16 last:pb-0">
              {i !== appointmentSteps.length - 1 && (
                <span className="absolute left-[27px] top-14 h-full w-px bg-charcoal/10" />
              )}
              <span className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-full border border-champagne/40 bg-alabaster font-display text-lg italic text-champagne-deep">
                {step.id}
              </span>
              <div className="pt-1">
                <span className="font-body text-[11px] font-semibold uppercase tracking-widest2 text-champagne-deep">
                  {step.time}
                </span>
                <h3 className="mt-2 font-display text-2xl italic text-charcoal">{step.title}</h3>
                <p className="mt-2 max-w-xl font-body text-sm leading-relaxed text-charcoal/60">
                  {step.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Fee disclosure */}
      <section className="mt-4 px-6 md:px-10">
        <Reveal className="mx-auto max-w-3xl rounded-2xl border border-champagne/30 bg-alabaster px-8 py-7">
          <SwatchMark label="Fee Disclosure" />
          <p className="mt-3 font-body text-sm leading-relaxed text-charcoal/70">
            Strand tests are <span className="font-semibold text-charcoal">Rs. 500 each</span>,
            with a duration of approximately 45 minutes. This step is performed for the absolute
            safety and health of your hair, prior to any full-color service.
          </p>
        </Reveal>
      </section>

      {/* Hours */}
      <section className="mt-24 bg-charcoal px-6 py-20 md:px-10">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <SwatchMark label="Studio Hours" dark />
            <h2 className="mt-4 font-display text-3xl italic text-pearl md:text-4xl">
              Weekly schedule
            </h2>
          </Reveal>

          <div className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-pearl/10 bg-pearl/10 md:grid-cols-7">
            {hours.map((h, i) => {
              const isToday = h.day === today
              return (
                <Reveal
                  key={h.day}
                  delay={i * 60}
                  className={`flex flex-col justify-between gap-6 px-5 py-6 ${
                    h.closed ? 'bg-charcoal-soft/60' : 'bg-charcoal-soft'
                  } ${isToday ? 'ring-2 ring-inset ring-champagne' : ''}`}
                >
                  <span className="font-body text-[11px] font-semibold uppercase tracking-widest2 text-pearl/40">
                    {h.day.slice(0, 3)}
                    {isToday && <span className="ml-1.5 text-champagne-light">· Today</span>}
                  </span>
                  <span
                    className={`font-display text-lg italic ${
                      h.closed ? 'text-pearl/25' : 'text-pearl'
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
    </main>
  )
}
