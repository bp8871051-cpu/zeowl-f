'use client';

import React from 'react';
import { motion } from 'framer-motion';
import {
  Compass,
  Palette,
  Code2,
  ShieldCheck,
  Rocket,
  Sparkles,
} from 'lucide-react';

const processSteps = [
  {
    id: '01',
    label: 'OPTION 01',
    title: 'Discovery & Strategy',
    subtitle: 'Research & Roadmap',
    desc: 'We deep-dive into your business goals, target audience, and technical requirements to craft a clear, actionable product roadmap.',
    icon: Compass,
    color: '#0066FF', // Ryviom Electric Blue
    align: 'right',
  },
  {
    id: '02',
    label: 'OPTION 02',
    title: 'UI/UX & Prototyping',
    subtitle: 'Human-Centered Design',
    desc: 'Crafting intuitive wireframes, interactive Figma prototypes, and scalable design systems that elevate user engagement.',
    icon: Palette,
    color: '#0D9488', // Modern Teal
    align: 'left',
  },
  {
    id: '03',
    label: 'OPTION 03',
    title: 'Agile Development',
    subtitle: 'Clean Modular Code',
    desc: 'High-velocity full-stack engineering using Next.js, cloud APIs, and microservices delivered in transparent two-week sprints.',
    icon: Code2,
    color: '#4F46E5', // Royal Indigo
    align: 'right',
  },
  {
    id: '04',
    label: 'OPTION 04',
    title: 'QA & Security Testing',
    subtitle: 'Zero-Defect Assurance',
    desc: 'Rigorous automated testing, performance benchmarking, and enterprise security audits before any code reaches production.',
    icon: ShieldCheck,
    color: '#00B4D8', // Vivid Cyan
    align: 'left',
  },
  {
    id: '05',
    label: 'OPTION 05',
    title: 'Launch & Scale',
    subtitle: 'Deployment & Growth',
    desc: 'Zero-downtime cloud deployment, 24/7 proactive telemetry monitoring, and continuous optimization for long-term scale.',
    icon: Rocket,
    color: '#7C3AED', // Deep Violet
    align: 'right',
  },
];

