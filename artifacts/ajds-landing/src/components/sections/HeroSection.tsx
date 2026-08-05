import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowRight, PlayCircle, ShieldCheck, Brain, Users, MessageSquareText, Bot } from 'lucide-react';
import ajdsLogo from '@assets/1abed6a0-48d3-4b20-936a-f5fc57a307a2_1785765976798.jpg';

export default function HeroSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  const scrollToSolutions = () => {
    document.querySelector('#solutions')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToProcess = () => {
    document.querySelector('#process')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative min-h-[100dvh] pt-32 pb-0 md:pt-40 flex flex-col justify-between overflow-hidden">
      
      {/* Decorative Background Blob behind the logo */}
      <div className="absolute top-1/4 right-0 w-[50%] h-[70%] bg-pink-100/50 rounded-full blur-[100px] pointer-events-none -z-10" />

      <div className="container mx-auto px-4 md:px-8 lg:px-12 relative z-10 flex-1 flex flex-col justify-center">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center mb-20">
          
          {/* Left Column: Content */}
          <motion.div 
            className="flex flex-col gap-6 text-left"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Top Tag Row */}
            <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-2">
              <span className="bg-primary/10 text-primary text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">AI-Powered</span>
              <span className="text-primary/40 font-black">•</span>
              <span className="bg-primary/10 text-primary text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">Impact-Driven</span>
              <span className="text-primary/40 font-black">•</span>
              <span className="bg-primary/10 text-primary text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">Future-Ready</span>
            </motion.div>
            
            <motion.h1 
              variants={itemVariants}
              className="text-4xl md:text-6xl lg:text-[4.5rem] font-extrabold tracking-tight text-foreground leading-[1.05]"
            >
              Empowering <br /> Organizations <br />
              Through <span className="text-primary">AI &</span> <br />
              <span className="text-secondary">Digital</span> Innovation
            </motion.h1>
            
            <motion.p 
              variants={itemVariants}
              className="text-lg md:text-xl text-foreground/80 max-w-lg leading-relaxed font-medium mt-2"
            >
              AskJane Digital Solutions helps organizations harness the power of artificial intelligence and digital transformation to drive efficiency, innovation, and sustainable growth.
            </motion.p>
            
            {/* Buttons */}
            <motion.div 
              variants={itemVariants}
              className="flex flex-col sm:flex-row items-center gap-4 mt-4"
            >
              <Button size="lg" className="rounded-lg w-full sm:w-auto h-14 px-8 text-base font-bold group bg-primary hover:bg-primary/90 text-white" onClick={scrollToSolutions}>
                Explore Our Solutions
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button size="lg" variant="outline" className="rounded-lg w-full sm:w-auto h-14 px-8 text-base font-bold border-2 text-foreground border-foreground/10 hover:bg-foreground/5" onClick={scrollToProcess}>
                <PlayCircle className="mr-2 w-5 h-5 text-secondary" />
                See How We Work
              </Button>
            </motion.div>
            
            {/* Trust Badges */}
            <motion.div variants={itemVariants} className="mt-8 flex flex-col sm:flex-row gap-6 pt-6 border-t border-border/50">
              <div className="flex items-center gap-3">
                <ShieldCheck className="text-primary w-6 h-6" />
                <div>
                  <h4 className="text-sm font-bold text-foreground">Secure & Reliable</h4>
                  <p className="text-xs text-muted-foreground">Enterprise-grade security</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Brain className="text-primary w-6 h-6" />
                <div>
                  <h4 className="text-sm font-bold text-foreground">AI-Powered</h4>
                  <p className="text-xs text-muted-foreground">Intelligent solutions</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Users className="text-primary w-6 h-6" />
                <div>
                  <h4 className="text-sm font-bold text-foreground">Expert Team</h4>
                  <p className="text-xs text-muted-foreground">Skilled professionals</p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column: Illustration & Float */}
          <motion.div 
            className="relative lg:h-[600px] w-full flex items-center justify-center lg:justify-end"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            {/* The Logo as Illustration */}
            <div className="relative w-full max-w-md xl:max-w-lg aspect-square flex items-center justify-center">
              {/* SVG luma-key filter: makes black pixels transparent, keeps neon colors opaque */}
              <svg style={{ position: 'absolute', width: 0, height: 0, overflow: 'hidden' }}>
                <defs>
                  <filter id="luma-key" colorInterpolationFilters="sRGB">
                    <feColorMatrix
                      type="matrix"
                      values="1 0 0 0 0
                              0 1 0 0 0
                              0 0 1 0 0
                              0.8 0.8 0.8 0 -0.1"
                    />
                  </filter>
                </defs>
              </svg>
              {/* Pink circle background matching reference */}
              <div
                className="relative w-full h-full rounded-full flex items-center justify-center"
                style={{ background: 'hsl(345, 65%, 87%)' }}
              >
                <img 
                  src={ajdsLogo} 
                  alt="AJDS Cyber Goat Illustration" 
                  className="w-[82%] h-[82%] object-contain"
                  style={{ filter: 'url(#luma-key) saturate(1.4) brightness(1.1)' }}
                />
              </div>
            </div>
            
            {/* Floating Assistant Card */}
            <motion.div 
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-10 lg:top-24 right-0 lg:-right-8 bg-green-50 border border-primary/20 shadow-2xl rounded-2xl p-5 flex flex-col gap-3 z-20 w-64"
            >
              <div className="flex items-center gap-3 mb-1">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                  <Bot size={22} />
                </div>
                <div>
                  <p className="text-sm font-bold text-foreground leading-tight">AskJane<br/>Assistant</p>
                </div>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Hi! I'm your AI assistant. How can I help you today?
              </p>
              <button className="mt-2 w-full bg-secondary hover:bg-secondary/90 text-white rounded-lg py-2.5 px-4 text-xs font-bold flex items-center justify-center gap-2 transition-colors">
                Chat Now <MessageSquareText size={16} />
              </button>
            </motion.div>
            
          </motion.div>
          
        </div>
      </div>
      
      {/* Bottom Green Bar */}
      <div className="w-full bg-[#0D4D2A] mt-auto">
        <div className="container mx-auto px-4 md:px-8 lg:px-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-white/10 border-t border-white/10">
            {[
              { title: "AI Strategy &\nImplementation", subtitle: "Tailored AI solutions" },
              { title: "Digital\nTransformation", subtitle: "Modernize processes" },
              { title: "Data &\nAnalytics", subtitle: "Turn data into insights" },
              { title: "Automation &\nIntegration", subtitle: "Streamline operations" }
            ].map((col, idx) => (
              <div key={idx} className="py-6 px-4 md:px-8 flex flex-col gap-2 group">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded bg-white/10 flex items-center justify-center text-primary shrink-0 group-hover:bg-primary group-hover:text-white transition-colors">
                    {idx === 0 && <Brain size={16} />}
                    {idx === 1 && <PlayCircle size={16} />}
                    {idx === 2 && <ShieldCheck size={16} />}
                    {idx === 3 && <Bot size={16} />}
                  </div>
                  <div>
                    <h3 className="text-white text-sm font-bold leading-snug whitespace-pre-line">{col.title}</h3>
                    <p className="text-white/60 text-xs mt-1">{col.subtitle}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}