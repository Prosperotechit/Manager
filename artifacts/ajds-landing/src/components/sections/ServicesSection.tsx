import React from 'react';
import { motion } from 'framer-motion';
import { Network, Code2, Cloud, BarChart3, ArrowRight } from 'lucide-react';
import { Link } from 'wouter';
import { services } from '@/data/services';

export default function ServicesSection() {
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
          {services.map((service, index) => (
            <motion.div
              key={service.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative bg-white border border-card-border rounded-[2rem] p-8 shadow-sm hover:shadow-2xl hover:shadow-secondary/5 transition-all duration-500 overflow-hidden flex flex-col h-full"
            >
              <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <span className={service.iconColor}>{service.icon}</span>
              </div>

              <h3 className="text-xl font-bold mb-3 text-foreground">{service.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-6 flex-1">
                {service.description}
              </p>

              <Link
                href={`/services/${service.slug}`}
                className={`mt-auto flex items-center text-sm font-bold ${service.iconColor} group-hover:opacity-80 transition-opacity cursor-pointer w-fit`}
              >
                Learn More <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
