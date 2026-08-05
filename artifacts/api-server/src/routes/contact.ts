import { Router, type IRouter } from "express";
import { z } from "zod";
import { sendContactEmail } from "../lib/mailer";
import { logger } from "../lib/logger";

const router: IRouter = Router();

const ContactFormSchema = z.object({
  name: z.string().min(1, "Name is required").max(100),
  email: z.string().email("Valid email is required"),
  company: z.string().max(100).optional().default(""),
  message: z.string().min(10, "Message must be at least 10 characters").max(5000),
});

router.post("/contact", async (req, res) => {
  const parsed = ContactFormSchema.safeParse(req.body);

  if (!parsed.success) {
    res.status(400).json({
      ok: false,
      errors: parsed.error.flatten().fieldErrors,
    });
    return;
  }

  const { name, email, company, message } = parsed.data;

  try {
    await sendContactEmail({ name, email, company, message });
    logger.info({ email }, "Contact form submission received");
    res.json({ ok: true, message: "Your message has been sent. We'll be in touch soon!" });
  } catch (err) {
    logger.error({ err }, "Failed to send contact email");
    res.status(500).json({ ok: false, message: "Failed to send message. Please try again." });
  }
});

export default router;
