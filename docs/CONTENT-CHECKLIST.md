# Pre-publish content checklist

Content on this site is deliberately conservative. Before publishing, confirm each item with
Pranav. Anything that cannot be confirmed should stay omitted or stay labelled as reported.

## Identity

- [ ] Headline and positioning approved: "AI Engineer | Building Intelligent Systems".
- [ ] Location shows Bengaluru, India.
- [ ] Phone `+91 6005170171` approved for public display (a `tel:` link is live).
- [ ] Availability wording approved: "Open to AI/ML internships and entry-level roles".

## Avatar and icons

- [ ] The 3D avatar (`public/images/avatar-3d.jpg`) is an acceptable likeness for the site.
- [ ] The seven generated 3D skill-group icons are approved.
- [ ] No claim is made that the avatar is a scanned, rigged or interactive 3D character model.

## Links

- [ ] GitHub `https://github.com/1nc23cd039pranav` opens the intended profile.
- [ ] LinkedIn `https://www.linkedin.com/in/pranav-sharma039` opens the intended profile.
- [ ] LeetCode profile `https://leetcode.com/u/pranav01720/` is correct.
- [ ] Repository URLs for all three projects return the intended repositories.
- [ ] No live demo is claimed for any project (none is verified as deployed).
- [ ] `profile.siteUrl` in `src/data/profile.ts` matches the final production domain.

## Résumé

- [ ] `public/resume/Pranav_Sharma_Resume.pdf` is replaced with the approved, current PDF.
- [ ] Filename and download attribute are acceptable (`Pranav_Sharma_AI_Engineer_Resume.pdf`).
- [ ] The resume content matches the site (dates, CGPA, certifications).

## Project accuracy

### Pothole detection

- [ ] Dataset size (120 images, three classes) confirmed.
- [ ] Reported 100% test accuracy and five-fold CV score confirmed against the repo's evaluation.
- [ ] "<50 ms per frame on CPU" confirmed and the measurement environment described.
- [ ] Flask + SQLite + SMTP workflow matches the implementation.
- [ ] Severity model is Random Forest over box features (or corrected on the page).

### TraceBloom

- [ ] Repository `demoproject` is the intended TraceBloom codebase.
- [ ] Firebase real-time data, GitHub Actions and Vercel workflow confirmed.
- [ ] No performance percentage is quoted (none is measured here).

### AI Knowledge Assistant

- [ ] Confirm which vector store the code actually uses (MongoDB Atlas Vector Search or FAISS).
      The page currently flags this as unresolved instead of claiming both.
- [ ] Chunk parameters (800 / 120 tokens) and embedding dimension (768) confirmed in code.
- [ ] Gemini + LangChain generation path confirmed.
- [ ] JWT auth, document metadata and conversation history confirmed.

## Experience and credentials

- [ ] Shopnverse role, dates (May–Sep 2026) and remote arrangement confirmed.
- [ ] "100+ categories / 200+ SKUs" and the conversion/revenue improvements confirmed, including
      attribution; otherwise keep the "resume-reported" wording.
- [ ] CGPA 8.00/10 and expected graduation September 2027 confirmed.
- [ ] OCI 2025 Generative AI Professional and Cisco Data Analytics Essentials confirmed.
- [ ] Research paper title and co-authorship confirmed.
- [ ] 200+ LeetCode problems confirmed.

## Privacy and demos

- [ ] No visitor data is collected; the AI Lab uses illustrative data only.
- [ ] No API keys exist in the client bundle or repository.
- [ ] Phone visibility is an intentional public choice.
- [ ] No contact form is shown (no backend configured), so nothing pretends to send mail.
