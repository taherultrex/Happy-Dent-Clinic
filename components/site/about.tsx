'use client'

import Image from 'next/image'
import { motion } from 'motion/react'
import { Check, Star } from 'lucide-react'
import { Reveal } from './reveal'
import { CtaLink } from '@/components/site/cta'
import { clinic } from '@/lib/site-data'

const points = [
  'Comprehensive care for every age, from toddlers to grandparents',
  'Treatment planned under advanced dental microscopes',
  'Strict sterilisation and single-use safety standards',
  'Transparent pricing with no hidden costs',
]

export function About() {
  return (
    <section id="about" className="scroll-mt-24 bg-background py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <div className="relative overflow-hidden rounded-[2.5rem] shadow-2xl shadow-primary/20">
            <Image
              src="/images/about-clinic.webp"
              alt="A dentist caring for a patient at HAPPY DENT"
              width={720}
              height={720}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -right-4 rounded-3xl border border-border/60 bg-background p-5 shadow-2xl shadow-primary/15 sm:-right-6">
            <div className="flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gold/15 text-gold">
                <Star className="h-6 w-6 fill-gold text-gold" />
              </span>
              <div>
                <p className="font-heading text-2xl font-extrabold text-foreground">
                  {clinic.rating}/5
                </p>
                <p className="text-xs text-muted-foreground">
                  {clinic.reviews} happy reviews
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        <div>
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary">
              About HAPPY DENT
            </span>
          </Reveal>
          <Reveal delay={1}>
            <h2 className="mt-5 text-balance font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Compassionate family dentistry, done the modern way
            </h2>
          </Reveal>
          <Reveal delay={2}>
            <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
              At HAPPY DENT, we provide comprehensive family dental care using
              modern techniques with patient comfort as our highest priority.
              Our experienced doctors combine advanced technology with a warm,
              personal approach, so every visit feels calm, safe and
              reassuring — whether it&apos;s a child&apos;s first check-up or a
              complete smile makeover.
            </p>
          </Reveal>

          <ul className="mt-6 space-y-3">
            {points.map((point, i) => (
              <Reveal key={point} delay={i + 3}>
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-6 w-6 flex-none items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Check className="h-4 w-4" />
                  </span>
                  <span className="text-sm leading-relaxed text-foreground/90">
                    {point}
                  </span>
                </li>
              </Reveal>
            ))}
          </ul>

          <Reveal delay={7}>
            <CtaLink href="#appointment" size="lg" className="mt-8">
              Book Your Visit
            </CtaLink>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
