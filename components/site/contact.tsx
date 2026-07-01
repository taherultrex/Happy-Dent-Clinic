'use client'

import { MapPin, Phone, Clock, MessageCircle } from 'lucide-react'
import { SectionHeading } from './section-heading'
import { Reveal } from './reveal'
import { CtaLink } from '@/components/site/cta'
import { Instagram } from './icons'
import { clinic } from '@/lib/site-data'

const mapQuery = encodeURIComponent(
  'NH 37, Karimganj Silchar Road, Near Badarpur Petrol Pump, Sribhumi, Chapra, Assam 788806',
)

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 bg-background py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Contact"
          title="Visit us or reach out anytime"
          description="We're conveniently located on the Karimganj–Silchar Road in Sribhumi. Drop by, call, or message us on WhatsApp."
        />

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <Reveal>
              <InfoCard icon={<MapPin className="h-5 w-5" />} title="Address">
                {clinic.address.line1}
                <br />
                {clinic.address.line2}
                <br />
                {clinic.address.line3}
              </InfoCard>
            </Reveal>
            <Reveal delay={1}>
              <InfoCard icon={<Phone className="h-5 w-5" />} title="Phone">
                <a href={clinic.phoneHref} className="hover:text-primary">
                  {clinic.phone}
                </a>
              </InfoCard>
            </Reveal>
            <Reveal delay={2}>
              <InfoCard icon={<Clock className="h-5 w-5" />} title="Opening Hours">
                {clinic.hours.map((h) => (
                  <span key={h.day} className="block">
                    <strong className="font-medium text-foreground">
                      {h.day}:
                    </strong>{' '}
                    {h.time}
                  </span>
                ))}
              </InfoCard>
            </Reveal>
            <Reveal delay={3}>
              <InfoCard icon={<Instagram className="h-5 w-5" />} title="Follow Us">
                <a
                  href={clinic.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary"
                >
                  @happydent.clinic
                </a>
              </InfoCard>
            </Reveal>
            <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row">
              <CtaLink href={clinic.phoneHref} size="lg" className="flex-1">
                <Phone className="h-5 w-5" />
                Call Now
              </CtaLink>
              <CtaLink
                href={clinic.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                variant="outline"
                size="lg"
                className="flex-1"
              >
                <MessageCircle className="h-5 w-5" />
                WhatsApp
              </CtaLink>
            </div>
          </div>

          <Reveal delay={2} className="h-full">
            <div className="h-full min-h-[360px] overflow-hidden rounded-3xl border border-border/60 shadow-lg shadow-primary/10">
              <iframe
                title="HAPPY DENT clinic location map"
                src={`https://maps.google.com/maps?q=${mapQuery}&t=&z=14&ie=UTF8&iwloc=&output=embed`}
                width="100%"
                height="100%"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="min-h-[360px] w-full border-0"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function InfoCard({
  icon,
  title,
  children,
}: {
  icon: React.ReactNode
  title: string
  children: React.ReactNode
}) {
  return (
    <div className="h-full rounded-3xl border border-border/70 bg-card p-6 shadow-sm transition-shadow hover:shadow-lg hover:shadow-primary/10">
      <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">
        {icon}
      </span>
      <h3 className="mt-4 font-heading text-base font-bold text-foreground">
        {title}
      </h3>
      <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
        {children}
      </p>
    </div>
  )
}
