import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function CtaSection() {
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
          className="max-w-3xl mx-auto text-center"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6 tracking-tight">
            Ready to Transform Your{' '}
            <span className="text-primary">Organization?</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto font-medium mb-10">
            Let's build your AI-powered future together. Reach out and our team
            will get back to you within one business day.
          </p>

          <a
            href="https://mail.google.com/mail/?view=cm&to=support@askjanedigitalsolutions.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full h-14 px-10 text-base font-bold bg-primary text-white hover:bg-primary/90 transition-colors"
          >
            Contact Our Team
            <ArrowRight className="w-5 h-5" />
          </a>

          <p className="mt-8 text-sm text-gray-400">
            Or call{' '}
            <a href="tel:+14734164233" className="text-primary underline underline-offset-4 hover:text-primary/80 transition-colors">
              +1 (473) 416-4233
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
