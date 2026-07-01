import { MapPin, Phone, MessageCircle, Star } from 'lucide-react'
import { Instagram } from './icons'
import { clinic, navLinks, services } from '@/lib/site-data'

export function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                <Tooth className="h-5 w-5" />
              </span>
              <span className="flex flex-col leading-none">
                <span className="font-heading text-lg font-extrabold">
                  {clinic.name}
                </span>
                <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-accent">
                  {clinic.tagline}
                </span>
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-background/70">
              Trusted family dental care in Sribhumi with experienced doctors,
              advanced technology and compassionate treatment.
            </p>
            <div className="mt-4 flex items-center gap-1.5 text-sm">
              <Star className="h-4 w-4 fill-gold text-gold" />
              <span className="font-semibold">{clinic.rating}/5</span>
              <span className="text-background/60">· {clinic.reviews} reviews</span>
            </div>
          </div>

          <div>
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-background/90">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-background/70 transition-colors hover:text-accent"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-background/90">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5">
              {services.slice(0, 6).map((s) => (
                <li key={s.title}>
                  <a
                    href="#services"
                    className="text-sm text-background/70 transition-colors hover:text-accent"
                  >
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-background/90">
              Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-background/70">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 flex-none text-accent" />
                <span>
                  {clinic.address.line1}, {clinic.address.line2},{' '}
                  {clinic.address.line3}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 flex-none text-accent" />
                <a href={clinic.phoneHref} className="hover:text-accent">
                  {clinic.phone}
                </a>
              </li>
            </ul>
            <div className="mt-4 flex gap-3">
              <a
                href={clinic.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-background/10 transition-colors hover:bg-accent hover:text-primary-foreground"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href={clinic.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-background/10 transition-colors hover:bg-accent hover:text-primary-foreground"
              >
                <MessageCircle className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-background/10 pt-6 text-center text-sm text-background/60 sm:flex-row sm:text-left">
          <p>
            © {new Date().getFullYear()} {clinic.name} – {clinic.tagline}. All
            rights reserved.
          </p>
          <p>Crafted with care for healthier smiles.</p>
        </div>
      </div>
    </footer>
  )
}

function Tooth({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 5.5c-1.5-1.4-3-2-4.5-2C5 3.5 3.5 5.5 3.5 8.5c0 3 1 5 1.5 8 .4 2.4 1 4 2 4s1.2-2 1.7-4c.4-1.6.8-2.5 1.8-2.5s1.4.9 1.8 2.5c.5 2 .7 4 1.7 4s1.6-1.6 2-4c.5-3 1.5-5 1.5-8 0-3-1.5-5-4-5-1.5 0-3 .6-4.5 2Z" />
    </svg>
  )
}
