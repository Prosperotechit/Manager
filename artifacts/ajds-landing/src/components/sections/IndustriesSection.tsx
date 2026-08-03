import React from 'react';
import { motion } from 'framer-motion';

const industries = [
  { name: 'Healthcare', icon: '🏥', color: 'from-blue-500/10 to-blue-500/5' },
  { name: 'Government', icon: '🏛️', color: 'from-slate-500/10 to-slate-500/5' },
  { name: 'Education', icon: '🎓', color: 'from-yellow-500/10 to-yellow-500/5' },
  { name: 'Finance', icon: '💳', color: 'from-emerald-500/10 to-emerald-500/5' },
  { name: 'Business', icon: '🏢', color: 'from-purple-500/10 to-purple-500/5' },
  { name: 'NGOs', icon: '🌍', color: 'from-orange-500/10 to-orange-500/5' },
];

export default function IndustriesSection() {
  return (
    <section id="industries" className="py-24 bg-gray-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-6">Who We Serve</h2>
          <p className="text-lg text-muted-foreground">
            We adapt our core technology architectures to the unique regulatory, operational, and user experience requirements of specific sectors.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
          {industries.map((industry, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className={`bg-gradient-to-br ${industry.color} bg-white border border-gray-100 rounded-3xl p-6 text-center hover:-translate-y-2 hover:shadow-lg transition-all duration-300 cursor-pointer`}
            >
              <div className="text-4xl mb-4 grayscale group-hover:grayscale-0 transition-all filter drop-shadow-sm">{industry.icon}</div>
              <h3 className="font-bold text-foreground">{industry.name}</h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
