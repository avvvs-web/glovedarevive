# Health and quality claims: list for legal review

Version 0.1 (draft), 30 November 2026

> **Draft for review by a qualified lawyer in India. Not legal advice.**
>
> Health and cosmetic claims on a clinic website can fall under several laws and codes. Which of these apply, and how, is for counsel to decide:
> - the Drugs and Magic Remedies (Objectionable Advertisements) Act, 1954. Its Schedule lists conditions, including **obesity**, for which advertising a drug for diagnosis, cure, mitigation, treatment or prevention is restricted;
> - the Drugs and Cosmetics Rules, 1945, on advertising Ayurvedic drugs;
> - the Consumer Protection Act, 2019, and the Central Consumer Protection Authority's guidelines on misleading advertisements (2022);
> - the ASCI Code;
> - the professional conduct rules for Ayurveda practitioners.
>
> This list records what the website says today and where it says it. It does not judge whether any claim is lawful. The quoted lines are the site's own copy. Each claim can then be kept, reworded, backed with evidence or removed.

| # | Claim on the website | Where in the code | Points for counsel |
| --- | --- | --- | --- |
| 1 | "Obesity management": "diet, lifestyle and therapy plans for healthy, sustainable weight" | `src/content/site.ts` (`specialityClinics`), `/ayurveda-centre`, FAQ | Obesity is in the DMR Act Schedule. Is a speciality clinic for it, with medicines from the group's own unit, an advertisement for a drug for a listed condition? |
| 2 | Headache clinic: "therapies for recurring headaches and migraine" | `src/content/site.ts` | Treatment claim for a medical condition |
| 3 | Women's health: "menstrual, hormonal and post-natal wellbeing" | `src/content/site.ts` | The DMR Schedule covers some menstrual and female disorders. Check the wording |
| 4 | "Noticeable results, often from the very first session"; "Visible results"; "Results you can see" | `src/content/site.ts` (`story.points`, `clinicOffers`, `reasons`, `marqueeItems`, `pillars`), FAQ | A results claim needs evidence that can be shown. Is the disclaimer "results differ" enough? |
| 5 | "100% natural Ayurvedic formulations"; "Chemical-free care" | `src/content/site.ts`, FAQ, treatment pages | Absolute claims. Every ingredient must support them |
| 6 | "Anti-ageing and corrective treatments"; anti-ageing facial using microneedling | `src/content/site.ts`, `src/content/treatments.ts` | Cosmetic claim, and one procedure uses a device. Check the claim and who may perform the procedure |
| 7 | Hair fall: "reduce hair fall", "stronger roots" | `src/content/treatments.ts` | Treatment claim |
| 8 | "ISO certified clinic" stat, and the ISO badge in the footer | `src/content/site.ts` (`trustStats`), `src/components/brand.tsx` | Name the standard and the certifying body, and confirm the certificate covers the Revive clinics: [[PLACEHOLDER: ISO standard, certificate number, scope]] |
| 9 | "105+ years of Ayurvedic legacy", "since 1921" | Site-wide | Heritage claim. Confirm it is accurate for the legal entity |
| 10 | "Doctor-led" and "doctor-supervised" treatments | Site-wide | Confirm a registered practitioner supervises every treatment at every clinic, including partner salons and spas |

## Already on the site

- A medical disclaimer in the footer and the terms (`medicalDisclaimer` in `src/content/site.ts`).
- A line saying results differ, in the terms.
- No prices or testimonials are shown, so neither needs substantiating yet.
