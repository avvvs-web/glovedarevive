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
    q: "Where is Gloveda Revive located?",
    a: "Gloveda Revive was first established at AVVVS Ayur Speciality Clinic, 3rd floor, Kaloor Central, Annie Hall Road, opposite Kozhikode Railway Station, Kozhikode 673002. There is also a clinic at Uthamam Building, 2nd floor, South Bazar, Kannur 670002. New locations are listed on the Clinics page as they open.",
  },
  {
    q: "How do I book an appointment?",
    a: `Call or WhatsApp +91 99469 29448 for the Kozhikode branch and ${site.phone} for the Kannur branch, or send the booking form on this website and the clinic will call you back to confirm a time.`,
  },
  {
    q: "Are Gloveda Revive treatments natural?",
    a: "Yes. Gloveda Revive treatments use 100% natural Ayurvedic formulations made in the AVVVS manufacturing unit, backed by over 105 years of Ayurvedic expertise. They are gentle, non-invasive and free from harsh chemicals.",
  },
  {
    q: "Who performs the treatments?",
    a: "An Ayurvedic doctor takes your history, assesses your skin, scalp and general health, and recommends the treatment that suits your needs. The doctor carries out the procedures, with trained therapists assisting when needed.",
  },
  {
    q: "When will I see results?",
    a: "Many clients notice a difference after the first session. Concerns like acne, hair fall and pigmentation usually need a longer, consistent course, planned by your doctor around your lifestyle, habits and health needs.",
  },
  {
    q: "Which treatment is best for acne-prone skin?",
    a: "The Gloveda Acne Clear Facial with Ayur-Medi Infusion is made for acne-prone skin. It uses gentle medi-suction and an Ayurvedic infusion to unclog pores and calm inflammation. Please note that the right acne treatment depends on the type of acne, its underlying causes and your daily habits, so the treatment is planned to suit your skin's needs.",
  },
  {
    q: "Do you treat hair fall and thinning hair?",
    a: "Yes. The Hairfall Treatment cleanses and strengthens the scalp, and the KeshaVive Hair Root Revival Treatment is designed for hair thinning and early-stage baldness.",
  },
  {
    q: "Does Gloveda Revive offer Panchakarma and other Ayurvedic treatments?",
    a: "Gloveda Revive is usually set up as an Ayur-Medi cosmetic clinic within hospitals and premium resorts. As a standalone clinic, Panchakarma and other treatments and facilities can be added after further discussion. Our Kannur centre is an example: it was built with an Ayur-Medi cosmetic clinic as well as a treatment centre for Panchakarma.",
  },
  {
    q: "Can I open a Gloveda Revive centre?",
    a: "Yes. Clinic owners, resorts, wellness centres, hospitals and treatment centres can all partner with us. You can run a full Revive clinic, add a Revive treatment room, or add an Ayurvedic skin and hair clinic within your hospital or centre.",
  },
];

/** Questions partners (clinic owners, resorts, hospitals) ask. Shown on the partnership home page. */
export const partnerFaqs: { q: string; a: string }[] = [
  {
    q: "Who can become a Gloveda Revive partner?",
    a: "Clinic owners, resorts, wellness centres, hospitals and treatment centres can all partner with us. You can run a full Revive clinic, add a Revive treatment room, or add an Ayurvedic skin and hair clinic within your hospital or centre.",
  },
  {
    q: "What does a Gloveda Revive partner receive?",
    a: "Partners receive proprietary Ayurvedic formulations, SOPs with doctor-guided protocols, team training and operations support, and Gloveda, our Ayurvedic skin and hair care brand, with products available for retail sale.",
  },
  {
    q: "How much does a Gloveda Revive partnership cost?",
    a: "It depends on the format (a full clinic or a treatment room) and your location. After a first conversation, our team shares the partnership model, costs and timelines for your site.",
  },
  {
    q: "How do I start a partnership?",
    a: "Send the partnership form on this page or call +91 90744 19074. Our team will contact you to understand your location and plans.",
  },
];
