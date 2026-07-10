import { useEffect, useState } from 'react'
import SwatchMark from './SwatchMark.jsx'

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'appointment', label: 'Appointment Guide' },
  { id: 'reviews', label: 'Reviews' },
  { id: 'contact', label: 'Contact' },
]

export default function Header({ view, setView }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  // Only the Home view opens on a dark, full-bleed hero — every other view
  // starts on a light background, so the header must stay solid there from
  // the first frame instead of waiting for scroll to reveal it.
  const canBeTransparent = view === 'home'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll)
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setScrolled(window.scrollY > 24)
  }, [view])

  const go = (id) => {
    setView(id)
    setMenuOpen(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const isSolid = !canBeTransparent || scrolled || menuOpen

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-editorial ${
        isSolid
          ? 'bg-charcoal/95 backdrop-blur-sm shadow-[0_10px_30px_-15px_rgba(0,0,0,0.5)]'
          : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 md:px-10">
        <button
          onClick={() => go('home')}
          className="group flex flex-col items-start"
          aria-label="Meryam Asghar Hair Artistry — go to home"
        >
          <span className="font-display text-xl italic tracking-wide text-pearl md:text-2xl">
            Meryam Asghar
          </span>
          <SwatchMark label="Hair Artistry" dark className="mt-1" />
        </button>

        {/* Desktop nav */}
        <ul className="hidden items-center gap-9 md:flex">
          {NAV_ITEMS.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => go(item.id)}
                className={`font-body text-[13px] font-medium uppercase tracking-widest2 transition-colors duration-300 ${
                  view === item.id ? 'text-champagne' : 'text-pearl/75 hover:text-champagne-light'
                }`}
              >
                {item.label}
              </button>
            </li>
          ))}
          <li>
            <button
              onClick={() => go('booking')}
              className={`rounded-full px-5 py-2.5 font-body text-[13px] font-semibold uppercase tracking-widest2 transition-all duration-300 ${
                view === 'booking'
                  ? 'bg-champagne-light text-charcoal'
                  : 'bg-champagne text-charcoal hover:bg-champagne-light hover:-translate-y-0.5'
              }`}
            >
              Book Now
            </button>
          </li>
        </ul>

        {/* Mobile toggle */}
        <button
          className="flex h-9 w-9 flex-col items-center justify-center gap-1.5 md:hidden"
          onClick={() => setMenuOpen((o) => !o)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          <span
            className={`h-px w-6 bg-pearl transition-all duration-300 ${
              menuOpen ? 'translate-y-[3px] rotate-45' : ''
            }`}
          />
          <span
            className={`h-px w-6 bg-pearl transition-all duration-300 ${
              menuOpen ? '-translate-y-[3px] -rotate-45' : ''
            }`}
          />
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className={`overflow-hidden transition-all duration-500 ease-editorial md:hidden ${
          menuOpen ? 'max-h-96 border-t border-champagne/15' : 'max-h-0'
        }`}
      >
        <ul className="flex flex-col gap-1 px-6 py-4">
          {NAV_ITEMS.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => go(item.id)}
                className={`w-full py-3 text-left font-body text-sm font-medium uppercase tracking-widest2 ${
                  view === item.id ? 'text-champagne' : 'text-pearl/80'
                }`}
              >
                {item.label}
              </button>
            </li>
          ))}
          <li className="pt-2">
            <button
              onClick={() => go('booking')}
              className="w-full rounded-full bg-champagne px-5 py-3 text-center font-body text-sm font-semibold uppercase tracking-widest2 text-charcoal"
            >
              Book Now
            </button>
          </li>
        </ul>
      </div>
    </header>
  )
}
