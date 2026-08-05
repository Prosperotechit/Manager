import React from 'react';
import { useRoute, Link } from 'wouter';
import { motion } from 'framer-motion';
import { ArrowLeft, CheckCircle2, Mail } from 'lucide-react';
import Navbar from '@/components/sections/Navbar';
import { getServiceBySlug } from '@/data/services';

export default function ServiceDetailPage() {
  const [, params] = useRoute('/services/:slug');
  const service = params ? getServiceBySlug(params.slug) : undefined;

  if (!service) {
    return (
      <div className="flex flex-col min-h-screen items-center justify-center gap-4">
        <p className="text-lg font-bold text-foreground">Service not found.</p>
        <Link href="/" className="text-primary font-semibold hover:underline flex items-center gap-2">
          <ArrowLeft size={16} /> Back to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-background font-sans">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-36 pb-20 overflow-hidden" style={{
        background: 'linear-gradient(135deg, hsl(345,100%,96%) 0%, hsl(340,80%,93%) 50%, hsl(150,60%,95%) 100%)'
      }}>
        {/* Subtle dot grid */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ opacity: 0.15 }}>
          <defs>
            <pattern id="sdot" x="0" y="0" width="28" height="28" patternUnits="userSpaceOnUse">
              <circle cx="1" cy="1" r="1.2" fill="#EC407A" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#sdot)" />
        </svg>

        <div className="container mx-auto px-4 md:px-8 lg:px-12 relative z-10">
          <Link href="/#services" className="inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-primary transition-colors mb-8">
            <ArrowLeft size={16} /> Back to Services
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl"
          >
            <div className={`w-16 h-16 rounded-2xl bg-white shadow-md flex items-center justify-center mb-6 ${service.iconColor}`}>
              {service.icon}
            </div>
            <div className="text-xs font-bold uppercase tracking-widest text-primary mb-3">Our Services</div>
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-foreground leading-tight mb-5">
              {service.title}
            </h1>
            <p className="text-xl text-foreground/70 font-medium leading-relaxed max-w-2xl">
              {service.tagline}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Body */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-8 lg:px-12">
          <div className="grid lg:grid-cols-3 gap-16">

            {/* Main content */}
            <div className="lg:col-span-2 space-y-6">
              <h2 className="text-2xl font-extrabold text-foreground mb-6">Overview</h2>
              {service.detail.map((para, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1, duration: 0.4 }}
                  className="text-foreground/75 leading-relaxed text-base"
                >
                  {para}
                </motion.p>
              ))}

              {/* Key benefits */}
              <div className="mt-12">
                <h2 className="text-2xl font-extrabold text-foreground mb-6">Key Benefits</h2>
                <ul className="space-y-4">
                  {service.benefits.map((b, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 + i * 0.08, duration: 0.4 }}
                      className="flex items-start gap-3"
                    >
                      <CheckCircle2 size={20} className="text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-foreground/80 leading-relaxed">{b}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Deliverables card */}
              <div className="rounded-2xl border border-border bg-muted/40 p-6">
                <h3 className="text-base font-extrabold text-foreground mb-4">What You Get</h3>
                <ul className="space-y-3">
                  {service.deliverables.map((d, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm text-foreground/70">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                      {d}
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA card */}
              <div className="rounded-2xl p-6 text-white" style={{
                background: 'linear-gradient(135deg, #00C853 0%, #009624 100%)'
              }}>
                <h3 className="text-base font-extrabold mb-2">Ready to get started?</h3>
                <p className="text-white/80 text-sm mb-5 leading-relaxed">
                  Talk to our team about how we can tailor this service for your organisation.
                </p>
                <a
                  href="https://mail.google.com/mail/?view=cm&to=support@askjanedigitalsolutions.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-white text-primary font-bold text-sm px-5 py-2.5 rounded-xl hover:bg-white/90 transition-colors"
                >
                  <Mail size={16} />
                  {service.cta}
                </a>
              </div>

              {/* Back link */}
              <Link href="/#services" className="flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-primary transition-colors">
                <ArrowLeft size={15} /> View all services
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer strip */}
      <footer className="border-t border-border bg-muted py-6 mt-auto">
        <div className="container mx-auto px-4 md:px-8 flex justify-between items-center text-sm text-muted-foreground">
          <span>© {new Date().getFullYear()} AskJane Digital Solutions</span>
          <Link href="/" className="hover:text-primary transition-colors font-medium">Return to Home</Link>
        </div>
      </footer>
    </div>
  );
}
