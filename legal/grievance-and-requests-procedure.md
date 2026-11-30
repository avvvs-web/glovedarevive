# Grievance redressal and data requests: internal procedure

Version 0.1 (draft), 30 November 2026. Owner: [[PLACEHOLDER: Grievance Officer's name]]

> **Draft for review by a qualified lawyer in India. Not legal advice.** This is the internal process behind the "Your rights" and "Grievance Officer" sections of `legal/privacy-policy.md`. It covers privacy requests and website complaints only. It does not cover clinical complaints, which follow [[PLACEHOLDER: the clinic's clinical complaints process]].

## 1. Appoint and publish

1. **Appoint a Grievance Officer.** The business names one person, with a deputy for absences. Record the appointment in writing, dated.
2. **Publish their details.** Put the name, designation, email, phone and postal address in:
   - the privacy policy;
   - the terms of use (the "Contact and grievances" section);
   - `/contact`.

   The IT (SPDI) Rules, 2011 (Rule 5(9)) require a published Grievance Officer. The DPDP Act (s.8(9)) and Rules require the business contact information of a person who can answer questions about personal data.
3. **Set up a dedicated mailbox:** [[PLACEHOLDER: e.g. privacy@ domain]]. Use it, not a personal address, so requests survive staff changes.

## 2. Timelines

| Step | Target |
| --- | --- |
| Acknowledge receipt | [[PLACEHOLDER: e.g. within N working days]] |
| Resolve a grievance | [[PLACEHOLDER: period. The IT (SPDI) Rules, 2011 say one month; confirm the period in the DPDP Rules, 2025]] |
| Act on access, correction or erasure requests | [[PLACEHOLDER: period, to be confirmed against the DPDP Rules, 2025]] |

## 3. Handling a request

1. **Log it.** Record the date received, the channel, the requester's name and contact, the request type, the due date, the outcome and the date closed. Keep the log in [[PLACEHOLDER: where]]. Do not copy health details into the log.
2. **Confirm identity.** Before disclosing or changing anything, check that the phone number or email matches the enquiry record. Ask for no more proof than needed.
3. **Find the data.** In the admin panel, open **Enquiries** and use **Find a person** with their name, phone or email. The search covers both queues and every status, and matches a phone number however it was typed. Enquiries are the only public personal data the website stores. Rate-limit records are hashed, expire within a day and cannot be linked to a name.
4. **Act on the request.**
   - **Access:** send a summary of the enquiry fields held, why they are held, who processes them (Vercel and Neon) and when they will be deleted.
   - **Correction:** the admin panel has no edit screen for enquiries. Delete the wrong record and ask the person to send a new request, or note the corrected details in the log.
   - **Erasure:** on each result, choose **Delete**, then **Delete permanently**. The audit log records the deletion by enquiry ID, without the person's details. Erasure does not reach data the person sent by WhatsApp or phone. Handle those copies in those channels.
   - **Withdrawal of consent:** treat it as an erasure request for the enquiry, and stop contacting the person.
   - **Nomination:** record the nominee's details against the requester in the log.
5. **Reply in writing.** Say what was done. If the request is refused, give the reason and tell the person they can complain to the Data Protection Board of India.
6. **Close the log entry.**

## 4. Review

The Grievance Officer reviews the log every [[PLACEHOLDER: period]] and reports patterns, such as repeated complaints about the same thing, to [[PLACEHOLDER: who]].
