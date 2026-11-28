/**
 * Brand-level facts. Everything here is sourced from the Gloveda Revive
 * brochure (Sept 2026) or the Gloveda Experience site. Items marked TODO need
 * confirmation from the business before launch.
 */
export const site = {
  name: "Gloveda Revive",
  shortName: "Revive",
  legalParent: "Arya Vaidya Vilasini Vaidya Sala",
  parentShort: "AVVVS",
  category: "Ayur-Medi Cosmetic Clinic & Treatment Centre",
  tagline: "Ayurvedic skin & hair care for everyday life",
  description:
    "Gloveda Revive is an Ayur-Medi cosmetic clinic franchise from the house of Arya Vaidya Vilasini Vaidya Sala (est. 1921), first established at AVVVS Ayur Speciality Clinic, Kozhikode. Doctor-led Ayurvedic facials and hair and scalp therapies that combine traditional formulations with modern skin and hair care technologies, at everyday prices.",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.glovedarevive.com").replace(/\/$/, ""),
  founded: 1921,
  yearsOfLegacy: "105+",
  phone: "+91 90744 19074",
  phoneE164: "+919074419074",
  whatsapp: "919074419074",
  /** Partnership / franchise enquiries (home page partner section) */
  partnerPhone: "+91 80892 02092",
  partnerPhoneE164: "+918089202092",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || undefined,
  sisterBrand: { name: "Gloveda Experience", url: "https://www.glovedaexperience.com" },
  headOffice: {
    name: "Arya Vaidya Vilasini Vaidya Sala",
    street: "Kaloor Central, Annie Hall Road",
    locality: "Kozhikode",
    region: "Kerala",
    postalCode: "673002",
    country: "IN",
  },
  social: [] as string[], // TODO: add Instagram / Facebook / Google Business Profile URLs
} as const;

export const trustStats = [
  { value: "105+", label: "Years of Ayurvedic legacy" },
  { value: "100%", label: "Natural Ayurvedic formulations" },
  { value: "Doctor", label: "Led treatments" },
  { value: "ISO", label: "Certified clinic" },
] as const;

export const marqueeItems = [
  "Ayurvedic heritage",
  "105+ years of legacy",
  "Doctor-crafted formulations",
  "Prakriti-based care",
  "Kerala Ayurveda",
  "Everyday prices",
  "Visible results",
  "Chemical-free care",
  "Skin, hair & wellness",
] as const;

/** "Our story" — adapted from Gloveda Experience for an everyday audience. */
export const story = {
  eyebrow: "Our story",
  title: "A century of Ayurveda, now around the corner",
  lead:
    "Gloveda Revive takes over a hundred years of Ayurvedic medical expertise and turns it into skin, hair and wellness care that fits a normal week and a normal budget.",
  body: [
    "We come from the Arya Vaidya Vilasini Vaidya Sala in Kozhikode, an Ayurvedic practice that has treated the people of Kerala since 1921. Our sister brand, Gloveda Experience, brings the same science to luxury resorts. Revive brings it to your neighbourhood.",
    "Every treatment is doctor-led and uses Ayurvedic formulations made in our own 100+ year-old manufacturing unit, so you get the same purity and consistency whether you visit once or every month.",
  ],
  points: [
    "Doctor-led, 100% natural Ayurvedic formulations",
    "Noticeable results, often from the very first session",
    "Priced for regular visits, not special occasions",
  ],
  features: [
    {
      title: "Doctor-crafted",
      subtitle: "Ayurvedic formulations",
      text: "Each formulation is developed by Ayurvedic physicians with generations of clinical knowledge behind them.",
    },
    {
      title: "Advanced",
      subtitle: "Cosmetology technology",
      text: "Ayur-Medi infused hydra suction, microdermabrasion, microneedling, meso-electroporation and LED light therapy, alongside our formulations.",
    },
    {
      title: "Personalised",
      subtitle: "Prakriti-based care",
      text: "Your skin type and body constitution (Vata, Pitta or Kapha) guide what we recommend, so the treatment fits you.",
    },
    {
      title: "Comfortable",
      subtitle: "Clinic you can return to",
      text: "A calm, clean clinic with clinical standards and prices that make a regular routine realistic.",
    },
  ],
} as const;

export const reasons = [
  {
    title: "100% natural formulations",
    text: "Treatments use herbal Ayurvedic formulations from our own manufacturing unit. They are gentle, non-invasive and made for long-term skin and hair health.",
  },
  {
    title: "Care matched to your dosha",
    text: "We look at your skin type and constitution (Vata, Pitta or Kapha) before recommending a treatment, so results are targeted and last longer.",
  },
  {
    title: "Results you can see",
    text: "Result-driven Ayurvedic cosmetology with minimal downtime. Many clients notice a difference in their skin or scalp after the first session.",
  },
  {
    title: "Fair, everyday pricing",
    text: "Revive is built for regular care. Clinic-grade treatments are priced so you can follow a course through, not just book once.",
  },
] as const;

