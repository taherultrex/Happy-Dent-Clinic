'use client'

import { motion } from 'motion/react'
import {
  Sparkles,
  Anchor,
  Star,
  Smile,
  Wind,
  CircleDot,
  Scissors,
  AlignHorizontalDistributeCenter,
  Baby,
  Gem,
  ArrowUpRight,
  type LucideIcon,
} from 'lucide-react'
import { SectionHeading } from './section-heading'
import { services } from '@/lib/site-data'

const icons: Record<string, LucideIcon> = {
  Sparkles,
  Anchor,
  Star,
  Smile,
  Wind,
  CircleDot,
  Scissors,
  AlignHorizontalDistributeCenter,
  Baby,
  Gem,
}

export function Services() {
  return (
    <section id="services" className="scroll-mt-24 bg-background py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our Services"
          title="Complete dental care under one roof"
          description="From routine check-ups to advanced cosmetic procedures, our specialists deliver every treatment with precision, comfort and a gentle touch."
        />

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {services.map((service, i) => {
            const Icon = icons[service.icon] ?? Sparkles
            return (
              <motion.article
                key={service.title}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: (i % 5) * 0.06 }}
                whileHover={{ y: -6 }}
                className="group relative overflow-hidden rounded-3xl border border-border/70 bg-card p-6 shadow-sm transition-all duration-300 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/10"
              >
                <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-primary/5 transition-transform duration-500 group-hover:scale-150" />
                <span className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                  <Icon className="h-7 w-7" />
                </span>
                <h3 className="relative mt-5 font-heading text-lg font-bold text-foreground">
                  {service.title}
                </h3>
                <p className="relative mt-2 text-sm leading-relaxed text-muted-foreground">
                  {service.description}
                </p>
                <a
                  href="#appointment"
                  className="relative mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                >
                  Learn more
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
