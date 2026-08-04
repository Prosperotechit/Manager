import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Building2, GraduationCap, CreditCard, Briefcase, Globe } from 'lucide-react';

const industries = [
  { name: 'Healthcare', icon: <Heart size={28} />, color: 'text-secondary' },
  { name: 'Government', icon: <Building2 size={28} />, color: 'text-primary' },
  { name: 'Education', icon: <GraduationCap size={28} />, color: 'text-secondary' },
  { name: 'Finance', icon: <CreditCard size={28} />, color: 'text-primary' },
  { name: 'Business', icon: <Briefcase size={28} />, color: 'text-secondary' },
  { name: 'NGOs', icon: <Globe size={28} />, color: 'text-primary' },
];

export default function IndustriesSection() {
  return (
    <section id="industries" className="py-24 bg-transparent">
      <div className="container mx-auto px-4 md:px-8 lg:px-12">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
             initial={{ opacity: 0, y: 10 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             className="inline-block mb-4"
          >
            <span className="text-xs font-bold text-primary tracking-widest uppercase bg-primary/10 px-3 py-1 rounded-full">Industries</span>
          </motion.div>
          <motion.h2 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 0.5, delay: 0.1 }}
             className="text-3xl md:text-5xl font-extrabold mb-6 text-foreground tracking-tight"
          >
            Who We Serve
          </motion.h2>
          <motion.p 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 0.5, delay: 0.2 }}
             className="text-lg text-foreground/70 font-medium"
          >
            We adapt our core technology architectures to the unique regulatory, operational, and user experience requirements of specific sectors.
          </motion.p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
          {industries.map((industry, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className={`bg-white border border-card-border rounded-3xl p-6 text-center hover:-translate-y-2 hover:shadow-xl hover:shadow-secondary/10 transition-all duration-300 cursor-pointer group`}
            >
              <div className={`w-16 h-16 mx-auto rounded-full bg-muted flex items-center justify-center mb-4 ${industry.color} group-hover:scale-110 transition-transform duration-300`}>
                {industry.icon}
              </div>
              <h3 className="font-bold text-foreground">{industry.name}</h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}