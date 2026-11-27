import { site } from "./site";

/**
 * Answer-first FAQ. Each answer opens with a direct, quotable sentence so
 * search engines and AI assistants can lift it as-is (AEO/GEO). Rendered on
 * /faq and the home page, and emitted as FAQPage structured data.
 */
export const faqs: { q: string; a: string }[] = [
  {
    q: "What is Gloveda Revive?",
    a: `Gloveda Revive is an Ayur-Medi cosmetic clinic franchise from ${site.legalParent}, an Ayurvedic practice in Kozhikode, Kerala, founded in 1921. It was first established at AVVVS Ayur Speciality Clinic, Kozhikode, and combines traditional Ayurvedic formulations with modern skin and hair care technologies at everyday prices.`,
  },
  {
    q: "How is Gloveda Revive different from Gloveda Experience?",
    a: "Both brands use the same Ayurvedic heritage and formulations. Gloveda Experience runs luxury treatment centres inside premium resorts. Gloveda Revive is a neighbourhood clinic with accessible pricing, built for regular visits.",
  },
  {
    q: "Where is Gloveda Revive located?",
    a: "Gloveda Revive was first established at AVVVS Ayur Speciality Clinic, 3rd floor, Kaloor Central, Annie Hall Road, opposite Kozhikode Railway Station, Kozhikode 673002. There is also a clinic at Uthamam Building, 2nd floor, South Bazar, Kannur 670002. New locations are listed on the Clinics page as they open.",
  },
  {
    q: "How do I book an appointment?",
    a: `Call or WhatsApp ${site.phone}, or send the booking form on this website and the clinic will call you back to confirm a time.`,
  },
  {
    q: "Are Gloveda Revive treatments natural?",
    a: "Yes. Treatments use 100% natural Ayurvedic formulations made in the AVVVS manufacturing unit, which has over 100 years of experience. They are gentle, non-invasive and free from harsh chemicals.",
  },
  {
    q: "Who performs the treatments?",
    a: "Treatments are doctor-led. An Ayurvedic doctor assesses your skin or scalp and your constitution, then trained therapists carry out the treatment under supervision.",
  },
  {
    q: "When will I see results?",
    a: "Many clients notice a difference after the first session. Concerns such as acne, hair fall or pigmentation usually need a short course, which your doctor will plan with you.",
  },
  {
    q: "How much do treatments cost?",
    a: "Gloveda Revive is priced for regular care rather than one-off luxury visits. Prices vary by treatment and clinic, so call or WhatsApp the clinic for the current price list.",
  },
  {
    q: "What is a Prakriti-based treatment?",
    a: "Prakriti is your Ayurvedic body constitution, described as Vata, Pitta or Kapha. We consider your Prakriti and skin type when recommending a treatment so it suits you and the results last.",
  },
  {
    q: "Which treatment is best for acne-prone skin?",
    a: "The Gloveda Acne Clear Facial with Ayur-Medi Infusion is made for acne-prone skin. It uses gentle medi-suction and an Ayurvedic infusion to unclog pores and calm inflammation.",
  },
  {
    q: "Do you treat hair fall and thinning hair?",
    a: "Yes. The Hairfall Treatment cleanses and strengthens the scalp, and the KeshaVive Hair Root Revival Treatment is designed for hair thinning and early-stage baldness.",
  },
  {
    q: "Does Gloveda Revive offer Panchakarma and other Ayurvedic treatments?",
    a: "Yes. Alongside cosmetic care, the Ayurvedic centre runs speciality clinics for headache, pain management, women's health, skin and hair care, obesity management and Panchakarma therapies.",
  },
  {
    q: "Can I open a Gloveda Revive centre?",
    a: "Yes. Gloveda Revive partners with clinic owners, salons, spas and wellness centres. Send the partnership form on the home page and our team will contact you.",
  },
];

/** Questions partners (clinic owners, salons, spas) ask. Shown on the partnership home page. */
export const partnerFaqs: { q: string; a: string }[] = [
  {
    q: "Who can become a Gloveda Revive partner?",
    a: "Clinic owners who want to run a full Gloveda Revive clinic, salons and spas adding a Revive treatment room, Ayurveda and wellness centres, and hospitals or polyclinics offering Ayurvedic skin and hair care.",
  },
  {
    q: "What does a Gloveda Revive partner receive?",
    a: "Proprietary Ayurvedic formulations from the AVVVS manufacturing unit, SOPs with doctor-supported protocols, staff training and operations support, the Gloveda brand, and retail products for clients' home care.",
  },
  {
    q: "How much does a Gloveda Revive partnership cost?",
    a: "It depends on the format (a full clinic or a treatment room) and your location. After a first conversation, our team shares the partnership model, costs and timelines for your site.",
  },
  {
    q: "How is Gloveda Revive different from Gloveda Experience?",
    a: "Both brands use the same Ayurvedic heritage and formulations. Gloveda Experience runs luxury treatment centres inside premium resorts. Gloveda Revive is a neighbourhood clinic with accessible pricing, built for regular visits.",
  },
  {
    q: "How do I start a partnership?",
    a: "Send the partnership form on this page or call +91 90744 19074. Our team will contact you to understand your location and plans.",
  },
];
