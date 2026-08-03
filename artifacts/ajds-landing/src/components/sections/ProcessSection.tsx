import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const steps = [
  { num: '01', title: 'Discover', desc: 'Deep dive into your current systems and operational bottlenecks.' },
  { num: '02', title: 'Strategy', desc: 'Crafting a precise AI roadmap with clear ROI metrics.' },
  { num: '03', title: 'Build', desc: 'Agile development of bespoke models and integrations.' },
  { num: '04', title: 'Implement', desc: 'Seamless deployment with comprehensive team training.' },
  { num: '05', title: 'Scale', desc: 'Continuous monitoring, refinement, and expansion.' }
];

export default function ProcessSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  return (
    <section id="process" className="py-24 bg-foreground text-white relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[300px] bg-primary/20 blur-[120px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 relative z-10" ref={containerRef}>
        <div className="mb-20 md:text-center">
          <h2 className="text-3xl md:text-5xl font-extrabold mb-6">How We Work</h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            A battle-tested methodology that turns complex technological ambitions into deployed, functioning realities.
          </p>
        </div>

        <div className="relative">
          {/* Desktop connecting line */}
          <div className="hidden md:block absolute top-10 left-0 w-full h-[2px] bg-white/10" />
          
          <div className="flex flex-col md:flex-row justify-between gap-10 md:gap-4 relative">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="flex md:flex-col items-start md:items-center relative w-full md:w-1/5"
              >
                {/* Mobile connecting line */}
                {index !== steps.length - 1 && (
                  <div className="md:hidden absolute top-10 left-10 w-[2px] h-[calc(100%+40px)] bg-white/10" />
                )}

                <div className="w-20 h-20 rounded-full bg-gray-900 border-4 border-foreground z-10 flex items-center justify-center mb-0 md:mb-8 shrink-0 relative group">
                  <div className="absolute inset-0 rounded-full bg-primary/20 scale-0 group-hover:scale-100 transition-transform duration-300" />
                  <span className="text-2xl font-bold text-primary relative z-10">{step.num}</span>
                </div>
                
                <div className="ml-6 md:ml-0 md:text-center mt-2 md:mt-0 pb-10 md:pb-0">
                  <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
