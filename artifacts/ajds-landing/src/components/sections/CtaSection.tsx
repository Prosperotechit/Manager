import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, CheckCircle2, AlertCircle, Loader2, Send } from 'lucide-react';

interface FormState {
  name: string;
  email: string;
  company: string;
  message: string;
}

interface FieldErrors {
  name?: string[];
  email?: string[];
  company?: string[];
  message?: string[];
}

type SubmitStatus = 'idle' | 'loading' | 'success' | 'error';

const API_BASE = import.meta.env.BASE_URL?.replace(/\/$/, '') ?? '';

export default function CtaSection() {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    company: '',
    message: '',
  });
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [submitStatus, setSubmitStatus] = useState<SubmitStatus>('idle');
  const [serverMessage, setServerMessage] = useState('');

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name as keyof FieldErrors]) {
      setFieldErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const validate = (): boolean => {
    const errors: FieldErrors = {};
    if (!form.name.trim()) errors.name = ['Name is required'];
    if (!form.email.trim()) {
      errors.email = ['Email is required'];
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      errors.email = ['Please enter a valid email address'];
    }
    if (form.message.trim().length < 10)
      errors.message = ['Message must be at least 10 characters'];
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitStatus('loading');
    setServerMessage('');

    try {
      const res = await fetch(`${API_BASE}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (res.ok && data.ok) {
        setSubmitStatus('success');
        setServerMessage(data.message ?? "Your message has been sent. We'll be in touch soon!");
        setForm({ name: '', email: '', company: '', message: '' });
      } else if (data.errors) {
        setFieldErrors(data.errors as FieldErrors);
        setSubmitStatus('idle');
      } else {
        setSubmitStatus('error');
        setServerMessage(data.message ?? 'Something went wrong. Please try again.');
      }
    } catch {
      setSubmitStatus('error');
      setServerMessage('Unable to send message. Please check your connection and try again.');
    }
  };

  const inputBase =
    'w-full rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/30 px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20';
  const inputError = 'border-red-500/70 focus:border-red-500 focus:ring-red-500/20';

  return (
    <section id="cta" className="relative py-32 bg-[#0A1A12] overflow-hidden">
      {/* Background patterns */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[150px] translate-x-1/3 -translate-y-1/3" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-secondary/10 rounded-full blur-[150px] -translate-x-1/3 translate-y-1/3" />
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 0h40v40H0V0zm20 20h20v20H20V20zM0 20h20v20H0V20z' fill='%23ffffff' fill-opacity='1' fill-rule='evenodd'/%3E%3C/svg%3E")`,
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          {/* Heading */}
          <div className="text-center mb-14">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6 tracking-tight">
              Ready to Transform Your{' '}
              <span className="text-primary">Organization?</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto font-medium">
              Let's build your AI-powered future together. Send us a message and
              our team will get back to you within one business day.
            </p>
          </div>

          {/* Contact form card */}
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-sm p-8 md:p-10">
            <AnimatePresence mode="wait">
              {submitStatus === 'success' ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className="flex flex-col items-center justify-center text-center py-10 gap-4"
                >
                  <div className="rounded-full bg-primary/20 p-4">
                    <CheckCircle2 className="w-10 h-10 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold text-white">Message Sent!</h3>
                  <p className="text-gray-300 max-w-sm">{serverMessage}</p>
                  <button
                    onClick={() => setSubmitStatus('idle')}
                    className="mt-4 text-sm text-primary underline underline-offset-4 hover:text-primary/80 transition-colors"
                  >
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  noValidate
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {/* Name */}
                    <div className="flex flex-col gap-1.5">
                      <label className="text-sm font-semibold text-white/70">
                        Full Name <span className="text-primary">*</span>
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Jane Smith"
                        className={`${inputBase} ${fieldErrors.name ? inputError : ''}`}
                        disabled={submitStatus === 'loading'}
                      />
                      {fieldErrors.name && (
                        <p className="text-xs text-red-400 mt-0.5">{fieldErrors.name[0]}</p>
                      )}
                    </div>

                    {/* Email */}
                    <div className="flex flex-col gap-1.5">
                      <label className="text-sm font-semibold text-white/70">
                        Email Address <span className="text-primary">*</span>
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="jane@company.com"
                        className={`${inputBase} ${fieldErrors.email ? inputError : ''}`}
                        disabled={submitStatus === 'loading'}
                      />
                      {fieldErrors.email && (
                        <p className="text-xs text-red-400 mt-0.5">{fieldErrors.email[0]}</p>
                      )}
                    </div>

                    {/* Company */}
                    <div className="flex flex-col gap-1.5">
                      <label className="text-sm font-semibold text-white/70">
                        Company / Organization
                      </label>
                      <input
                        type="text"
                        name="company"
                        value={form.company}
                        onChange={handleChange}
                        placeholder="Acme Corp (optional)"
                        className={inputBase}
                        disabled={submitStatus === 'loading'}
                      />
                    </div>

                    {/* Placeholder cell — keeps grid balanced on desktop */}
                    <div className="hidden md:block" />

                    {/* Message */}
                    <div className="flex flex-col gap-1.5 md:col-span-2">
                      <label className="text-sm font-semibold text-white/70">
                        Message <span className="text-primary">*</span>
                      </label>
                      <textarea
                        name="message"
                        value={form.message}
                        onChange={handleChange}
                        placeholder="Tell us about your project, goals, or questions…"
                        rows={5}
                        className={`${inputBase} resize-none ${fieldErrors.message ? inputError : ''}`}
                        disabled={submitStatus === 'loading'}
                      />
                      {fieldErrors.message && (
                        <p className="text-xs text-red-400 mt-0.5">{fieldErrors.message[0]}</p>
                      )}
                    </div>
                  </div>

                  {/* Error banner */}
                  {submitStatus === 'error' && (
                    <motion.div
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-5 flex items-start gap-3 rounded-xl bg-red-500/10 border border-red-500/20 px-4 py-3"
                    >
                      <AlertCircle className="w-4 h-4 text-red-400 mt-0.5 flex-shrink-0" />
                      <p className="text-sm text-red-300">{serverMessage}</p>
                    </motion.div>
                  )}

                  {/* Submit row */}
                  <div className="mt-7 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <p className="text-sm text-gray-400">
                      No commitment required.{' '}
                      <span className="text-white/60">
                        We respond within one business day.
                      </span>
                    </p>
                    <button
                      type="submit"
                      disabled={submitStatus === 'loading'}
                      className="inline-flex items-center justify-center gap-2 rounded-full h-12 px-8 text-sm font-bold bg-primary text-white hover:bg-primary/90 transition-colors disabled:opacity-60 disabled:cursor-not-allowed w-full sm:w-auto flex-shrink-0"
                    >
                      {submitStatus === 'loading' ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          Sending…
                        </>
                      ) : (
                        <>
                          Send Message
                          <Send className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>

          {/* Alt contact */}
          <p className="mt-8 text-sm text-gray-400 text-center">
            Prefer email?{' '}
            <a
              href="https://mail.google.com/mail/?view=cm&to=support@askjanedigitalsolutions.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary underline underline-offset-4 hover:text-primary/80 transition-colors"
            >
              Contact us directly
            </a>
            {' '}or call{' '}
            <a href="tel:+14734164233" className="text-primary underline underline-offset-4 hover:text-primary/80 transition-colors">
              +1 (473) 416-4233
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
