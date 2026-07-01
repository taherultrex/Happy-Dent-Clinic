'use client'

import { useState, type FormEvent } from 'react'
import { motion } from 'motion/react'
import { CalendarCheck, CheckCircle2, Phone, Clock, ShieldCheck } from 'lucide-react'
import { CtaButton } from '@/components/site/cta'
import { clinic, treatmentOptions } from '@/lib/site-data'

const fieldClass =
  'w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground shadow-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/20'

export function Appointment() {
  const [submitted, setSubmitted] = useState(false)

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="appointment" className="scroll-mt-24 bg-secondary py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 overflow-hidden rounded-[2rem] border border-border/60 bg-card shadow-2xl shadow-primary/10 lg:grid-cols-5">
          {/* info panel */}
          <div className="relative overflow-hidden bg-primary p-8 text-primary-foreground sm:p-10 lg:col-span-2">
            <div
              className="pointer-events-none absolute inset-0 opacity-10"
              aria-hidden="true"
              style={{
                backgroundImage:
                  'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
                backgroundSize: '28px 28px',
              }}
            />
            <div className="relative">
              <span className="inline-flex items-center gap-2 rounded-full bg-primary-foreground/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest">
                Book Now
              </span>
              <h2 className="mt-5 font-heading text-3xl font-bold sm:text-4xl">
                Schedule your visit
              </h2>
              <p className="mt-3 text-pretty leading-relaxed text-primary-foreground/80">
                Fill in a few details and our team will confirm your appointment
                shortly. Prefer to talk? Call us directly.
              </p>

              <ul className="mt-8 space-y-4 text-sm">
                <li className="flex items-center gap-3">
                  <Phone className="h-5 w-5 text-gold" />
                  <a href={clinic.phoneHref} className="hover:underline">
                    {clinic.phone}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Clock className="h-5 w-5 text-gold" />
                  Mon–Sat 9AM–8PM · Sun 10AM–2PM
                </li>
                <li className="flex items-center gap-3">
                  <ShieldCheck className="h-5 w-5 text-gold" />
                  Safe, sterilised &amp; painless care
                </li>
              </ul>
            </div>
          </div>

          {/* form */}
          <div className="p-8 sm:p-10 lg:col-span-3">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex h-full flex-col items-center justify-center py-12 text-center"
              >
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <CheckCircle2 className="h-9 w-9" />
                </span>
                <h3 className="mt-5 font-heading text-2xl font-bold text-foreground">
                  Thank you!
                </h3>
                <p className="mt-2 max-w-sm text-muted-foreground">
                  Your appointment request has been received. Our team will call
                  you shortly to confirm your slot.
                </p>
                <CtaButton
                  className="mt-6"
                  variant="outline"
                  onClick={() => setSubmitted(false)}
                >
                  Book another
                </CtaButton>
              </motion.div>
            ) : (
              <form onSubmit={onSubmit} className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-foreground">
                    Full Name
                  </label>
                  <input id="name" name="name" required placeholder="Your name" className={fieldClass} />
                </div>
                <div>
                  <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-foreground">
                    Phone
                  </label>
                  <input id="phone" name="phone" type="tel" required placeholder="+91 " className={fieldClass} />
                </div>
                <div>
                  <label htmlFor="treatment" className="mb-1.5 block text-sm font-medium text-foreground">
                    Treatment
                  </label>
                  <select id="treatment" name="treatment" required defaultValue="" className={fieldClass}>
                    <option value="" disabled>
                      Select a treatment
                    </option>
                    {treatmentOptions.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="date" className="mb-1.5 block text-sm font-medium text-foreground">
                    Preferred Date
                  </label>
                  <input id="date" name="date" type="date" required className={fieldClass} />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-foreground">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={3}
                    placeholder="Tell us how we can help..."
                    className={fieldClass}
                  />
                </div>
                <CtaButton
                  type="submit"
                  size="lg"
                  className="mt-1 w-full sm:col-span-2"
                >
                  <CalendarCheck className="h-5 w-5" />
                  Request Appointment
                </CtaButton>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
