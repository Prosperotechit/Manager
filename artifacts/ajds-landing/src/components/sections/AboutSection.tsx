import React from 'react';
import { motion } from 'framer-motion';
import { Bot, RefreshCw, Zap, ShieldCheck } from 'lucide-react';

const features = [
  {
    icon: <Bot size={28} />,
    title: 'AI Experts',
    description: 'Deep domain expertise in machine learning, LLMs, and predictive modeling.'
  },
  {
    icon: <RefreshCw size={28} />,
    title: 'End-to-End Delivery',
    description: 'We don\'t just strategize. We build, deploy, and integrate systems fully.'
  },
  {
    icon: <Zap size={28} />,
    title: 'Fast Implementation',
    description: 'Accelerated deployment cycles that bring ROI in weeks, not years.'
  },
  {
    icon: <ShieldCheck size={28} />,
    title: 'Continuous Support',
    description: 'Post-launch optimization and monitoring to ensure scalable success.'
  }
];

export default function AboutSection() {
  return (
    <section id="about" className="py-24 bg-transparent relative">
      <div className="container mx-auto px-4 md:px-8 lg:px-12">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <motion.div
             initial={{ opacity: 0, y: 10 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             className="inline-block mb-4"
          >
            <span className="text-xs font-bold text-primary tracking-widest uppercase bg-primary/10 px-3 py-1 rounded-full">Why Choose Us</span>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl md:text-5xl font-extrabold mb-6 text-foreground tracking-tight"
          >
            The Implementation Partner <br />
            You Can Trust
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-lg text-foreground/70 leading-relaxed font-medium"
          >
            AskJane Digital Solutions (AJDS) is not another consulting deck. We are an end-to-end execution firm combining global technological standards with deep local understanding to deliver secure, scalable, and transformative AI systems.
          </motion.p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-3xl p-8 shadow-sm border border-card-border hover:shadow-xl hover:-translate-y-1 hover:shadow-secondary/10 transition-all duration-300 group"
            >
              <div className="w-14 h-14 rounded-2xl bg-secondary/10 text-secondary flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-secondary group-hover:text-white transition-all duration-300">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold mb-3 text-foreground">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}