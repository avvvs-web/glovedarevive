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
  /** The Vaidya Sala's own site, and its speciality clinic in Kozhikode. */
  parentUrl: "https://avvvs.com",
  specialityClinicUrl: "https://clinic.avvvs.com",
  category: "Ayur-Medi Cosmetic Clinic & Treatment Centre",
  tagline: "Ayurvedic skin & hair care for everyday life",
  description:
    "Gloveda Revive is an Ayur-Medi cosmetic clinic franchise from the house of Arya Vaidya Vilasini Vaidya Sala (est. 1921), first established at AVVVS Ayur Speciality Clinic, Kozhikode. Doctor-led Ayurvedic facials and hair and scalp therapies that combine traditional formulations with modern skin and hair care technologies, at everyday prices.",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://revive.gloveda.co").replace(/\/$/, ""),
  founded: 1921,
  yearsOfLegacy: "105+",
  phone: "+91 90744 19074",
  phoneE164: "+919074419074",
  whatsapp: "919074419074",
  /** Partnership / franchise enquiries (home page partner section) */
  partnerPhone: "+91 80892 02092",
  partnerPhoneE164: "+918089202092",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || undefined,
  sisterBrand: { name: "Gloveda Experience", url: "https://experience.gloveda.co" },
  /** The rest of the Gloveda family, linked from the footer so the sites read as one family. */
  family: [
    { name: "Gloveda", url: "https://gloveda.co" },
    { name: "Gloveda Herbals", url: "https://herbals.gloveda.co" },
    { name: "Gloveda Experience", url: "https://experience.gloveda.co" },
  ],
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
  "Kerala Ayurveda",
  "Visible results",
  "Chemical-free care",
  "Skin, hair & wellness",
] as const;

/** "Our story" — adapted from Gloveda Experience for an everyday audience. */
export const story = {
  eyebrow: "Our story",
  title: "A century of Ayurveda for your skin and hair",
  lead:
    "Gloveda Revive takes over a hundred years of Ayurvedic medical expertise and turns it into skin and hair care that is effective, accessible and rooted in tradition.",
  body: [
    "We come from the Arya Vaidya Vilasini Vaidya Sala in Kozhikode, an Ayurvedic institution that has served the people of Kerala since 1921.",
    "Every treatment is doctor-led and uses Ayurvedic formulations made in our own GMP-certified manufacturing facility in Kozhikode, so you can trust the quality of every treatment, at every visit.",
  ],
  points: [
    "Doctor-led Ayurvedic formulations",
    "Noticeable results, often from the very first session",
    "Ayurveda combined with modern skin and hair care technology",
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
      title: "Comfortable",
      subtitle: "Clinic you can return to",
      text: "A calm, clean clinic with clinical standards, made for a regular routine.",
    },
  ],
} as const;

export const reasons = [
  {
    title: "100% natural formulations",
    text: "Treatments use herbal Ayurvedic formulations from our own manufacturing unit. They are gentle, non-invasive and made for long-term skin and hair health.",
  },
  {
    title: "Results you can see",
    text: "Result-driven Ayurvedic cosmetology with minimal downtime. Many clients notice a difference in their skin or scalp after the first session.",
  },
] as const;

export const promise = {
  eyebrow: "Our promise",
  title: ["Ancient wisdom.", "Modern care."],
  text: "Every Gloveda Revive treatment is grounded in Ayurvedic science and delivered with doctor-supervised care.",
  tags: ["Authentic formulations", "Doctor-supervised care", "Affordable wellness"],
} as const;

/** Four pillars — Experience's "Exclusivity" becomes "Access" for Revive. */
export const pillars = [
  { title: "Results", text: "Visible results from the first session, with progress tracked as you go." },
  { title: "Access", text: "Ayurveda, advanced with modern technology, made accessible and close to home." },
  { title: "Trust", text: "Formulated by physicians and built on generations of trust." },
  { title: "Authenticity", text: "Rooted in over 105 years of Ayurvedic healing from Kozhikode, Kerala." },
] as const;

export const heritage = {
  quote:
    "Founded by Kaloor Neelakandan Vaidyar, Arya Vaidya Vilasini Vaidya Sala has served the people of Kerala for 105 years, carried forward by his family through four generations.",
  timeline: [
    { when: "1921", text: "Arya Vaidya Vilasini Vaidya Sala is founded in Kozhikode." },
    { when: "Decades", text: "Clinical Ayurvedic practice and the refinement of classical and proprietary formulations, now over 300, in our own GMP-certified manufacturing facility." },
    { when: "Gloveda Herbals", text: "Our Ayurvedic skin and hair care brand, rooted in nature and generations of wisdom." },
    { when: "Gloveda Experience", text: "Luxury Ayur-Medi cosmetic clinics at standalone destinations, five-star properties and high-end Ayurvedic resorts." },
    { when: "Today", text: "Gloveda Revive, first established at AVVVS Ayur Speciality Clinic in Kozhikode, brings the same care to standalone clinics, premium resorts and hospitals." },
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
    "We are expanding across Kerala and beyond. Partner with us to run a Revive clinic or add a Revive treatment room to your existing resort, hospital or wellness centre.",
  benefits: [
    { title: "Proven formulations", text: "Proprietary Ayurvedic blends from our own manufacturing unit." },
    { title: "SOPs and doctor-guided protocols", text: "Every treatment standardised, with physician oversight." },
    { title: "Team and operations support", text: "Initial training, regular refreshers and quality checks for your team." },
    { title: "A trusted heritage brand", text: "105+ years of AVVVS reputation, working for your location from day one." },
    { title: "Retail products for home care", text: "Take home our Gloveda Ayurvedic skin and hair care products, so the care continues at home and clients keep coming back." },
  ],
  pathways: [
    { title: "A Revive clinic", text: "Run a full standalone Gloveda Revive clinic in your town, under our name and protocols." },
    { title: "Premium Ayurvedic resorts and wellness centres", text: "Elevate your guest experience with doctor-led Ayurvedic cosmetology." },
    { title: "Leading hospitals and treatment centres", text: "Offer Ayurvedic skin and hair care as a department of its own." },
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