export const promise = {
  eyebrow: "Our promise",
  title: ["Ancient wisdom.", "Everyday results."],
  text: "Every Gloveda Revive treatment is grounded in Ayurvedic science and delivered with doctor-supervised care.",
  tags: ["Authentic formulations", "Doctor-supervised care", "Affordable wellness"],
} as const;

/** Four pillars — Experience's "Exclusivity" becomes "Access" for Revive. */
export const pillars = [
  { title: "Results", text: "Visible outcomes from the first sessions, tracked over a course of care." },
  { title: "Access", text: "Clinic-grade Ayurveda at prices made for regular visits, close to home." },
  { title: "Trust", text: "Doctor-backed, heritage-verified and built on generations of patient relationships." },
  { title: "Authenticity", text: "Rooted in 105+ years of unbroken Ayurvedic practice from Kozhikode, Kerala." },
] as const;

export const heritage = {
  quote:
    "Arya Vaidya Vilasini Vaidya Sala has served the people of Kerala for over a century, mastering Ayurvedic medicine through generations of dedicated physicians.",
  timeline: [
    { when: "1921", text: "Arya Vaidya Vilasini Vaidya Sala is founded in Kozhikode." },
    { when: "Decades", text: "Clinical Ayurvedic practice and formulation refinement in our own manufacturing unit." },
    { when: "Gloveda Experience", text: "The lineage enters luxury cosmetic wellness at Kerala's finest resorts." },
    { when: "Today", text: "Gloveda Revive, first established at AVVVS Ayur Speciality Clinic in Kozhikode, brings the same care to everyday clinics across Kerala." },
  ],
} as const;

export const specialityClinics = [
  { slug: "headache", name: "Headache clinic", text: "Ayurvedic assessment and therapies for recurring headaches and migraine." },
  { slug: "pain-management", name: "Pain management", text: "Care for joint, back and muscle pain using classical Ayurvedic therapies." },
  { slug: "womens-health", name: "Women's health", text: "Support for menstrual, hormonal and post-natal wellbeing." },
  { slug: "skin-hair-care", name: "Skin & hair care", text: "Medical Ayurveda for chronic skin and hair concerns, beyond cosmetic care." },
  { slug: "obesity-management", name: "Obesity management", text: "Diet, lifestyle and therapy plans for healthy, sustainable weight." },
  { slug: "panchakarma", name: "Panchakarma therapies", text: "Classical detoxification and rejuvenation therapies under physician supervision." },
] as const;

export const clinicOffers = [
  "Doctor-led advanced cosmetology technology",
  "Safe, effective, unique Ayurvedic cosmetic formulations",
  "Noticeable results even from the first session",
  "Sustainable long-term skin and hair health",
  "Anti-ageing and corrective treatments",
] as const;

/** Franchise / partner model — adapted from Experience's partnership section. */
export const partner = {
  eyebrow: "Grow with Revive",
  title: "Open a Gloveda Revive centre in your town",
  lead:
    "We are expanding across Kerala and beyond. Partner with us to run a Revive clinic or add a Revive treatment room to your existing salon, spa or Ayurveda centre.",
  benefits: [
    { title: "Proven Ayurvedic formulations", text: "Proprietary blends from our own manufacturing unit, unavailable elsewhere." },
    { title: "SOPs and doctor-supported protocols", text: "Every treatment standardised with physician oversight." },
    { title: "Staff training and operations support", text: "Onboarding, ongoing education and quality checks for your team." },
    { title: "A trusted heritage brand", text: "105+ years of AVVVS reputation working for your location from day one." },
    { title: "Retail products for home care", text: "Take-home Ayurvedic skincare that keeps clients coming back." },
  ],
  pathways: [
    { title: "A Revive clinic", text: "Run a full Gloveda Revive clinic in your town, under our name and protocols." },
    { title: "Salons and spas", text: "Add a Revive treatment room and the Ayur-Medi facial menu to your salon or spa." },
    { title: "Ayurveda and wellness centres", text: "Bring doctor-led Ayurvedic cosmetology into your existing practice." },
    { title: "Hospitals and polyclinics", text: "Offer Ayurvedic skin and hair care as a department of its own." },
  ],
} as const;

/** From the official AVVVS clinic page for Gloveda Revive. */
export const facialBenefits = [
  "Customised Ayurvedic skincare formulations",
  "Modern technologies that improve skin resurfacing and product absorption",
  "Face contouring and lymphatic drainage techniques",
  "Therapeutic facial massage that releases deep muscle tension",
  "Marma point stimulation for rejuvenation",
  "Intense hydration, nourishment and anti-ageing care",
  "Doctor-led procedures tailored to your skin",
] as const;

export const medicalDisclaimer =
  "Information on this site is general and is not a substitute for a consultation with a doctor. Treatment plans are chosen with the doctor after a consultation.";
