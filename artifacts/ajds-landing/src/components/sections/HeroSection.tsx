import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowRight, PlayCircle, ShieldCheck, Brain, Users, Bot, Activity, Cpu, Database, Zap } from 'lucide-react';
import ajdsLogo from '@assets/1abed6a0-48d3-4b20-936a-f5fc57a307a2_1785765976798.jpg';
import ChatWidget from '@/components/ChatWidget';

// ─── Animated live counter ────────────────────────────────────────────────────
function LiveNumber({ target, suffix = '' }: { target: number; suffix?: string }) {
  const [val, setVal] = useState(target - Math.floor(Math.random() * 30));
  useEffect(() => {
    const id = setInterval(() => {
      setVal(v => {
        const next = v + Math.floor(Math.random() * 3 - 1);
        return Math.max(target - 40, Math.min(target + 10, next));
      });
    }, 1800);
    return () => clearInterval(id);
  }, [target]);
  return <span>{val.toLocaleString()}{suffix}</span>;
}

// ─── Floating HUD data cards ──────────────────────────────────────────────────
const HUD_CARDS = [
  { icon: Activity,  label: 'Models Active',   target: 247,    suffix: '',  color: '#EC407A', top: '8%',  left: '3%'  },
  { icon: Cpu,       label: 'AI Ops / sec',    target: 18340,  suffix: '',  color: '#00C853', top: '28%', left: '0%'  },
  { icon: Database,  label: 'Data Points',     target: 99841,  suffix: '+', color: '#EC407A', top: '62%', left: '2%'  },
  { icon: Zap,       label: 'Automations',     target: 512,    suffix: '',  color: '#00C853', top: '80%', left: '5%'  },
];

// ─── Circuit SVG background ───────────────────────────────────────────────────
// viewBox 1000×700 — all coords are absolute within this space
function CircuitBg() {
  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 1000 700"
      preserveAspectRatio="xMidYMid slice"
      style={{ opacity: 0.22 }}
    >
      <defs>
        <pattern id="smalldot" x="0" y="0" width="28" height="28" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="1.2" fill="#EC407A" />
        </pattern>
        <style>{`
          .cl  { stroke-dasharray: 8 18; animation: dash 3s linear infinite; }
          .cls { stroke-dasharray: 6 22; animation: dash 5s linear infinite; }
          .clr { stroke-dasharray: 8 18; animation: dash-rev 4s linear infinite; }
          @keyframes dash     { to { stroke-dashoffset: -120; } }
          @keyframes dash-rev { to { stroke-dashoffset:  120; } }
          .pr1 { animation: pr 3s ease-out infinite 0s; }
          .pr2 { animation: pr 3s ease-out infinite 1s; }
          .pr3 { animation: pr 3s ease-out infinite 2s; }
          @keyframes pr { 0%{r:4;opacity:0.8} 100%{r:55;opacity:0} }
          .bk  { animation: bk 2.2s step-end infinite; }
          @keyframes bk { 0%,100%{opacity:1} 50%{opacity:0.15} }
        `}</style>
      </defs>

      {/* Dot grid */}
      <rect width="1000" height="700" fill="url(#smalldot)" />

      {/* Horizontal lines */}
      <line x1="0" y1="154" x2="1000" y2="154" stroke="#EC407A" strokeWidth="0.9" className="cl" />
      <line x1="0" y1="385" x2="1000" y2="385" stroke="#00C853" strokeWidth="0.9" className="cls" />
      <line x1="0" y1="546" x2="1000" y2="546" stroke="#EC407A" strokeWidth="0.7" className="clr" />

      {/* Vertical lines */}
      <line x1="180" y1="0" x2="180" y2="700" stroke="#00C853" strokeWidth="0.8" className="cl" />
      <line x1="450" y1="0" x2="450" y2="700" stroke="#EC407A" strokeWidth="0.7" className="cls" />
      <line x1="720" y1="0" x2="720" y2="700" stroke="#00C853" strokeWidth="0.8" className="clr" />

      {/* L-shaped traces */}
      <polyline points="0,105 120,105 120,245 280,245" stroke="#EC407A" strokeWidth="1.2" fill="none" className="cl" />
      <polyline points="0,294 80,294 80,420 200,420"  stroke="#00C853" strokeWidth="1.2" fill="none" className="cls" />
      <polyline points="1000,210 850,210 850,350 700,350" stroke="#EC407A" strokeWidth="1.2" fill="none" className="clr" />
      <polyline points="1000,455 800,455 800,560 650,560" stroke="#00C853" strokeWidth="1.2" fill="none" className="cl" />

      {/* Intersection nodes */}
      {([
        [180,154],[450,154],[180,385],[720,385],[180,546],[450,546],
        [280,245],[200,420],[700,350],[650,560]
      ] as [number,number][]).map(([cx,cy],i) => (
        <g key={i}>
          <circle cx={cx} cy={cy} r="3.5" fill="#EC407A" className={i%2===0?'bk':''} />
          <circle cx={cx} cy={cy} r="8"   fill="none" stroke="#EC407A" strokeWidth="0.8" opacity="0.4" />
        </g>
      ))}

      {/* Pulse rings */}
      <circle cx="180" cy="154" r="4" fill="none" stroke="#EC407A" strokeWidth="1.5" className="pr1" />
      <circle cx="720" cy="385" r="4" fill="none" stroke="#00C853" strokeWidth="1.5" className="pr2" />
      <circle cx="450" cy="546" r="4" fill="none" stroke="#EC407A" strokeWidth="1.5" className="pr3" />

      {/* Binary labels */}
      <text x="20"  y="65"  fill="#EC407A" fontSize="10" fontFamily="monospace" opacity="0.55" className="bk">01101001</text>
      <text x="550" y="35"  fill="#00C853" fontSize="10" fontFamily="monospace" opacity="0.55" className="bk">10110100</text>
      <text x="800" y="675" fill="#EC407A" fontSize="10" fontFamily="monospace" opacity="0.55" className="bk">11001010</text>
      <text x="20"  y="680" fill="#00C853" fontSize="10" fontFamily="monospace" opacity="0.55" className="bk">01110011</text>

      {/* HUD corner brackets */}
      <polyline points="20,21 20,49 58,49"    stroke="#EC407A" strokeWidth="2" fill="none" opacity="0.7" />
      <polyline points="980,21 980,49 942,49"  stroke="#EC407A" strokeWidth="2" fill="none" opacity="0.7" />
      <polyline points="20,679 20,651 58,651"  stroke="#00C853" strokeWidth="2" fill="none" opacity="0.7" />
      <polyline points="980,679 980,651 942,651" stroke="#00C853" strokeWidth="2" fill="none" opacity="0.7" />
    </svg>
  );
}

