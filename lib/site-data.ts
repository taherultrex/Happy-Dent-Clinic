export const clinic = {
  name: 'HAPPY DENT',
  tagline: 'Family Dental Clinic',
  rating: 4.8,
  reviews: 122,
  phone: '+91 60003 71861',
  phoneHref: 'tel:+916000371861',
  whatsappHref: 'https://wa.me/916000371861',
  instagram: 'https://instagram.com',
  address: {
    line1: 'NH 37, Karimganj–Silchar Road',
    line2: 'Near Badarpur Petrol Pump',
    line3: 'Sribhumi, Chapra, Assam 788806',
  },
  hours: [
    { day: 'Monday – Saturday', time: '9:00 AM – 8:00 PM' },
    { day: 'Sunday', time: '10:00 AM – 2:00 PM' },
  ],
}

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
]

export const services = [
  {
    title: 'Root Canal Treatment',
    description:
      'Painless, precise RCT performed under a dental microscope to save your natural tooth.',
    icon: 'Sparkles',
  },
  {
    title: 'Dental Implants',
    description:
      'Permanent, natural-looking tooth replacement that restores full function and confidence.',
    icon: 'Anchor',
  },
  {
    title: 'Teeth Whitening',
    description:
      'Professional whitening for a brighter, more radiant smile in a single visit.',
    icon: 'Star',
  },
  {
    title: 'Smile Makeover',
    description:
      'A custom-designed treatment plan to transform the shape, colour and alignment of your smile.',
    icon: 'Smile',
  },
  {
    title: 'Dental Cleaning',
    description:
      'Gentle scaling and polishing to keep your gums healthy and your teeth sparkling.',
    icon: 'Wind',
  },
  {
    title: 'Dental Fillings',
    description:
      'Tooth-coloured fillings that repair decay while blending seamlessly with your teeth.',
    icon: 'CircleDot',
  },
  {
    title: 'Tooth Extraction',
    description:
      'Safe, comfortable extractions with careful aftercare guidance for quick healing.',
    icon: 'Scissors',
  },
  {
    title: 'Braces & Aligners',
    description:
      'Modern braces and clear aligners to straighten teeth for every age group.',
    icon: 'AlignHorizontalDistributeCenter',
  },
  {
    title: "Children's Dentistry",
    description:
      'Friendly, fear-free dental care designed especially for our youngest patients.',
    icon: 'Baby',
  },
  {
    title: 'Cosmetic Dentistry',
    description:
      'Veneers, bonding and aesthetic treatments for a flawless, camera-ready smile.',
    icon: 'Gem',
  },
]

export const whyChooseUs = [
  { title: 'Experienced Doctors', icon: 'GraduationCap' },
  { title: 'Advanced Dental Microscope', icon: 'Microscope' },
  { title: 'Modern Technology', icon: 'Cpu' },
  { title: 'Pain-Free Treatment', icon: 'HeartHandshake' },
  { title: 'Friendly Staff', icon: 'Users' },
  { title: 'Patient-Centered Care', icon: 'Heart' },
  { title: 'Sterilized Equipment', icon: 'ShieldCheck' },
  { title: 'Affordable Treatment', icon: 'BadgeIndianRupee' },
]

export const stats = [
  { value: 122, suffix: '+', label: 'Google Reviews' },
  { value: 4.8, suffix: '★', label: 'Average Rating', decimals: 1 },
  { value: 100, suffix: '%', label: 'Patient Focus' },
  { value: 10, suffix: '+', label: 'Dental Services' },
]

export const testimonials = [
  {
    quote:
      'Excellent patient support for any discomfort. I will definitely recommend them.',
    name: 'Verified Patient',
    source: 'Google Review',
  },
  {
    quote:
      "I'm thoroughly impressed with the dental care I received at this clinic.",
    name: 'Verified Patient',
    source: 'Google Review',
  },
  {
    quote:
      'Very good service. My RCT was completed successfully by an experienced doctor.',
    name: 'Verified Patient',
    source: 'Google Review',
  },
  {
    quote:
      'Clean, modern and welcoming. The staff made my whole family feel comfortable.',
    name: 'Verified Patient',
    source: 'Google Review',
  },
]

export const gallery = [
  { src: '/images/gallery-exterior.webp', alt: 'HAPPY DENT clinic exterior', label: 'Clinic Exterior' },
  { src: '/images/gallery-reception.webp', alt: 'Clinic reception and waiting area', label: 'Reception' },
  { src: '/images/gallery-treatment.webp', alt: 'Modern dental treatment room', label: 'Treatment Room' },
  { src: '/images/gallery-equipment.webp', alt: 'Advanced dental equipment', label: 'Equipment' },
  { src: '/images/gallery-team.webp', alt: 'HAPPY DENT dental team', label: 'Our Team' },
  { src: '/images/gallery-smile.webp', alt: 'Happy family with healthy smiles', label: 'Smile Transformations' },
]

export const faqs = [
  {
    question: 'Does a root canal hurt?',
    answer:
      'Modern root canal treatment is virtually painless. We use local anaesthesia and perform the procedure under a dental microscope, so most patients feel little more than mild pressure and return to normal activity the same day.',
  },
  {
    question: 'How long does treatment take?',
    answer:
      'It depends on the procedure. A cleaning or filling usually takes 30–45 minutes, while treatments like implants or a full smile makeover are planned across a few comfortable visits. We always share a clear timeline before we begin.',
  },
  {
    question: 'Do I need an appointment?',
    answer:
      'We recommend booking an appointment so we can reserve dedicated time for you and minimise waiting. You can book online, call us, or message us on WhatsApp. Walk-ins are welcome whenever our schedule allows.',
  },
  {
    question: 'Do you treat children?',
    answer:
      "Absolutely. Children's dentistry is one of our specialities. Our team creates a calm, friendly environment so young patients build healthy dental habits without fear.",
  },
  {
    question: 'Do you offer emergency dental care?',
    answer:
      'Yes. If you are in pain or have had a dental injury, call us right away. We prioritise dental emergencies and will do everything we can to see you as quickly as possible.',
  },
]

export const treatmentOptions = [
  'Root Canal Treatment',
  'Dental Implants',
  'Teeth Whitening',
  'Smile Makeover',
  'Dental Cleaning',
  'Braces & Aligners',
  "Children's Dentistry",
  'General Consultation',
]
