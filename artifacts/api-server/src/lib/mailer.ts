import nodemailer from "nodemailer";
import { ReplitConnectors } from "@replit/connectors-sdk";
import { logger } from "./logger";

const connectors = new ReplitConnectors();

interface ContactEmailOptions {
  name: string;
  email: string;
  company: string;
  message: string;
}

function createTransport() {
  const host = process.env.SMTP_HOST;
  const port = parseInt(process.env.SMTP_PORT ?? "587", 10);
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  if (!host || !user || !pass) {
    logger.warn(
      "SMTP_HOST, SMTP_USER, or SMTP_PASS not set — contact emails will be logged only.",
    );
    return null;
  }

  return nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
  });
}

export async function sendContactEmail(opts: ContactEmailOptions): Promise<void> {
  const { name, email, company, message } = opts;

  // Until the askjanedigitalsolutions.com domain is verified in Resend,
  // deliver to the Resend account owner's inbox (test mode restriction).
  // Override with CONTACT_RECIPIENT once the domain is verified.
  const recipientAddress = process.env.CONTACT_RECIPIENT ?? "askjanedigitalsolutions@gmail.com";
  const subject = `New contact form submission from ${name}${company ? ` (${company})` : ""}`;

  const textBody = [
    `You have a new contact form submission on AskJane Digital Solutions.`,
    ``,
    `Name:    ${name}`,
    `Email:   ${email}`,
    company ? `Company: ${company}` : null,
    ``,
    `Message:`,
    message,
    ``,
    `---`,
    `Reply directly to this email to respond to ${name}.`,
  ]
    .filter((line) => line !== null)
    .join("\n");

  const htmlBody = `
    <div style="font-family:system-ui,sans-serif;max-width:600px;margin:0 auto;color:#1a1a1a;">
      <div style="background:#0A1A12;padding:24px 32px;border-radius:8px 8px 0 0;">
        <h1 style="color:#22c55e;font-size:20px;margin:0;">New Contact Form Submission</h1>
        <p style="color:#94a3b8;font-size:13px;margin:6px 0 0;">AskJane Digital Solutions</p>
      </div>
      <div style="background:#f8fafc;padding:32px;border-radius:0 0 8px 8px;border:1px solid #e2e8f0;">
        <table style="width:100%;border-collapse:collapse;">
          <tr><td style="padding:8px 0;font-weight:600;width:100px;color:#64748b;">Name</td><td style="padding:8px 0;">${escapeHtml(name)}</td></tr>
          <tr><td style="padding:8px 0;font-weight:600;color:#64748b;">Email</td><td style="padding:8px 0;"><a href="mailto:${escapeHtml(email)}" style="color:#22c55e;">${escapeHtml(email)}</a></td></tr>
          ${company ? `<tr><td style="padding:8px 0;font-weight:600;color:#64748b;">Company</td><td style="padding:8px 0;">${escapeHtml(company)}</td></tr>` : ""}
        </table>
        <div style="margin-top:24px;">
          <p style="font-weight:600;color:#64748b;margin-bottom:8px;">Message</p>
          <div style="background:#fff;border:1px solid #e2e8f0;border-radius:6px;padding:16px;white-space:pre-wrap;font-size:15px;line-height:1.6;">${escapeHtml(message)}</div>
        </div>
        <p style="margin-top:24px;font-size:13px;color:#94a3b8;">Reply directly to this email to respond to ${escapeHtml(name)}.</p>
      </div>
    </div>`;

  // Primary: send via Resend (Replit connector)
  try {
    const fromAddress = process.env.RESEND_FROM ?? "AskJane Digital Solutions <onboarding@resend.dev>";
    const response = await connectors.proxy("resend", "/emails", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        from: fromAddress,
        to: [recipientAddress],
        reply_to: [email],
        subject,
        text: textBody,
        html: htmlBody,
      }),
    });

    if (!response.ok) {
      const errText = await response.text();
      throw new Error(`Resend API error ${response.status}: ${errText}`);
    }

    const data = (await response.json()) as { id?: string };
    logger.info({ id: data?.id }, "Contact email sent via Resend");
    return;
  } catch (err) {
    logger.error({ err }, "Resend send failed — falling back to SMTP if configured");
  }

  // Fallback: SMTP
  const transport = createTransport();

  if (!transport) {
    // Neither Resend nor SMTP worked — log submission so it's never lost
    logger.warn(
      { submission: { name, email, company, message } },
      "Contact form submission could not be emailed (logged only)",
    );
    throw new Error("Email delivery failed");
  }

  await transport.sendMail({
    from: `"AskJane Digital Solutions" <${process.env.SMTP_USER}>`,
    to: recipientAddress,
    replyTo: `"${name}" <${email}>`,
    subject,
    text: textBody,
    html: htmlBody,
  });
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
