'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { 
  Code2, 
  Bot, 
  Layers, 
  Rocket, 
  Sparkles,
  ArrowRight,
  TrendingUp,
  ShieldCheck
} from 'lucide-react';

const capabilities = [
  { 
    id: '01', 
    title: 'Web Engineering', 
    desc: 'High-velocity Next.js, scalable cloud APIs & distributed microservices.',
    icon: Code2,
    gradient: 'from-[#0066FF] to-[#00D2FF]',
    accent: '#0066FF',
    badge: '99.9% Uptime'
  },
  { 
    id: '02', 
    title: 'AI & Automation', 
    desc: 'Autonomous multi-agent workflows, LLM pipelines & smart data intelligence.',
    icon: Bot,
    gradient: 'from-[#7928CA] to-[#0066FF]',
    accent: '#7928CA',
    badge: 'AI Workflows'
  },
  { 
    id: '03', 
    title: 'Experience Design', 
    desc: 'Human-centered UI/UX systems, clickable prototypes & WCAG accessibility.',
    icon: Layers,
    gradient: 'from-[#00D2FF] to-[#0066FF]',
    accent: '#00D2FF',
    badge: 'Design Systems'
  },
  { 
    id: '04', 
    title: 'Scale & Performance', 
    desc: 'Sub-second response latencies, cloud telemetry & enterprise infrastructure.',
    icon: Rocket,
    gradient: 'from-[#0066FF] to-[#7928CA]',
    accent: '#0066FF',
    badge: 'Sub-50ms Latency'
  },
];

// Framer Motion Animation Variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { 
    opacity: 0, 
    y: 50, 
    scale: 0.94,
    rotateX: 10
  },
  visible: { 
    opacity: 1, 
    y: 0, 
    scale: 1,
    rotateX: 0,
    transition: { 
      duration: 0.7, 
      ease: [0.22, 1, 0.36, 1] 
    } 
  },
};

const headerVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { 
      duration: 0.8, 
      ease: [0.22, 1, 0.36, 1] 
    } 
  },
};

export default function WhyZeowl() {
  return (
    <section
      id="why-ryviom"
      className="relative w-full bg-gradient-to-b from-[#FFFFFF] via-[#F8FAFC] to-[#FFFFFF] py-18 sm:py-24 lg:py-28 overflow-hidden font-sans text-[#07132B] select-none"
    >
      {/* Background Ambient Ryviom Blue Glows */}
      <div className="absolute inset-0 pointer-events-none select-none z-0">
        <motion.div 
          animate={{ 
            scale: [1, 1.08, 1],
            opacity: [0.05, 0.08, 0.05]
          }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[400px] bg-gradient-to-r from-[#0066FF] via-[#7928CA] to-[#00D2FF] rounded-full blur-[140px]" 
        />
        <div className="absolute inset-0 bg-[radial-gradient(#07132B08_1.2px,transparent_1.2px)] [background-size:24px_24px] opacity-70" />
      </div>

      <div className="max-w-[1440px] w-[92%] sm:w-[90%] mx-auto relative z-10 flex flex-col items-center">
        
        {/* Header with Framer Motion scroll trigger */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.3 }}
          variants={headerVariants}
          className="flex flex-col items-center text-center max-w-4xl mx-auto mb-14 sm:mb-18"
        >
          {/* Eyebrow Pill */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0066FF]/10 border border-[#0066FF]/25 shadow-xs mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#0066FF]" />
            <span className="text-[#0066FF] uppercase text-xs font-bold tracking-widest font-mono">
              WHY RYVIOM IT SOLUTIONS
            </span>
          </div>

          {/* Headline */}
          <h2 className="font-extrabold tracking-tight leading-[1.08] text-3xl sm:text-4xl md:text-5xl lg:text-[58px] text-[#07132B] mb-4">
            Built for Results.{' '}
            <span className="bg-gradient-to-r from-[#0066FF] via-[#00D2FF] to-[#7928CA] bg-clip-text text-transparent">
              Engineered for Growth.
            </span>
          </h2>

          {/* Paragraph */}
          <p className="text-[#64748B] text-base sm:text-lg lg:text-[18px] leading-relaxed max-w-2xl font-normal">
            We unite advanced engineering precision, intuitive product design, and intelligent AI automation to develop digital ecosystems that elevate modern enterprises.
          </p>
        </motion.div>

        {/* 4 Ryviom Capability Cards with Framer Motion Stagger */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.2 }}
          variants={containerVariants}
          className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-7 items-stretch"
        >
          {capabilities.map((cap) => {
            const Icon = cap.icon;
            return (
              <motion.div
                key={cap.id}
                variants={cardVariants}
                whileHover={{ 
                  y: -8, 
                  scale: 1.02,
                  transition: { duration: 0.3, ease: 'easeOut' }
                }}
                whileTap={{ scale: 0.98 }}
                className="group relative p-6 sm:p-7 rounded-[24px] bg-white border border-slate-200/90 shadow-[0_8px_25px_rgba(7,19,43,0.05)] hover:shadow-[0_20px_45px_rgba(0,102,255,0.15)] hover:border-[#0066FF]/50 transition-all duration-300 flex flex-col justify-between overflow-hidden cursor-pointer"
              >
                {/* Top Border Accent Line on Hover */}
                <div className={`absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r ${cap.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />

                <div>
                  {/* Top Bar: Icon Container + Badge */}
                  <div className="flex items-center justify-between mb-5">
                    <motion.div 
                      whileHover={{ rotate: [0, -10, 10, 0] }}
                      transition={{ duration: 0.5 }}
                      className="w-13 h-13 rounded-2xl flex items-center justify-center shadow-xs"
                      style={{ 
                        backgroundColor: `${cap.accent}14`,
                        color: cap.accent 
                      }}
                    >
                      <Icon className="w-6 h-6 stroke-[2.2]" />
                    </motion.div>

                    <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-full bg-slate-100 text-[#07132B]/80 group-hover:bg-[#0066FF]/10 group-hover:text-[#0066FF] transition-colors">
                      {cap.badge}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-heading font-black text-[#07132B] tracking-tight mb-2 group-hover:text-[#0066FF] transition-colors">
                    {cap.title}
                  </h3>

                  {/* Description */}
                  <p className="text-[#64748B] text-xs sm:text-[13.5px] leading-relaxed">
                    {cap.desc}
                  </p>
                </div>

                {/* Bottom Bar: Index and Animated Arrow */}
                <div className="pt-4 mt-6 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-[#0066FF]">
                  <span className="font-mono text-slate-400">STAGE {cap.id}</span>
                  <div className="inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    <span>Explore</span>
                    <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}
