'use client'

import Image from 'next/image'
import { motion } from 'motion/react'
import { Star, Phone, CalendarCheck, ShieldCheck, Microscope } from 'lucide-react'
import { CtaLink } from '@/components/site/cta'
import { clinic } from '@/lib/site-data'

const ease = [0.22, 1, 0.36, 1] as const

export function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-secondary pt-28 pb-16 sm:pt-32 lg:pb-24"
    >
      {/* animated background blobs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="animate-blob absolute -left-24 top-10 h-72 w-72 rounded-full bg-accent/20 blur-3xl" />
        <div className="animate-blob absolute -right-16 top-40 h-80 w-80 rounded-full bg-primary/15 blur-3xl [animation-delay:3s]" />
        <div className="animate-blob absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-gold/10 blur-3xl [animation-delay:6s]" />
      </div>

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-8 lg:px-8">
        <div className="text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-primary/5 px-4 py-1.5 text-sm font-medium text-primary"
          >
            <span className="flex items-center gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-3.5 w-3.5 fill-gold text-gold" />
              ))}
            </span>
            {clinic.rating}/5 · {clinic.reviews} Google Reviews
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.1 }}
            className="mt-6 text-balance font-heading text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl lg:text-6xl lg:leading-[1.05]"
          >
            Healthy Smiles{' '}
            <span className="relative whitespace-nowrap text-primary">
              Begin Here
              <svg
                className="absolute -bottom-2 left-0 w-full text-accent"
                viewBox="0 0 300 12"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M2 9C60 3 150 2 298 6"
                  stroke="currentColor"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            .
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.2 }}
            className="mx-auto mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg lg:mx-0"
          >
            Trusted family dental care in Sribhumi with experienced doctors,
            advanced dental technology, and compassionate treatment for every
            member of your family.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.3 }}
            className="mt-8 flex flex-col items-center gap-3 sm:flex-row lg:justify-start"
          >
            <CtaLink href="#appointment" size="lg" className="w-full sm:w-auto">
              <CalendarCheck className="h-5 w-5" />
              Book Appointment
            </CtaLink>
            <CtaLink
              href={clinic.phoneHref}
              variant="outline"
              size="lg"
              className="w-full sm:w-auto"
            >
              <Phone className="h-5 w-5" />
              Call Now
            </CtaLink>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-8 flex items-center justify-center gap-6 text-sm text-muted-foreground lg:justify-start"
          >
            <span className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-primary" />
              Sterilized &amp; Safe
            </span>
            <span className="flex items-center gap-2">
              <Microscope className="h-4 w-4 text-primary" />
              Microscope Care
            </span>
          </motion.div>
        </div>

        {/* image side */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease, delay: 0.2 }}
          className="relative mx-auto w-full max-w-lg"
        >
          <div className="relative overflow-hidden rounded-[2.5rem] border-8 border-background bg-primary/5 shadow-2xl shadow-primary/20">
            <Image
              src="/images/hero-patient.webp"
              alt="A smiling patient at HAPPY DENT Family Dental Clinic"
              width={720}
              height={860}
              priority
              className="h-full w-full object-cover"
            />
          </div>

          {/* floating cards */}
          <FloatCard
            className="-left-4 top-10 sm:-left-8"
            delay={0.6}
          >
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gold/15 text-gold">
                <Star className="h-5 w-5 fill-gold text-gold" />
              </span>
              <div>
                <p className="font-heading text-xl font-bold text-foreground">
                  {clinic.rating}
                </p>
                <p className="text-xs text-muted-foreground">Google Rating</p>
              </div>
            </div>
          </FloatCard>

          <FloatCard className="-right-3 top-1/3 sm:-right-6" delay={0.8}>
            <div>
              <p className="font-heading text-xl font-bold text-primary">
                {clinic.reviews}+
              </p>
              <p className="text-xs text-muted-foreground">Google Reviews</p>
            </div>
          </FloatCard>

          <FloatCard className="bottom-6 -right-2 sm:-right-8" delay={1}>
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/15 text-accent">
                <ShieldCheck className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-semibold text-foreground">
                  Experienced Doctors
                </p>
                <p className="text-xs text-muted-foreground">Modern Technology</p>
              </div>
            </div>
          </FloatCard>
        </motion.div>
      </div>
    </section>
  )
}

function FloatCard({
  children,
  className,
  delay,
}: {
  children: React.ReactNode
  className?: string
  delay: number
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay }}
      className={`absolute z-10 rounded-2xl border border-border/60 bg-background/85 p-3 shadow-xl shadow-primary/10 backdrop-blur-md ${className}`}
    >
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay }}
      >
        {children}
      </motion.div>
    </motion.div>
  )
}
