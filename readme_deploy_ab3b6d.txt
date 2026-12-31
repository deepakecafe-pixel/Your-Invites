WeddingStories — 10-template frontend MVP

Open index.html for the template gallery.
Use Create invitation to open create.html. The form saves a draft, then opens invitation-preview.html.
Use admin.html for a local demo dashboard.

Important production boundary:
- This is a browser-local MVP. Data and uploaded photos are stored in that browser's localStorage.
- It is NOT multi-user, secure authentication, cloud storage, payment processing, public per-customer URLs, or automatic expiry.
- Do not collect real customer personal data or publish this as a production SaaS until a backend is connected.
- For production, connect an authentication provider, database, object storage, server-side authorization, payment provider, domain and expiry scheduler. Add server-side validation, backups, privacy/terms and security review.
- The 10 original invitation demo folders are retained. The new create flow creates a generic invitation draft preview; full per-template DOM mapping for all ten original designs is a separate integration step.