// ─── Main component ───────────────────────────────────────────────────────────
export default function HeroSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.2 } }
  };
  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  const scrollToSolutions = () => document.querySelector('#solutions')?.scrollIntoView({ behavior: 'smooth' });
  const scrollToProcess   = () => document.querySelector('#process')?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section id="home" className="relative min-h-[100dvh] pt-32 pb-0 md:pt-40 flex flex-col justify-between overflow-hidden">

      {/* ── Futuristic background ── */}
      {/* Base gradient: light pink → slightly deeper pink */}
      <div className="absolute inset-0 -z-20" style={{
        background: 'linear-gradient(135deg, hsl(345,100%,96%) 0%, hsl(340,80%,93%) 40%, hsl(150,60%,95%) 100%)'
      }} />

      {/* Radial glow spots */}
      <div className="absolute -z-10 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(236,64,122,0.12) 0%, transparent 70%)' }} />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(0,200,83,0.10) 0%, transparent 70%)' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(236,64,122,0.06) 0%, transparent 70%)' }} />
      </div>

      {/* Animated circuit board overlay */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <CircuitBg />
      </div>

      {/* Floating HUD cards — left side */}
      {HUD_CARDS.map((card, i) => {
        const Icon = card.icon;
        return (
          <motion.div
            key={i}
            className="absolute hidden xl:flex flex-col gap-1 z-10 pointer-events-none"
            style={{ top: card.top, left: card.left }}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 + i * 0.2, duration: 0.5 }}
          >
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 3 + i * 0.7, repeat: Infinity, ease: 'easeInOut' }}
              className="bg-white/70 backdrop-blur-sm border rounded-xl px-3 py-2.5 shadow-lg flex items-center gap-2.5 min-w-[140px]"
              style={{ borderColor: `${card.color}33` }}
            >
              <div className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0"
                style={{ background: `${card.color}18` }}>
                <Icon size={14} style={{ color: card.color }} />
              </div>
              <div>
                <p className="text-[9px] font-semibold uppercase tracking-wider" style={{ color: card.color }}>
                  {card.label}
                </p>
                <p className="text-sm font-extrabold text-gray-800 leading-tight tabular-nums">
                  <LiveNumber target={card.target} suffix={card.suffix} />
                </p>
              </div>
              {/* Status dot */}
              <div className="ml-auto w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: card.color,
                boxShadow: `0 0 6px ${card.color}` }} />
            </motion.div>
          </motion.div>
        );
      })}

      {/* ── Content ── */}
      <div className="container mx-auto px-4 md:px-8 lg:px-12 relative z-10 flex-1 flex flex-col justify-center">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center mb-20">

          {/* Left Column */}
          <motion.div
            className="flex flex-col gap-6 text-left"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* HUD-style label */}
            <motion.div variants={itemVariants} className="flex items-center gap-2">
              <div className="h-px w-8 bg-primary" />
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
                Next-Gen AI Solutions
              </span>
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
              <Button size="lg" className="rounded-lg w-full sm:w-auto h-14 px-8 text-base font-bold group bg-primary hover:bg-primary/90 text-white shadow-lg" style={{ boxShadow: '0 4px 24px rgba(236,64,122,0.3)' }} onClick={scrollToSolutions}>
                Explore Our Solutions
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button size="lg" variant="outline" className="rounded-lg w-full sm:w-auto h-14 px-8 text-base font-bold border-2 text-foreground border-foreground/10 hover:bg-foreground/5 backdrop-blur-sm" onClick={scrollToProcess}>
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

          {/* Right Column: Logo + Chat */}
          <motion.div
            className="relative lg:h-[600px] w-full flex items-center justify-center lg:justify-end"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            {/* Radar rings behind logo */}
            {[1,2,3].map(n => (
              <motion.div
                key={n}
                className="absolute rounded-full border pointer-events-none"
                style={{
                  width: `${n * 34}%`, height: `${n * 34}%`,
                  borderColor: n % 2 === 0 ? 'rgba(0,200,83,0.18)' : 'rgba(236,64,122,0.18)',
                }}
                animate={{ scale: [1, 1.04, 1], opacity: [0.5, 0.9, 0.5] }}
                transition={{ duration: 3 + n, repeat: Infinity, ease: 'easeInOut', delay: n * 0.4 }}
              />
            ))}

            {/* Logo illustration */}
            <div className="relative w-full max-w-md xl:max-w-lg aspect-square flex items-center justify-center z-10">
              <svg style={{ position: 'absolute', width: 0, height: 0, overflow: 'hidden' }}>
                <defs>
                  <filter id="luma-key" colorInterpolationFilters="sRGB">
                    <feColorMatrix type="matrix"
                      values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0.8 0.8 0.8 0 -0.1" />
                  </filter>
                </defs>
              </svg>
              <div
                className="relative w-full h-full rounded-full flex items-center justify-center"
                style={{ background: 'hsl(345, 65%, 87%)' }}
              >
                {/* HUD crosshair corners on logo */}
                {[
                  'top-2 left-2', 'top-2 right-2', 'bottom-2 left-2', 'bottom-2 right-2'
                ].map((pos, i) => (
                  <div key={i} className={`absolute ${pos} w-5 h-5 pointer-events-none`}
                    style={{
                      borderTop: i < 2 ? '2px solid rgba(0,200,83,0.6)' : 'none',
                      borderBottom: i >= 2 ? '2px solid rgba(0,200,83,0.6)' : 'none',
                      borderLeft: i % 2 === 0 ? '2px solid rgba(0,200,83,0.6)' : 'none',
                      borderRight: i % 2 === 1 ? '2px solid rgba(0,200,83,0.6)' : 'none',
                    }}
                  />
                ))}
                <img
                  src={ajdsLogo}
                  alt="AJDS Cyber Goat Illustration"
                  className="w-[82%] h-[82%] object-contain"
                  style={{ filter: 'url(#luma-key) saturate(1.4) brightness(1.1)' }}
                />
              </div>
            </div>

            {/* Chat widget */}
            <ChatWidget />
          </motion.div>

        </div>
      </div>

      {/* Bottom Green Bar */}
      <div className="w-full bg-[#0D4D2A] mt-auto">
        <div className="container mx-auto px-4 md:px-8 lg:px-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-white/10 border-t border-white/10">
            {[
              { title: "AI Strategy &\nImplementation", subtitle: "Tailored AI solutions" },
              { title: "Digital\nTransformation",       subtitle: "Modernize processes" },
              { title: "Data &\nAnalytics",             subtitle: "Turn data into insights" },
              { title: "Automation &\nIntegration",     subtitle: "Streamline operations" }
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
