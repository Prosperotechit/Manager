---
name: Email delivery via Resend
description: How contact/chat email delivery works and the Resend test-mode restriction
---
- Contact form emails send via the Replit Resend connector (proxy POST /emails) with SMTP (nodemailer) as fallback.
- **Resend test-mode restriction:** until the askjanedigitalsolutions.com domain is verified at resend.com/domains, Resend only delivers to the account owner's inbox (askjanedigitalsolutions@gmail.com) and the `from` must be onboarding@resend.dev.
- **How to apply:** after domain verification, set env `CONTACT_RECIPIENT=support@askjanedigitalsolutions.com` and `RESEND_FROM` to a branded address on the verified domain — no code change needed.
- Site-wide convention: user-facing email links use Gmail compose URLs (`https://mail.google.com/mail/?view=cm&to=...`), not `mailto:`.
