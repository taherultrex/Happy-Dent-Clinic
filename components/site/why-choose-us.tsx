'use client'

import { motion } from 'motion/react'
import {
  GraduationCap,
  Microscope,
  Cpu,
  HeartHandshake,
  Users,
  Heart,
  ShieldCheck,
  BadgeIndianRupee,
  type LucideIcon,
} from 'lucide-react'
import { SectionHeading } from './section-heading'
import { whyChooseUs } from '@/lib/site-data'

const icons: Record<string, LucideIcon> = {
  GraduationCap,
  Microscope,
  Cpu,
  HeartHandshake,
  Users,
  Heart,
  ShieldCheck,
  BadgeIndianRupee,
}

const blurbs: Record<string, string> = {
  'Experienced Doctors': 'A skilled team with years of clinical expertise.',
  'Advanced Dental Microscope': 'Micro-precision for accurate, lasting results.',
  'Modern Technology': 'Latest equipment for faster, comfortable care.',
  'Pain-Free Treatment': 'Gentle techniques that keep you at ease.',
  'Friendly Staff': 'A warm, welcoming team at every visit.',
  'Patient-Centered Care': 'Personalised plans built around you.',
  'Sterilized Equipment': 'Strict hygiene and sterilisation protocols.',
  'Affordable Treatment': 'Premium care at fair, transparent prices.',
}

export function WhyChooseUs() {
  return (
    <section className="relative overflow-hidden bg-primary py-20 sm:py-28">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        aria-hidden="true"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
          backgroundSize: '32px 32px',
        }}
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          light
          eyebrow="Why Choose Us"
          title="Care you can trust, comfort you can feel"
          description="Every detail at HAPPY DENT is designed to make your dental experience safe, gentle and reassuring."
        />

        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {whyChooseUs.map((item, i) => {
            const Icon = icons[item.icon] ?? ShieldCheck
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: (i % 4) * 0.08 }}
                whileHover={{ y: -6 }}
                className="rounded-3xl border border-primary-foreground/10 bg-primary-foreground/10 p-6 backdrop-blur-sm transition-colors duration-300 hover:bg-primary-foreground/15"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gold/20 text-gold">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="mt-4 font-heading text-base font-bold text-primary-foreground">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-primary-foreground/70">
                  {blurbs[item.title]}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
