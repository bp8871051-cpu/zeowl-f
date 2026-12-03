'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  Sparkles, 
  Cpu, 
  Layers, 
  Workflow, 
  TrendingUp,
  ArrowRight,
  CheckCircle2
} from 'lucide-react';

const corePillars = [
  {
    icon: Cpu,
    title: 'Modern Tech Stack',
    desc: 'High-velocity Next.js, reactive TypeScript, scalable microservices, and rock-solid cloud backend architectures.',
    tag: 'Engineering',
    accent: '#0066FF', // Ryviom Orange
    lightBg: 'bg-[#EFF6FF]',
  },
  {
    icon: Layers,
    title: 'Intuitive UI/UX Design',
    desc: 'Human-centered user journeys, pixel-perfect design systems, interactive prototypes, and conversion optimization.',
    tag: 'Experience',
    accent: '#0D9488', // Emerald/Teal
    lightBg: 'bg-[#F0FDFA]',
  },
  {
    icon: Workflow,
    title: 'AI & Smart Workflows',
    desc: 'Intelligent AI process automations, machine learning pipelines, and autonomous workflows that scale business ops.',
    tag: 'Automation',
    accent: '#2563EB', // Tech Blue
    lightBg: 'bg-[#EFF6FF]',
  },
];

const quickMetrics = [
  { val: '99.8%', label: 'On-Time Sprint Delivery' },
  { val: '50+', label: 'Digital Products Launched' },
  { val: '24/7', label: 'Proactive Cloud Telemetry' },
];

