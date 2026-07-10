import { businessInfo, socialLinks } from '../data/salonData.js'
import SwatchMark from './SwatchMark.jsx'

export default function Footer({ setView }) {
  return (
    <footer className="bg-charcoal-deep px-6 py-16 md:px-10">
      <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-3">
        <div>
          <span className="font-display text-2xl italic text-pearl">Meryam Asghar</span>
          <SwatchMark label="Hair Artistry" dark className="mt-2" />
          <p className="mt-5 max-w-xs font-body text-sm leading-relaxed text-pearl/50">
            {businessInfo.tagline}. Garden East, Karachi.
          </p>
        </div>

        <div>
          <h3 className="font-body text-[11px] font-semibold uppercase tracking-widest2 text-champagne-light">
            Studio
          </h3>
          <ul className="mt-5 space-y-3 font-body text-sm text-pearl/60">
            <li>{businessInfo.address}</li>
            <li>{businessInfo.phonePrimary}</li>
            <li>{businessInfo.email}</li>
          </ul>
        </div>

        <div>
          <h3 className="font-body text-[11px] font-semibold uppercase tracking-widest2 text-champagne-light">
            Follow
          </h3>
          <ul className="mt-5 space-y-3 font-body text-sm">
            {socialLinks.map((s) => (
              <li key={s.platform}>
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-pearl/60 transition-colors duration-300 hover:text-champagne-light"
                >
                  {s.platform}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-14 max-w-7xl border-t border-pearl/10 pt-6">
        <p className="font-body text-xs text-pearl/35">
          © {new Date().getFullYear()} Meryam Asghar Hair Artistry. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