export default function OurJourneySection() {
  return (
    <section
      id="our-journey"
      className="relative w-full py-16 sm:py-20 lg:py-28 overflow-hidden bg-gradient-to-b from-[#F8FAFC] via-[#FFFFFF] to-[#F1F5F9]/60 text-[#06182F] font-sans select-none"
    >
      {/* Subtle Ambient Ryviom Background */}
      <div className="absolute inset-0 pointer-events-none select-none z-0">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full bg-[#0066FF]/[0.04] blur-[130px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full bg-[#00D2FF]/[0.05] blur-[130px]" />
        <div className="absolute inset-0 bg-[radial-gradient(#06182F08_1.2px,transparent_1.2px)] [background-size:28px_28px] opacity-75" />
      </div>

      <div className="max-w-[1360px] w-full mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        {/* ======================================================== */}
        {/* SECTION HEADER                                           */}
        {/* ======================================================== */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center text-center mb-14 sm:mb-20"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0066FF]/10 border border-[#0066FF]/20 text-xs font-mono font-bold uppercase tracking-widest text-[#0066FF] mb-3.5 shadow-2xs">
            <Sparkles className="w-3.5 h-3.5 text-[#0066FF]" />
            <span>OUR PROVEN JOURNEY</span>
          </div>

          <h2 className="font-heading font-black text-3xl sm:text-4xl md:text-5xl text-[#06182F] tracking-tight leading-[1.12] mb-3">
            A Structured 5-Step Process{' '}
            <span className="bg-gradient-to-r from-[#0066FF] via-[#00B4D8] to-[#7C3AED] bg-clip-text text-transparent">
              for Digital Success
            </span>
          </h2>

          <p className="font-body text-[#64748B] text-sm sm:text-base max-w-xl">
            From initial discovery to global cloud scale, every milestone is engineered for clarity, speed, and measurable business impact.
          </p>
        </motion.div>

        {/* ======================================================== */}
        {/* DESKTOP: 5-STEP DIAGONAL ASCENDING INFOGRAPHIC           */}
        {/* (Step 01 top-left descending to Step 05 bottom-right)    */}
        {/* ======================================================== */}
        <div className="hidden lg:block relative w-full h-[760px] my-6">
          {/* Subtle Dashed SVG Connector Curve */}
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="absolute inset-0 w-full h-full pointer-events-none z-0"
          >
            <path
              d="M 16 14 C 26 22, 28 26, 33 30.5 S 44 42, 50 47 S 61 58, 67 63.5 S 78 75, 84 80"
              fill="none"
              stroke="#0066FF"
              strokeWidth="0.35"
              strokeDasharray="1.4 1.4"
              strokeOpacity="0.28"
            />
          </svg>

          {/* 5 Descending Nodes */}
          {[...processSteps].map((step, idx) => {
            const Icon = step.icon;
            // Descending positions: idx 0 = top-left (16%, 14%), idx 4 = bottom-right (84%, 80%)
            const leftPct = 16 + idx * 17;
            const topPct = 14 + idx * 16.5;
            const isLeftText = step.align === 'left';

            return (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, scale: 0.85, y: 30 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{
                  duration: 0.65,
                  delay: idx * 0.14,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{ left: `${leftPct}%`, top: `${topPct}%` }}
                className="absolute -translate-x-1/2 -translate-y-1/2 group z-20"
              >
                {/* Outer Colored Half-Arc Ring + White Inner Circle */}
                <motion.div
                  whileHover={{ scale: 1.08 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 18 }}
                  className="relative w-28 h-28 flex items-center justify-center cursor-pointer"
                >
                  {/* Colored Arc Ring */}
                  <div
                    className="absolute inset-0 rounded-full border-[12px] border-b-transparent border-r-transparent -rotate-45 transition-transform duration-500 group-hover:rotate-0"
                    style={{ borderTopColor: step.color, borderLeftColor: step.color }}
                  />

                  {/* White Inner Circle */}
                  <div className="relative w-20 h-20 rounded-full bg-white shadow-[0_10px_30px_rgba(6,24,47,0.14)] border border-slate-100 flex flex-col items-center justify-center z-10">
                    <span className="text-[9px] font-mono font-bold uppercase tracking-wider text-slate-400">
                      STEP
                    </span>
                    <span
                      className="text-2xl font-heading font-black leading-none my-0.5"
                      style={{ color: step.color }}
                    >
                      {step.id}
                    </span>
                    <Icon className="w-4 h-4 mt-0.5" style={{ color: step.color }} />
                  </div>
                </motion.div>

                {/* Horizontal Connector Line + Dot + Text Block */}
                <div
                  className={`absolute top-1/2 -translate-y-1/2 flex items-center ${
                    isLeftText
                      ? 'right-full mr-2 flex-row-reverse'
                      : 'left-full ml-2 flex-row'
                  }`}
                >
                  {/* Connector Line */}
                  <div
                    className="w-16 xl:w-24 h-[2px] shrink-0"
                    style={{ backgroundColor: step.color }}
                  />
                  {/* Connector Dot */}
                  <div
                    className="w-3 h-3 rounded-full shrink-0 shadow-xs ring-2 ring-white"
                    style={{ backgroundColor: step.color }}
                  />

                  {/* Text Content */}
                  <div
                    className={`w-[240px] xl:w-[270px] shrink-0 ${
                      isLeftText ? 'pr-4 text-right' : 'pl-4 text-left'
                    }`}
                  >
                    <h3
                      className="font-heading font-black text-lg tracking-tight uppercase mb-1"
                      style={{ color: step.color }}
                    >
                      {step.title}
                    </h3>
                    <p className="font-body text-[#64748B] text-xs leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* ======================================================== */}
        {/* MOBILE & TABLET: RESPONSIVE VERTICAL CONNECTED TIMELINE  */}
        {/* ======================================================== */}
        <div className="lg:hidden relative flex flex-col gap-8 pl-4 sm:pl-6 before:content-[''] before:absolute before:left-[38px] sm:before:left-[46px] before:top-6 before:bottom-6 before:w-[2px] before:bg-slate-200">
          {processSteps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, x: -25 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.1 }}
                className="relative flex items-start gap-5 sm:gap-6"
              >
                {/* Circle Node */}
                <div
                  className="relative z-10 w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-white shadow-[0_8px_24px_rgba(6,24,47,0.1)] border-4 flex flex-col items-center justify-center shrink-0"
                  style={{ borderColor: step.color }}
                >
                  <span
                    className="text-base sm:text-lg font-heading font-black leading-none"
                    style={{ color: step.color }}
                  >
                    {step.id}
                  </span>
                  <Icon className="w-3.5 h-3.5 mt-0.5" style={{ color: step.color }} />
                </div>

                {/* Card Content */}
                <div className="flex-1 bg-white rounded-2xl p-5 border border-slate-200/80 shadow-[0_6px_20px_rgba(6,24,47,0.05)]">
                  <span
                    className="text-[10px] font-mono font-bold uppercase tracking-widest block mb-1"
                    style={{ color: step.color }}
                  >
                    {step.subtitle}
                  </span>
                  <h3 className="font-heading font-black text-lg text-[#06182F] mb-1.5">
                    {step.title}
                  </h3>
                  <p className="font-body text-[#64748B] text-xs sm:text-sm leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
