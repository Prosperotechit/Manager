import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Network, Cpu, Code2, Stethoscope, Landmark, BarChart3, ArrowRight, X } from 'lucide-react';

const solutions = [
  {
    icon: <Network size={32} strokeWidth={1.5} />,
    title: 'AI Strategy & Implementation',
    description: 'Roadmaps and deployments tailored to your unique operational needs.',
    detail: `We work with your leadership and technical teams to design a clear, actionable AI roadmap aligned to your organization's goals. From identifying the highest-impact use cases to selecting the right models and infrastructure, we handle the full implementation — not just the advice.\n\nOur delivery includes proof-of-concept builds, production deployment, staff training, and ongoing optimization so your AI investment keeps delivering value long after launch.`,
  },
  {
    icon: <Cpu size={32} strokeWidth={1.5} />,
    title: 'Process Automation',
    description: 'Intelligent RPA and autonomous agents that handle repetitive tasks flawlessly.',
    detail: `We design and deploy intelligent automation systems that eliminate manual, repetitive work across your operations — from data entry and document processing to approvals, reporting, and inter-system communication.\n\nUsing a combination of Robotic Process Automation (RPA), AI-powered agents, and workflow orchestration tools, we reduce errors, cut costs, and free your team to focus on high-value work.`,
  },
  {
    icon: <Code2 size={32} strokeWidth={1.5} />,
    title: 'Custom Software Development',
    description: 'Bespoke web and mobile applications built with modern architectures.',
    detail: `Off-the-shelf software rarely fits the complexity of your organization. We build tailored web and mobile applications from the ground up — designed around your workflows, integrated with your existing systems, and built to scale.\n\nFrom patient portals and citizen-facing platforms to internal dashboards and operations tools, our engineering teams deliver secure, maintainable, and high-performance software that becomes a core part of how you work.`,
  },
  {
    icon: <Stethoscope size={32} strokeWidth={1.5} />,
    title: 'Healthcare Digitalization',
    description: 'HIPAA-compliant patient portals, diagnostic AI, and hospital workflows.',
    detail: `We help hospitals, clinics, and health networks modernize their operations with digital tools built for the specific demands of healthcare — compliance, interoperability, and patient outcomes.\n\nOur solutions include AI-assisted diagnostics, electronic health record (EHR) integrations, telehealth platforms, automated patient communication, and operational dashboards that give administrators real-time visibility into their facilities. Everything is built to HIPAA standards and designed for clinical environments.`,
  },
  {
    icon: <Landmark size={32} strokeWidth={1.5} />,
    title: 'Government Innovation',
    description: 'Citizen service platforms and secure public sector data modernization.',
    detail: `Government agencies face unique challenges: legacy infrastructure, strict compliance requirements, and the need to serve millions of citizens reliably. We specialize in helping public sector organizations modernize without disruption.\n\nOur work includes citizen-facing digital service portals, secure case management systems, AI tools for policy analysis, and data modernization initiatives that make government information accessible and actionable — all built to public sector security and accessibility standards.`,
  },
  {
    icon: <BarChart3 size={32} strokeWidth={1.5} />,
    title: 'Data Analytics & Dashboards',
    description: 'Real-time business intelligence giving decision-makers absolute clarity.',
    detail: `Data is only valuable when it drives decisions. We build analytics platforms and dashboards that transform raw data from across your organization into clear, actionable intelligence — available in real time to the people who need it.\n\nFrom executive KPI dashboards to operational monitoring tools and predictive analytics models, we design systems that surface the right information at the right time, connecting your data sources into a single coherent picture of your organization's performance.`,
  },
];

export default function ServicesSection() {
  const [selected, setSelected] = useState<typeof solutions[0] | null>(null);

  return (
    <section id="solutions" className="py-24 bg-white relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-5xl font-extrabold mb-6">Our Solutions</h2>
            <p className="text-lg text-muted-foreground">
              Enterprise-grade digital transformation capabilities. We build robust systems designed to scale from day one.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {solutions.map((solution, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative bg-white border border-gray-100 rounded-[2rem] p-8 shadow-sm hover:shadow-2xl transition-all duration-500 overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-secondary scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />

              <div className="w-16 h-16 rounded-2xl bg-gray-50 border border-gray-100 text-foreground flex items-center justify-center mb-8 group-hover:bg-primary/10 group-hover:text-primary transition-colors duration-300">
                {solution.icon}
              </div>

              <h3 className="text-2xl font-bold mb-4">{solution.title}</h3>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                {solution.description}
              </p>

              <button
                onClick={() => setSelected(solution)}
                className="mt-auto flex items-center text-sm font-bold text-primary group-hover:text-secondary transition-colors cursor-pointer w-fit"
              >
                Learn more <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-2 transition-transform" />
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
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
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
              <div className="bg-white rounded-[2rem] shadow-2xl max-w-lg w-full p-8 md:p-10 pointer-events-auto relative">
                {/* Close */}
                <button
                  onClick={() => setSelected(null)}
                  className="absolute top-5 right-5 w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
                  aria-label="Close"
                >
                  <X size={18} />
                </button>

                {/* Icon */}
                <div className="w-14 h-14 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-6">
                  {selected.icon}
                </div>

                <h3 className="text-2xl font-extrabold mb-4">{selected.title}</h3>

                <div className="space-y-4">
                  {selected.detail.split('\n\n').map((para, i) => (
                    <p key={i} className="text-muted-foreground leading-relaxed">
                      {para}
                    </p>
                  ))}
                </div>

                <button
                  onClick={() => setSelected(null)}
                  className="mt-8 w-full h-12 rounded-full bg-primary text-white font-bold hover:bg-primary/90 transition-colors"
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
