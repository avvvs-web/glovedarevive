/**
 * Treatment menu from the Gloveda Revive brochure (Sept 2026).
 * Prices are not in the brochure: set `priceFrom` (INR) once confirmed and the
 * site, structured data and llms.txt pick it up automatically.
 */
export type TreatmentCategory = "face" | "hair" | "eyes-feet";

export type Treatment = {
  slug: string;
  name: string;
  category: TreatmentCategory;
  /** One sentence, from the brochure. Used for cards, meta descriptions and answers. */
  summary: string;
  /** Answer-first paragraph for the detail page. */
  description: string;
  concerns: string[];
  involves: string[];
  image: { src: string; alt: string };
  priceFrom?: number;
};

export const categories: Record<TreatmentCategory, {
  label: string;
  title: string;
  intro: string;
  /** Shorter title and line for the partnership home page. */
  pitch: { title: string; intro: string };
  image: { src: string; alt: string };
}> = {
  face: {
    image: { src: "/images/saffron-mask-application.jpg", alt: "A saffron Ayurvedic mask brushed onto a client's face" },
    label: "Face",
    title: "Signature Ayur-Medi facials",
    intro: "Doctor-led facials that pair Ayurvedic formulations with modern skin technology.",
    pitch: { title: "Signature Ayur-Medi facial treatments", intro: "Combining Ayurvedic formulations with modern skin technology." },
  },
  hair: {
    image: { src: "/images/scalp-serum-treatment.jpg", alt: "A doctor applying an Ayurvedic serum to a client's scalp" },
    label: "Hair & scalp",
    title: "Hair care therapies",
    intro: "Scalp-first Ayurvedic treatments for hair fall, dandruff and thinning.",
    pitch: {
      title: "Hair and scalp therapies",
      intro: "Combining Ayurvedic formulations with modern scalp technology for hair fall, dandruff and thinning.",
    },
  },
  "eyes-feet": {
    image: { src: "/images/rose-petal-foot-ritual.jpg", alt: "Feet resting in a rose-petal foot ritual" },
    label: "Eyes, hands & feet",
    title: "Revive rituals",
    intro: "Short, restorative treatments for tired eyes, hands and feet.",
    pitch: { title: "Revive treatments", intro: "Quick, restorative treatments for tired eyes, hands and feet." },
  },
};

const img = {
  doctorFacial: { src: "/images/doctor-led-facial.jpg", alt: "A Gloveda doctor treating a client's skin with a medi-facial wand" },
  treatmentRoom: { src: "/images/facial-treatment-room.jpg", alt: "A Gloveda doctor cleansing a client's face during a medi-facial" },
  saffron: { src: "/images/saffron-mask-application.jpg", alt: "A saffron Ayurvedic mask brushed onto a client's face" },
  led: { src: "/images/led-light-therapy.jpg", alt: "A client resting under an LED light therapy mask" },
  ritual: { src: "/images/lotus-ritual.jpg", alt: "Lotus flowers and Ayurvedic preparations on a brass plate" },
  scalpSerum: { src: "/images/scalp-serum-treatment.jpg", alt: "A doctor applying an Ayurvedic serum to a client's scalp" },
  scalpCloseup: { src: "/images/scalp-dropper-closeup.jpg", alt: "Close-up of an Ayurvedic scalp serum applied with a dropper" },
  foot: { src: "/images/rose-petal-foot-ritual.jpg", alt: "Feet resting in a rose-petal foot ritual" },
};

