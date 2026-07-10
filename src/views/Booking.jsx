import { useState } from 'react'
import Reveal from '../components/Reveal.jsx'
import SwatchMark from '../components/SwatchMark.jsx'
import Button from '../components/Button.jsx'
import { services, arrivalSlots, hours, businessInfo } from '../data/salonData.js'

const STEPS = ['Service', 'Date & Time', 'Your Details']

function nextAvailableDates(count = 14) {
  const dates = []
  const cursor = new Date()
  while (dates.length < count) {
    cursor.setDate(cursor.getDate() + 1)
    const dayName = cursor.toLocaleDateString('en-US', { weekday: 'long' })
    const isClosed = hours.find((h) => h.day === dayName)?.closed
    if (!isClosed) {
      dates.push(new Date(cursor))
    }
  }
  return dates
}

export default function Booking() {
  const [step, setStep] = useState(0)
  const [serviceId, setServiceId] = useState(null)
  const [dateIndex, setDateIndex] = useState(null)
  const [slot, setSlot] = useState(null)
  const [form, setForm] = useState({ name: '', phone: '', request: '' })
  const [submitted, setSubmitted] = useState(false)

  const dates = nextAvailableDates()
  const selectedService = services.find((s) => s.id === serviceId)
  const selectedDate = dateIndex !== null ? dates[dateIndex] : null

  const canContinueStep0 = !!serviceId
  const canContinueStep1 = dateIndex !== null && !!slot
  const canSubmit = form.name.trim().length > 1 && form.phone.trim().length > 6

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!canSubmit) return
    setSubmitted(true)
  }

  const reset = () => {
    setStep(0)
    setServiceId(null)
    setDateIndex(null)
    setSlot(null)
    setForm({ name: '', phone: '', request: '' })
    setSubmitted(false)
  }

  if (submitted) {
    return (
      <main className="flex min-h-screen items-center bg-pearl px-6 pt-32 pb-24 md:px-10">
        <Reveal className="mx-auto max-w-xl rounded-2xl border border-champagne/30 bg-alabaster px-10 py-14 text-center">
          <SwatchMark label="Request Received" className="justify-center" />
          <h1 className="mt-6 font-display text-3xl italic text-charcoal md:text-4xl">
            You're on the books
          </h1>
          <p className="mt-5 font-body text-sm leading-relaxed text-charcoal/65">
            Your request for <span className="font-semibold text-charcoal">{selectedService?.name}</span> on{' '}
            <span className="font-semibold text-charcoal">
              {selectedDate?.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
            </span>
            , arriving at <span className="font-semibold text-charcoal">{slot}</span>, has been noted. We'll
            call you at <span className="font-semibold text-charcoal">{form.phone}</span> to confirm.
          </p>
          <p className="mt-4 font-body text-xs text-charcoal/45">
            Remember: arrivals within the {arrivalSlots[0]}–{arrivalSlots[arrivalSlots.length - 1]} window are
            seen first-come, first-served, with a Rs. 500 strand test ahead of your color service.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Button variant="primary" onClick={reset}>
              Book another visit
            </Button>
          </div>
        </Reveal>
      </main>
    )
  }

  return (
    <main className="bg-pearl pt-32">
      <section className="px-6 md:px-10">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <SwatchMark label="Reserve Your Visit" className="justify-center" />
          </Reveal>
          <Reveal delay={100}>
            <h1 className="mt-6 font-display text-4xl italic text-charcoal md:text-6xl">
              Book your appointment
            </h1>
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-6 font-body text-base leading-relaxed text-charcoal/55">
              Choose your service, a date and arrival slot, then leave your details — we'll confirm by phone.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Step indicator */}
      <section className="mt-12 px-6 md:px-10">
        <div className="mx-auto flex max-w-2xl items-center justify-center gap-3">
          {STEPS.map((label, i) => (
            <div key={label} className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                <span
                  className={`flex h-8 w-8 items-center justify-center rounded-full font-body text-xs font-semibold transition-colors duration-300 ${
                    i <= step ? 'bg-champagne text-charcoal' : 'bg-charcoal/8 text-charcoal/35'
                  }`}
                >
                  {i + 1}
                </span>
                <span
                  className={`hidden font-body text-xs font-semibold uppercase tracking-widest2 sm:inline ${
                    i <= step ? 'text-charcoal' : 'text-charcoal/35'
                  }`}
                >
                  {label}
                </span>
              </div>
              {i !== STEPS.length - 1 && <span className="h-px w-8 bg-charcoal/10 sm:w-14" />}
            </div>
          ))}
        </div>
      </section>

      <section className="mt-12 px-6 pb-28 md:px-10">
        <div className="mx-auto max-w-3xl">
          {/* Step 0: Service */}
          {step === 0 && (
            <Reveal className="grid gap-4 sm:grid-cols-2">
              {services.map((s) => (
                <button
                  key={s.id}
                  onClick={() => setServiceId(s.id)}
                  className={`rounded-2xl border p-6 text-left transition-all duration-400 ease-editorial hover:-translate-y-1 ${
                    serviceId === s.id
                      ? 'border-champagne bg-alabaster shadow-[0_16px_32px_-18px_rgba(212,155,141,0.7)]'
                      : 'border-charcoal/10 bg-pearl hover:border-champagne/40'
                  }`}
                >
                  <span className="font-display text-xl italic text-charcoal">{s.name}</span>
                  <p className="mt-2 font-body text-sm leading-relaxed text-charcoal/55">{s.description}</p>
                  <div className="mt-4 flex items-center justify-between font-body text-xs uppercase tracking-widest2 text-champagne-deep">
                    <span>{s.duration}</span>
                    <span>From {s.priceFrom}</span>
                  </div>
                </button>
              ))}
            </Reveal>
          )}

          {/* Step 1: Date & Time */}
          {step === 1 && (
            <Reveal>
              <h2 className="font-body text-[11px] font-semibold uppercase tracking-widest2 text-champagne-deep">
                Choose a date
              </h2>
              <div className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-5">
                {dates.map((d, i) => (
                  <button
                    key={d.toISOString()}
                    onClick={() => setDateIndex(i)}
                    className={`rounded-xl border px-3 py-4 text-center transition-all duration-300 ${
                      dateIndex === i
                        ? 'border-champagne bg-alabaster'
                        : 'border-charcoal/10 bg-pearl hover:border-champagne/40'
                    }`}
                  >
                    <span className="block font-body text-[10px] uppercase tracking-widest2 text-charcoal/40">
                      {d.toLocaleDateString('en-US', { weekday: 'short' })}
                    </span>
                    <span className="mt-1 block font-display text-xl italic text-charcoal">
                      {d.getDate()}
                    </span>
                    <span className="block font-body text-[10px] text-charcoal/40">
                      {d.toLocaleDateString('en-US', { month: 'short' })}
                    </span>
                  </button>
                ))}
              </div>

              <h2 className="mt-10 font-body text-[11px] font-semibold uppercase tracking-widest2 text-champagne-deep">
                Choose an arrival slot
              </h2>
              <p className="mt-2 font-body text-xs text-charcoal/45">
                All arrivals are seen first-come, first-served within the window — earlier slots mean an
                earlier place in line.
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                {arrivalSlots.map((t) => (
                  <button
                    key={t}
                    onClick={() => setSlot(t)}
                    className={`rounded-full border px-5 py-2.5 font-body text-sm font-medium transition-all duration-300 ${
                      slot === t
                        ? 'border-champagne bg-champagne text-charcoal'
                        : 'border-charcoal/15 bg-pearl text-charcoal hover:border-champagne/50'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </Reveal>
          )}

          {/* Step 2: Details */}
          {step === 2 && (
            <Reveal>
              <div className="mb-8 rounded-2xl border border-charcoal/8 bg-alabaster p-5 font-body text-sm text-charcoal/70">
                <span className="font-semibold text-charcoal">{selectedService?.name}</span> ·{' '}
                {selectedDate?.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })} ·
                Arrive {slot}
              </div>
              <form onSubmit={handleSubmit} className="grid gap-5">
                <label className="grid gap-2">
                  <span className="font-body text-xs font-semibold uppercase tracking-widest2 text-charcoal/50">
                    Full name
                  </span>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your name"
                    className="rounded-xl border border-charcoal/15 bg-pearl px-4 py-3 font-body text-sm text-charcoal outline-none transition-colors duration-300 focus:border-champagne"
                  />
                </label>
                <label className="grid gap-2">
                  <span className="font-body text-xs font-semibold uppercase tracking-widest2 text-charcoal/50">
                    Phone number
                  </span>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+92 3xx xxxxxxx"
                    className="rounded-xl border border-charcoal/15 bg-pearl px-4 py-3 font-body text-sm text-charcoal outline-none transition-colors duration-300 focus:border-champagne"
                  />
                </label>
                <label className="grid gap-2">
                  <span className="font-body text-xs font-semibold uppercase tracking-widest2 text-charcoal/50">
                    Special request <span className="text-charcoal/30">(optional)</span>
                  </span>
                  <textarea
                    value={form.request}
                    onChange={(e) => setForm({ ...form, request: e.target.value })}
                    placeholder="Reference photos, allergies, past color history…"
                    rows={4}
                    className="resize-none rounded-xl border border-charcoal/15 bg-pearl px-4 py-3 font-body text-sm text-charcoal outline-none transition-colors duration-300 focus:border-champagne"
                  />
                </label>
                <Button type="submit" variant="primary" className={!canSubmit ? 'pointer-events-none opacity-40' : ''}>
                  Confirm request
                </Button>
              </form>
            </Reveal>
          )}

          {/* Step navigation */}
          {step < 2 && (
            <div className="mt-10 flex justify-between">
              <Button
                variant="ghost"
                onClick={() => setStep((s) => Math.max(0, s - 1))}
                className={step === 0 ? 'pointer-events-none opacity-0' : ''}
              >
                ← Back
              </Button>
              <Button
                variant="primary"
                onClick={() => setStep((s) => s + 1)}
                className={
                  (step === 0 && !canContinueStep0) || (step === 1 && !canContinueStep1)
                    ? 'pointer-events-none opacity-40'
                    : ''
                }
              >
                Continue
              </Button>
            </div>
          )}
          {step === 2 && (
            <div className="mt-6">
              <Button variant="ghost" onClick={() => setStep(1)}>
                ← Back
              </Button>
            </div>
          )}
        </div>
      </section>

      <section className="bg-charcoal px-6 py-14 text-center md:px-10">
        <p className="font-body text-sm text-pearl/50">
          Prefer to call? Reach the studio directly at{' '}
          <a href={`tel:${businessInfo.phonePrimary.replace(/\s/g, '')}`} className="text-champagne-light">
            {businessInfo.phonePrimary}
          </a>
        </p>
      </section>
    </main>
  )
}
