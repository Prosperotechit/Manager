import React from 'react';
import { motion } from 'framer-motion';
import { Network, Cpu, Code2, Stethoscope, Landmark, BarChart3, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const solutions = [
  {
    icon: <Network size={32} strokeWidth={1.5} />,
    title: 'AI Strategy & Implementation',
    description: 'Roadmaps and deployments tailored to your unique operational needs.',
  },
  {
    icon: <Cpu size={32} strokeWidth={1.5} />,
    title: 'Process Automation',
    description: 'Intelligent RPA and autonomous agents that handle repetitive tasks flawlessly.',
  },
  {
    icon: <Code2 size={32} strokeWidth={1.5} />,
    title: 'Custom Software Development',
    description: 'Bespoke web and mobile applications built with modern architectures.',
  },
  {
    icon: <Stethoscope size={32} strokeWidth={1.5} />,
    title: 'Healthcare Digitalization',
    description: 'HIPAA-compliant patient portals, diagnostic AI, and hospital workflows.',
  },
  {
    icon: <Landmark size={32} strokeWidth={1.5} />,
    title: 'Government Innovation',
    description: 'Citizen service platforms and secure public sector data modernization.',
  },
  {
    icon: <BarChart3 size={32} strokeWidth={1.5} />,
    title: 'Data Analytics & Dashboards',
    description: 'Real-time business intelligence giving decision-makers absolute clarity.',
  }
];

export default function ServicesSection() {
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
          <Button variant="outline" className="rounded-full w-fit">
            View All Capabilities
          </Button>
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
              
              <div className="mt-auto flex items-center text-sm font-bold text-primary group-hover:text-secondary transition-colors cursor-pointer w-fit">
                Learn more <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-2 transition-transform" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