export const treatments: Treatment[] = [
  {
    slug: "saffron-glow-facial",
    name: "Gloveda Saffron Glow Facial with Needle-Free Mesotherapy",
    category: "face",
    summary: "A saffron-infused glow ritual paired with mesoelectroporation technology.",
    description:
      "The Saffron Glow Facial uses needle-free mesotherapy (mesoelectroporation) to carry a saffron-based Ayurvedic gel deeper into the skin. It is designed to even out skin tone and hydrate, leaving a healthy, lasting glow without injections.",
    concerns: ["Dull skin", "Uneven skin tone", "Dehydration"],
    involves: ["Skin assessment", "Saffron gel infusion", "Needle-free mesoelectroporation"],
    image: img.saffron,
  },
  {
    slug: "kamsya-wand-detox-glow-facial",
    name: "Gloveda Kamsya Wand Detox & Glow Facial",
    category: "face",
    summary: "A purifying facial with a traditional Kamsya wand massage that leaves skin refreshed, relaxed and rejuvenated.",
    description:
      "This facial combines deep cleansing with a massage using a Kamsya (bell-metal) wand, a traditional Ayurvedic tool used to calm and balance the skin. It suits anyone who wants a detoxifying, relaxing facial with a natural glow.",
    concerns: ["Tired skin", "Stress", "Loss of glow"],
    involves: ["Purifying cleanse", "Kamsya wand massage", "Ayurvedic glow pack"],
    image: img.ritual,
  },
  {
    slug: "radiance-clean-up-facial",
    name: "Gloveda Radiance Clean-Up Facial",
    category: "face",
    summary: "A refreshing deep-clean facial designed to redefine the skin's appearance.",
    description:
      "A quick, deep-cleaning facial that clears built-up dirt and oil and brightens the skin. It is a good first visit and an easy monthly routine.",
    concerns: ["Clogged pores", "Dullness", "Routine maintenance"],
    involves: ["Deep cleanse", "Exfoliation", "Brightening Ayurvedic pack"],
    image: img.treatmentRoom,
  },
  {
    slug: "advanced-de-tan-resurfacing-facial",
    name: "Gloveda Advanced De-tan Resurfacing Facial",
    category: "face",
    summary: "A revitalising treatment combining de-tan care with microdermabrasion.",
    description:
      "The De-tan Resurfacing Facial combines microdermabrasion with an Ayurvedic de-tan treatment to lift sun tan and dead skin, revealing smoother, more even skin.",
    concerns: ["Sun tan", "Rough texture", "Uneven tone"],
    involves: ["Microdermabrasion", "Ayurvedic de-tan pack", "Soothing finish"],
    image: img.doctorFacial,
  },
  {
    slug: "acne-clear-facial",
    name: "Gloveda Acne Clear Facial with Ayur-Medi Infusion",
    category: "face",
    summary: "A clarifying facial for acne-prone skin that combines Ayurvedic care with gentle medi-suction for deeply cleansed, clear skin.",
    description:
      "Made for acne-prone skin, this facial uses gentle medi-suction to unclog pores and an Ayurvedic infusion to calm inflammation. It helps control breakouts and supports a clearer complexion over a course of sessions.",
    concerns: ["Acne", "Blocked pores", "Oily skin"],
    involves: ["Gentle medi-suction", "Ayur-Medi infusion", "Calming pack"],
    image: img.treatmentRoom,
  },
  {
    slug: "ayurhydra-infusion-facial",
    name: "Gloveda Ayurhydra Infusion Facial",
    category: "face",
    summary: "An intensive hydration ritual that deeply cleanses, replenishes and revives skin for a soft, fresh, healthy-looking glow.",
    description:
      "An intensive hydration facial for dry or tired skin. It cleanses, then infuses Ayurvedic hydrating formulations so skin feels soft, plump and refreshed.",
    concerns: ["Dry skin", "Tired skin", "Fine dryness lines"],
    involves: ["Deep cleanse", "Hydrating Ayurvedic infusion", "Moisture seal"],
    image: img.saffron,
  },
  {
    slug: "glowlift-contour-facial",
    name: "Gloveda Glowlift Contour Facial",
    category: "face",
    summary: "A sculpting, revitalising facial for the face and neck, with Marma point massage for a refreshed, contoured look.",
    description:
      "The Glowlift Contour Facial works on the face and neck and includes Marma point massage, an Ayurvedic technique that targets key energy points. It relaxes facial muscles and gives a lifted, contoured look.",
    concerns: ["Loss of firmness", "Puffiness", "Tension"],
    involves: ["Face and neck treatment", "Marma point massage", "Contouring pack"],
    image: img.doctorFacial,
  },
  {
    slug: "collagen-restore-microneedling-facial",
    name: "Gloveda Collagen Restore Facial with Microneedling",
    category: "face",
    summary: "An advanced skin-rejuvenation ritual with microneedling for smoother, firmer, more youthful-looking skin.",
    description:
      "This anti-ageing facial uses microneedling to support the skin's own collagen, combined with Ayurvedic actives. It is recommended as a course for smoother, firmer-looking skin. Your doctor will check suitability first.",
    concerns: ["Fine lines", "Ageing skin", "Texture and scars"],
    involves: ["Doctor consultation", "Microneedling", "Ayurvedic recovery care"],
    image: img.led,
  },
  {
    slug: "hairfall-treatment",
    name: "Gloveda Hairfall Treatment",
    category: "hair",
    summary: "A purifying scalp ritual designed to cleanse away buildup and refresh the scalp.",
    description:
      "Healthy hair starts with a clean scalp. This treatment clears buildup and refreshes the scalp with Ayurvedic formulations to support stronger roots and reduce hair fall.",
    concerns: ["Hair fall", "Scalp buildup", "Weak roots"],
    involves: ["Scalp cleanse", "Ayurvedic scalp therapy", "Home-care advice"],
    image: img.scalpCloseup,
  },
  {
    slug: "anti-dandruff-scalp-revival",
    name: "Gloveda Anti-Dandruff Scalp Revival",
    category: "hair",
    summary: "An advanced Ayurvedic scalp treatment combining exfoliation, meso-jet and meso combing.",
    description:
      "An advanced scalp treatment for dandruff and flaking. It exfoliates the scalp, then uses meso-jet and meso combing to deliver Ayurvedic actives where they are needed.",
    concerns: ["Dandruff", "Itchy scalp", "Flaking"],
    involves: ["Scalp exfoliation", "Meso-jet infusion", "Meso combing"],
    image: img.scalpSerum,
  },
  {
    slug: "keshavive-hair-root-revival",
    name: "Gloveda KeshaVive Hair Root Revival Treatment",
    category: "hair",
    summary: "A specialised scalp treatment for concerns such as hair thinning and early-stage baldness.",
    description:
      "KeshaVive is our most focused hair treatment, designed for thinning hair and early-stage baldness. It works at the root with Ayurvedic formulations and is best followed as a course after a doctor's assessment.",
    concerns: ["Hair thinning", "Early-stage baldness", "Receding hairline"],
    involves: ["Doctor assessment", "Root-level scalp therapy", "Course plan"],
    image: img.scalpCloseup,
  },
  {
    slug: "eye-revive",
    name: "Gloveda Eye Revive",
    category: "eyes-feet",
    summary: "Refreshes and revitalises the delicate eye area for a more rested look.",
    description:
      "A gentle treatment for the delicate skin around the eyes. It eases puffiness and tiredness for a brighter, more rested look, and pairs well with any facial.",
    concerns: ["Tired eyes", "Puffiness", "Dark circles"],
    involves: ["Gentle cleanse", "Ayurvedic eye care", "Cooling finish"],
    image: img.led,
  },
  {
    // DRAFT: the content doc names Hand Revive but gives no description. Confirm with the clinic.
    slug: "hand-revive",
    name: "Gloveda Hand Revive",
    category: "eyes-feet",
    summary: "Relaxing hand care that soothes tired hands and leaves them soft and refreshed.",
    description:
      "Ayurvedic hand care that cleanses, softens and relaxes tired hands. A simple way to care for hands that work hard all week.",
    concerns: ["Tired hands", "Dry skin", "Stress"],
    involves: ["Hand soak and cleanse", "Ayurvedic massage", "Softening care"],
    image: img.ritual,
  },
  {
    slug: "foot-revive",
    name: "Gloveda Foot Revive",
    category: "eyes-feet",
    summary: "Relaxing foot care that soothes tired feet and leaves them rejuvenated.",
    description:
      "Ayurvedic foot care that soothes, softens and relaxes tired feet. A simple way to unwind after a long week on your feet.",
    concerns: ["Tired feet", "Dry heels", "Stress"],
    involves: ["Foot soak and cleanse", "Ayurvedic massage", "Softening care"],
    image: img.foot,
  },
];

export function getTreatment(slug: string) {
  return treatments.find((t) => t.slug === slug);
}

export function treatmentsByCategory(category: TreatmentCategory) {
  return treatments.filter((t) => t.category === category);
}

export function shortName(t: Treatment) {
  return t.name.replace(/^Gloveda\s+/, "");
}

/** The hero's concern counter: what people ask about, mapped to the treatment made for it. */
export const concernMap: { concern: string; slug: string }[] = [
  { concern: "Acne", slug: "acne-clear-facial" },
  { concern: "Dull skin", slug: "saffron-glow-facial" },
  { concern: "Sun tan", slug: "advanced-de-tan-resurfacing-facial" },
  { concern: "Dry skin", slug: "ayurhydra-infusion-facial" },
  { concern: "Fine lines", slug: "collagen-restore-microneedling-facial" },
  { concern: "Hair fall", slug: "hairfall-treatment" },
  { concern: "Dandruff", slug: "anti-dandruff-scalp-revival" },
  { concern: "Thinning hair", slug: "keshavive-hair-root-revival" },
  { concern: "Tired eyes", slug: "eye-revive" },
];
