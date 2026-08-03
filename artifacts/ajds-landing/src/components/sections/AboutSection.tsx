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
    <section id="about" className="py-24 bg-gray-50/50 border-y border-gray-100 relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl md:text-4xl font-extrabold mb-6"
          >
            The Implementation Partner <br />
            <span className="text-primary">You Can Trust</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-lg text-muted-foreground leading-relaxed"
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
              className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 group"
            >
              <div className="w-14 h-14 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
