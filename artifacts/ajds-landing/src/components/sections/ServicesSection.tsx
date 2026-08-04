import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Network, Cpu, Code2, Stethoscope, Landmark, BarChart3, ArrowRight, X, Cloud } from 'lucide-react';

const solutions = [
  {
    icon: <Network size={28} strokeWidth={2} />,
    title: 'AI Solutions',
    description: 'Custom AI models and tools that enhance productivity and unlock new opportunities.',
    detail: `We work with your leadership and technical teams to design a clear, actionable AI roadmap aligned to your organization's goals. From identifying the highest-impact use cases to selecting the right models and infrastructure, we handle the full implementation — not just the advice.\n\nOur delivery includes proof-of-concept builds, production deployment, staff training, and ongoing optimization so your AI investment keeps delivering value long after launch.`,
    iconColor: 'text-secondary'
  },
  {
    icon: <Code2 size={28} strokeWidth={2} />,
    title: 'Software Development',
    description: 'Scalable web and mobile applications built for performance and growth.',
    detail: `Off-the-shelf software rarely fits the complexity of your organization. We build tailored web and mobile applications from the ground up — designed around your workflows, integrated with your existing systems, and built to scale.\n\nFrom patient portals and citizen-facing platforms to internal dashboards and operations tools, our engineering teams deliver secure, maintainable, and high-performance software that becomes a core part of how you work.`,
    iconColor: 'text-primary'
  },
  {
    icon: <Cloud size={28} strokeWidth={2} />,
    title: 'Cloud & Infrastructure',
    description: 'Secure, scalable, and cost-effective cloud solutions for the future.',
    detail: `We design and deploy robust cloud architectures that form the foundation of modern digital businesses. Whether you are migrating from on-premise servers or optimizing your current cloud footprint, we ensure your infrastructure is secure, scalable, and cost-efficient.\n\nOur expertise covers AWS, Azure, and GCP, including containerization, microservices, CI/CD pipelines, and disaster recovery planning.`,
    iconColor: 'text-secondary'
  },
  {
    icon: <BarChart3 size={28} strokeWidth={2} />,
    title: 'Consulting & Advisory',
    description: 'Expert guidance to help you innovate, transform, and stay ahead.',
    detail: `Technology changes rapidly, and making the right strategic choices is critical. Our advisory services provide executive-level guidance on digital transformation, technology selection, and innovation strategy.\n\nWe act as an extension of your leadership team, offering objective, experienced perspectives to help you navigate complex technological landscapes and build organizations that are ready for the future.`,
    iconColor: 'text-primary'
  },
];

export default function ServicesSection() {
  const [selected, setSelected] = useState<typeof solutions[0] | null>(null);

  return (
    <section id="services" className="py-24 bg-transparent relative">
      <div className="container mx-auto px-4 md:px-8 lg:px-12">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <motion.div
             initial={{ opacity: 0, y: 10 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             className="inline-block mb-4"
          >
            <span className="text-xs font-bold text-secondary tracking-widest uppercase bg-secondary/10 px-3 py-1 rounded-full">What We Do</span>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl md:text-5xl font-extrabold mb-6 tracking-tight text-foreground"
          >
            End-to-End <span className="text-secondary">Digital</span> Solutions
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg text-foreground/70 font-medium"
          >
            We partner with organizations to design, build, and scale intelligent digital solutions that solve real problems and create measurable impact.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {solutions.map((solution, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative bg-white border border-card-border rounded-[2rem] p-8 shadow-sm hover:shadow-2xl hover:shadow-secondary/5 transition-all duration-500 overflow-hidden flex flex-col h-full"
            >
              <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <span className={solution.iconColor}>{solution.icon}</span>
              </div>

              <h3 className="text-xl font-bold mb-3 text-foreground">{solution.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-6 flex-1">
                {solution.description}
              </p>

              <button
                onClick={() => setSelected(solution)}
                className={`mt-auto flex items-center text-sm font-bold ${solution.iconColor} group-hover:opacity-80 transition-opacity cursor-pointer w-fit`}
              >
                Learn More <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selected && (
          <>
            {/* Backdrop */}
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-foreground/20 backdrop-blur-sm z-50"
              onClick={() => setSelected(null)}
            />

            {/* Panel */}
            <motion.div
              key="modal"
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none"
            >
              <div className="bg-white rounded-[2rem] shadow-2xl max-w-lg w-full p-8 md:p-10 pointer-events-auto relative border border-border">
                {/* Close */}
                <button
                  onClick={() => setSelected(null)}
                  className="absolute top-5 right-5 w-9 h-9 rounded-full bg-muted hover:bg-muted/80 flex items-center justify-center transition-colors text-foreground"
                  aria-label="Close"
                >
                  <X size={18} />
                </button>

                {/* Icon */}
                <div className={`w-14 h-14 rounded-2xl bg-muted flex items-center justify-center mb-6 ${selected.iconColor}`}>
                  {selected.icon}
                </div>

                <h3 className="text-2xl font-extrabold mb-4 text-foreground">{selected.title}</h3>

                <div className="space-y-4">
                  {selected.detail.split('\n\n').map((para, i) => (
                    <p key={i} className="text-muted-foreground leading-relaxed text-sm">
                      {para}
                    </p>
                  ))}
                </div>

                <button
                  onClick={() => setSelected(null)}
                  className="mt-8 w-full h-12 rounded-xl bg-secondary text-white font-bold hover:bg-secondary/90 transition-colors"
                >
                  Got it
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
}