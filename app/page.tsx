import { Navbar } from '@/components/site/navbar'
import { Hero } from '@/components/site/hero'
import { TrustStats } from '@/components/site/trust-stats'
import { Services } from '@/components/site/services'
import { WhyChooseUs } from '@/components/site/why-choose-us'
import { About } from '@/components/site/about'
import { BeforeAfter } from '@/components/site/before-after'
import { Testimonials } from '@/components/site/testimonials'
import { Gallery } from '@/components/site/gallery'
import { Faq } from '@/components/site/faq'
import { Appointment } from '@/components/site/appointment'
import { Contact } from '@/components/site/contact'
import { Footer } from '@/components/site/footer'
import { FloatingActions } from '@/components/site/floating-actions'
import { clinic, faqs } from '@/lib/site-data'

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Dentist',
  name: 'HAPPY DENT – Family Dental Clinic',
  image: 'https://happydent-clinic.example.com/images/gallery-exterior.png',
  '@id': 'https://happydent-clinic.example.com',
  url: 'https://happydent-clinic.example.com',
  telephone: clinic.phone,
  priceRange: '₹₹',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'NH 37, Karimganj–Silchar Road, Near Badarpur Petrol Pump',
    addressLocality: 'Sribhumi, Chapra',
    addressRegion: 'Assam',
    postalCode: '788806',
    addressCountry: 'IN',
  },
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: clinic.rating,
    reviewCount: clinic.reviews,
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: [
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday',
      ],
      opens: '09:00',
      closes: '20:00',
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: 'Sunday',
      opens: '10:00',
      closes: '14:00',
    },
  ],
}

const faqLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({
    '@type': 'Question',
    name: f.question,
    acceptedAnswer: { '@type': 'Answer', text: f.answer },
  })),
}

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
      />
      <Navbar />
      <main>
        <Hero />
        <TrustStats />
        <Services />
        <WhyChooseUs />
        <About />
        <BeforeAfter />
        <Testimonials />
        <Gallery />
        <Faq />
        <Appointment />
        <Contact />
      </main>
      <Footer />
      <FloatingActions />
    </>
  )
}
