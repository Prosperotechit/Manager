---
name: Email delivery decisions
description: Contact/email conventions for the AJDS landing site
---
- **Decision (Aug 5, 2026):** user removed the in-site contact form and Resend email sending entirely. Contact is Gmail-compose links only ("Contact Our Team" CTA + footer). Do not re-add server-side email without being asked.
- **Why:** Resend test mode could only deliver to the owner's Gmail (askjanedigitalsolutions@gmail.com) until the domain is verified; user preferred the simple Gmail redirect.
- Site-wide convention: user-facing email links use Gmail compose URLs (`https://mail.google.com/mail/?view=cm&to=support@askjanedigitalsolutions.com`), not `mailto:`.
- The Resend connector may still show as attached at the platform level; only the user can disconnect it from the Integrations pane.
