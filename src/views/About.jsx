import Reveal from '../components/Reveal.jsx'
import SmartImage from '../components/SmartImage.jsx'
import SwatchMark from '../components/SwatchMark.jsx'
import Button from '../components/Button.jsx'
import { aboutNarrative, founderImage, businessInfo } from '../data/salonData.js'

export default function About({ setView }) {
  return (
    <main className="bg-pearl pt-32">
      <section className="px-6 md:px-10">
        <div className="mx-auto max-w-4xl text-center">
          <Reveal>
            <SwatchMark label="The Vision" className="justify-center" />
          </Reveal>
          <Reveal delay={120}>
            <h1 className="mt-6 font-display text-4xl italic leading-tight text-charcoal md:text-6xl">
              A studio built around the integrity of your hair
            </h1>
          </Reveal>
        </div>
      </section>

      <section className="mt-16 px-6 md:px-10">
        <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
          <Reveal direction="right">
            <div className="overflow-hidden rounded-2xl">
              <SmartImage
                src={founderImage}
                alt={`${businessInfo.name} — founder portrait`}
                width={800}
                height={1000}
                loading="lazy"
                className="h-full w-full object-cover"
                style={{ aspectRatio: '4 / 5' }}
              />
            </div>
            <p className="mt-3 text-center font-body text-xs uppercase tracking-widest2 text-charcoal/40">
              Meryam Asghar · Founder &amp; Lead Colorist
            </p>
          </Reveal>

          <Reveal direction="left" delay={150}>
            <p className="font-display text-2xl italic leading-relaxed text-charcoal md:text-3xl">
              {aboutNarrative}
            </p>
            <div className="mt-8">
              <Button variant="ghost" onClick={() => setView('reviews')}>
                Read client stories →
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="mt-28 bg-charcoal px-6 py-20 md:px-10">
        <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-3">
          {[
            {
              title: 'Health-first color',
              copy: 'Every service is preceded by a strand test so we know exactly how your hair will respond before we commit to a full transformation.',
            },
            {
              title: 'Global technique, local craft',
              copy: 'Our colorists train continuously in the latest international coloring trends, adapted to Karachi climate and hair types.',
            },
            {
              title: 'Eco-conscious products',
              copy: 'High-quality, eco-friendly formulas replace harsh alternatives across every service, from subtle highlights to bold color.',
            },
          ].map((item, i) => (
            <Reveal key={item.title} delay={i * 130}>
              <SwatchMark dark />
              <h3 className="mt-4 font-display text-2xl italic text-pearl">{item.title}</h3>
              <p className="mt-3 font-body text-sm leading-relaxed text-pearl/55">{item.copy}</p>
            </Reveal>
          ))}
        </div>
      </section>
    </main>
  )
}