export default function ServicesIntro() {
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const metricsRef = useRef(null);
  const pillarsRef = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    gsap.registerPlugin(ScrollTrigger);

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // 1. Header Entrance with slide-up and fade
      if (headerRef.current) {
        gsap.fromTo(
          headerRef.current.children,
          { y: 35, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            stagger: 0.12,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: headerRef.current,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }

      // 2. Metrics Reveal Animation
      if (metricsRef.current) {
        const metricItems = metricsRef.current.querySelectorAll('.metric-item');
        gsap.fromTo(
          metricItems,
          { y: 30, opacity: 0, scale: 0.95 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.75,
            stagger: 0.12,
            ease: 'back.out(1.2)',
            scrollTrigger: {
              trigger: metricsRef.current,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }

      // 3. Capability Pillars Staggered Reveal Animation
      if (pillarsRef.current) {
        const pillarCards = pillarsRef.current.querySelectorAll('.direct-pillar-card');
        gsap.fromTo(
          pillarCards,
          { y: 45, opacity: 0, scale: 0.95 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.85,
            stagger: 0.15,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: pillarsRef.current,
              start: 'top 82%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="services-intro"
      className="relative w-full py-14 sm:py-18 lg:py-24 bg-gradient-to-b from-[#F8FAFC] via-[#F4F6F9] to-[#FFFFFF] text-[#06182F] overflow-hidden font-sans select-none"
    >
      {/* ======================================================== */}
      {/* 1. SOFT NATURAL AMBIENT LIGHT & CURVE ACCENTS            */}
      {/* ======================================================== */}
      <div className="absolute inset-0 pointer-events-none select-none overflow-hidden z-0">
        {/* Soft Ambient Brand Mesh Glows */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[350px] bg-gradient-to-r from-[#0066FF]/[0.06] via-[#2563EB]/[0.03] to-[#0066FF]/[0.05] rounded-full blur-[130px]" />
        <div className="absolute -bottom-20 -left-20 w-[420px] h-[420px] rounded-full bg-[#0066FF]/[0.04] blur-[110px]" />
        <div className="absolute -top-20 -right-20 w-[460px] h-[460px] rounded-full bg-[#06182F]/[0.03] blur-[120px]" />

        {/* Dynamic Architectural Tech Curves / Wave Lines */}
        <svg
          className="absolute inset-0 w-full h-full opacity-35"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          viewBox="0 0 1440 600"
          fill="none"
        >
          <path
            d="M-80,100 C320,30 560,260 980,120 C1260,30 1390,200 1620,150"
            stroke="url(#direct-gradient-1)"
            strokeWidth="1.5"
            strokeDasharray="6 6"
          />
          <path
            d="M-60,450 C280,310 700,540 1140,360 C1380,280 1520,400 1640,370"
            stroke="url(#direct-gradient-2)"
            strokeWidth="1.5"
          />
          <defs>
            <linearGradient id="direct-gradient-1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0066FF" stopOpacity="0.45" />
              <stop offset="50%" stopColor="#0284C7" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#10B981" stopOpacity="0.4" />
            </linearGradient>
            <linearGradient id="direct-gradient-2" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#06182F" stopOpacity="0.2" />
              <stop offset="50%" stopColor="#0066FF" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#2563EB" stopOpacity="0.25" />
            </linearGradient>
          </defs>
        </svg>

        {/* Blueprint Dot Matrix */}
        <div className="absolute inset-0 bg-[radial-gradient(#06182F0B_1.2px,transparent_1.2px)] [background-size:28px_28px] opacity-75" />
      </div>

      {/* ======================================================== */}
      {/* 2. DIRECT PAGE CONTENT (NO BOX WRAPPER - SPANS CLEANLY)  */}
      {/* ======================================================== */}
      <div className="max-w-[1540px] w-full mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 relative z-10">
        
        {/* ======================================================== */}
        {/* TOP SECTION: LEFT HEADINGS + RIGHT 3 METRICS             */}
        {/* ======================================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center mb-12 lg:mb-16">
          
          {/* Left 7 Columns: Eyebrow + Main Title + Subtext */}
          <div ref={headerRef} className="lg:col-span-7 flex flex-col items-start text-left">
            {/* Eyebrow Pill */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/95 backdrop-blur-md border border-slate-200/90 shadow-2xs text-xs font-mono-tech uppercase tracking-widest text-[#0066FF] font-bold mb-3">
              <Sparkles className="w-3.5 h-3.5 text-[#0066FF]" />
              <span>WHAT WE DO</span>
            </div>

            {/* Main Headline */}
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-heading font-black tracking-tight text-[#06182F] leading-[1.12] mb-3">
              Everything You Need <br />
              <span className="text-[#0066FF]">
                To Build, Grow & Scale
              </span>
            </h2>

            {/* Dynamic Accent Divider */}
            <div className="w-20 h-1 bg-gradient-to-r from-[#0066FF] to-[#00D2FF] rounded-full mb-4 shadow-[0_2px_8px_rgba(0,102,255,0.4)]" />

            {/* Subtext */}
            <p className="text-[#64748B] text-base sm:text-lg lg:text-[18px] font-body leading-relaxed max-w-2xl font-normal">
              We combine deep engineering rigor, human-centered product design, and growth strategy to turn complex enterprise ideas into scalable, high-performance digital solutions.
            </p>
          </div>

          {/* Right 5 Columns: 3 Distinctive Metric Cards */}
          <div ref={metricsRef} className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-3.5 w-full">
            {quickMetrics.map((metric, idx) => (
              <div 
                key={idx}
                className="metric-item flex items-center justify-between p-4 sm:p-4.5 rounded-2xl bg-white border border-slate-200/80 shadow-[0_4px_20px_rgba(6,24,47,0.04)] hover:shadow-[0_8px_25px_rgba(6,24,47,0.08)] hover:border-[#0066FF]/50 transition-all duration-300 group hover:-translate-y-0.5"
              >
                <div className="flex flex-col">
                  <span className="text-2xl sm:text-[28px] font-heading font-black text-[#06182F] tracking-tight group-hover:text-[#0066FF] transition-colors">
                    {metric.val}
                  </span>
                  <span className="text-xs sm:text-[13px] text-[#64748B] font-medium tracking-wide">
                    {metric.label}
                  </span>
                </div>
                <div className="w-10 h-10 rounded-xl bg-[#EFF6FF] flex items-center justify-center text-[#0066FF] shrink-0 border border-[#0066FF]/25 group-hover:scale-105 transition-transform">
                  <TrendingUp className="w-5 h-5 stroke-[2.2]" />
                </div>
              </div>
            ))}
          </div>

        </div>

        {/* ======================================================== */}
        {/* BOTTOM SECTION: 3 DIRECT ARCHITECTURAL PILLARS          */}
        {/* Clean, open cards that cover the whole page width        */}
        {/* ======================================================== */}
        <div 
          ref={pillarsRef}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-7 items-stretch"
        >
          {corePillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div
                key={idx}
                className="direct-pillar-card group relative p-6 sm:p-8 rounded-[24px] bg-white border border-slate-200/80 shadow-[0_10px_30px_rgba(6,24,47,0.05)] hover:shadow-[0_20px_45px_rgba(6,24,47,0.1)] transition-all duration-300 flex flex-col justify-between hover:-translate-y-1.5"
              >
                {/* Top Border Accent on hover */}
                <div 
                  className="absolute top-0 inset-x-8 h-[3px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ backgroundColor: pillar.accent }}
                />

                <div>
                  {/* Top Bar: Icon + Category Badge */}
                  <div className="flex items-center justify-between mb-5">
                    <div 
                      className="w-13 h-13 rounded-2xl flex items-center justify-center shadow-xs transition-transform duration-300 group-hover:scale-110"
                      style={{ 
                        backgroundColor: `${pillar.accent}14`,
                        color: pillar.accent
                      }}
                    >
                      <Icon className="w-6 h-6 stroke-[2.2]" />
                    </div>

                    <span 
                      className="text-xs font-mono-tech uppercase font-bold px-3 py-1 rounded-full border tracking-wider"
                      style={{
                        backgroundColor: `${pillar.accent}0A`,
                        borderColor: `${pillar.accent}25`,
                        color: pillar.accent
                      }}
                    >
                      {pillar.tag}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl sm:text-[22px] font-heading font-black text-[#06182F] mb-2.5 group-hover:text-[#0066FF] transition-colors">
                    {pillar.title}
                  </h3>

                  {/* Description */}
                  <p className="text-[#64748B] text-sm sm:text-[14.5px] leading-relaxed font-normal">
                    {pillar.desc}
                  </p>
                </div>

                {/* Bottom Status Indicator */}
                <div className="w-full pt-5 mt-6 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-[#64748B]">
                  <span className="group-hover:text-[#06182F] transition-colors">CORE CAPABILITY</span>
                  <div 
                    className="w-2.5 h-2.5 rounded-full transition-transform group-hover:scale-125"
                    style={{ backgroundColor: pillar.accent }}
                  />
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
