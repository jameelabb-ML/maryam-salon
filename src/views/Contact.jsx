import Reveal from '../components/Reveal.jsx'
import SwatchMark from '../components/SwatchMark.jsx'
import { businessInfo, socialLinks } from '../data/salonData.js'

const SOCIAL_META = {
  Instagram: { glyph: 'IG' },
  Snapchat: { glyph: 'SC' },
  TikTok: { glyph: 'TT' },
  Facebook: { glyph: 'FB' },
  Linktree: { glyph: 'LT' },
}

export default function Contact() {
  return (
    <main className="bg-pearl pt-32">
      <section className="px-6 md:px-10">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <SwatchMark label="Get in Touch" className="justify-center" />
          </Reveal>
          <Reveal delay={100}>
            <h1 className="mt-6 font-display text-4xl italic text-charcoal md:text-6xl">
              Visit the studio, or reach us online
            </h1>
          </Reveal>
        </div>
      </section>

      <section className="mt-16 px-6 md:px-10">
        <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2">
          <Reveal direction="right" className="rounded-2xl bg-charcoal p-9">
            <SwatchMark label="Studio Address" dark />
            <p className="mt-4 font-display text-2xl italic leading-relaxed text-pearl">
              {businessInfo.address}
            </p>
          </Reveal>

          <Reveal direction="left" delay={100} className="rounded-2xl bg-alabaster p-9">
            <SwatchMark label="Direct Lines" />
            <dl className="mt-4 space-y-4 font-body">
              <div>
                <dt className="text-xs uppercase tracking-widest2 text-charcoal/40">Phone (Primary)</dt>
                <dd className="mt-1">
                  <a
                    href={`tel:${businessInfo.phonePrimary.replace(/\s/g, '')}`}
                    className="font-display text-2xl italic text-charcoal hover:text-champagne-deep"
                  >
                    {businessInfo.phonePrimary}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-widest2 text-charcoal/40">Phone (Secondary)</dt>
                <dd className="mt-1">
                  <a
                    href={`tel:${businessInfo.phoneSecondary.replace(/\s/g, '')}`}
                    className="font-display text-2xl italic text-charcoal hover:text-champagne-deep"
                  >
                    {businessInfo.phoneSecondary}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-widest2 text-charcoal/40">Email</dt>
                <dd className="mt-1">
                  <a
                    href={`mailto:${businessInfo.email}`}
                    className="font-display text-2xl italic text-charcoal hover:text-champagne-deep"
                  >
                    {businessInfo.email}
                  </a>
                </dd>
              </div>
            </dl>
          </Reveal>
        </div>
      </section>

      {/* Social link-tree hub */}
      <section className="mt-24 bg-charcoal px-6 py-20 md:px-10">
        <div className="mx-auto max-w-4xl">
          <Reveal className="text-center">
            <SwatchMark label="Follow the Studio" dark className="justify-center" />
            <h2 className="mt-4 font-display text-3xl italic text-pearl md:text-4xl">
              Every platform, in one place
            </h2>
          </Reveal>

          <div className="mt-10 flex flex-col gap-3">
            {socialLinks.map((s, i) => (
              <Reveal key={s.platform} delay={i * 90}>
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between rounded-full border border-pearl/10 bg-charcoal-soft px-7 py-4 transition-all duration-500 ease-editorial hover:-translate-y-0.5 hover:border-champagne/50 hover:bg-charcoal-soft/80"
                >
                  <span className="flex items-center gap-4">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-champagne/15 font-body text-[11px] font-bold tracking-wide text-champagne-light">
                      {SOCIAL_META[s.platform]?.glyph ?? s.platform.slice(0, 2).toUpperCase()}
                    </span>
                    <span className="font-body text-sm font-semibold text-pearl">{s.platform}</span>
                  </span>
                  <span className="font-body text-sm text-pearl/40 transition-colors duration-300 group-hover:text-champagne-light">
                    @{s.handle} →
                  </span>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
