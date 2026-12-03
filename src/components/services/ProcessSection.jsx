'use client';

import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  Lightbulb, 
  Compass, 
  Code2, 
  Rocket,
  ArrowRight,
  Sparkles
} from 'lucide-react';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

// Highly harmonized Ryviom color system
const infographicSteps = [
  {
    step: 'OPTIONS 01',
    stageNumber: '01',
    title: 'Understand Goals',
    subtitle: 'Discovery & Vision',
    desc: 'Deep-dive into your brand identity, target market, and core challenges to establish a clear architectural roadmap.',
    icon: Lightbulb,
    color: '#0066FF', // Ryviom Warm Amber/Orange
    accentBg: 'bg-gradient-to-br from-[#0066FF] to-[#0052CC]',
    lightBg: 'bg-[#EFF6FF]',
    glowColor: 'rgba(0, 102, 255, 0.25)',
  },
  {
    step: 'OPTIONS 02',
    stageNumber: '02',
    title: 'Plan Strategy',
    subtitle: 'Architecture & Scope',
    desc: 'Engineering comprehensive technical specifications, clickable UX wireframes, and secure database structures before execution.',
    icon: Compass,
    color: '#0D9488', // Elegant Teal / Cyan
    accentBg: 'bg-gradient-to-br from-[#0D9488] to-[#0F766E]',
    lightBg: 'bg-[#F0FDFA]',
    glowColor: 'rgba(13, 148, 136, 0.25)',
  },
  {
    step: 'OPTIONS 03',
    stageNumber: '03',
    title: 'Design & Develop',
    subtitle: 'Agile Engineering',
    desc: 'Ultra-modern UI/UX design translated into lightning-fast, modular code with agile two-week continuous delivery cycles.',
    icon: Code2,
    color: '#2563EB', // Ryviom Tech Blue
    accentBg: 'bg-gradient-to-br from-[#2563EB] to-[#1D4ED8]',
    lightBg: 'bg-[#EFF6FF]',
    glowColor: 'rgba(37, 99, 235, 0.25)',
  },
  {
    step: 'OPTIONS 04',
    stageNumber: '04',
    title: 'Launch & Scale',
    subtitle: 'Review & Growth',
    desc: 'Strict automated QA pipelines, zero-downtime cloud deployment, and 24/7 telemetry monitoring to guarantee 99.9% uptime.',
    icon: Rocket,
    color: '#7C3AED', // Royal Indigo / Violet
    accentBg: 'bg-gradient-to-br from-[#7C3AED] to-[#6D28D9]',
    lightBg: 'bg-[#F5F3FF]',
    glowColor: 'rgba(124, 58, 237, 0.25)',
  },
];

export default function ProcessSection() {
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const cardsContainerRef = useRef(null);

  useGSAP(
    () => {
      // 1. Header reveal with smooth stagger
      if (headerRef.current) {
        gsap.fromTo(
          headerRef.current.children,
          { y: 35, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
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

      // 2. Step Cards Sequential Stagger Entrance on Scroll
      if (cardsContainerRef.current) {
        const cardElements = cardsContainerRef.current.querySelectorAll('.infographic-card-item');
        
        gsap.fromTo(
          cardElements,
          {
            y: 60,
            opacity: 0,
            scale: 0.92,
          },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.9,
            stagger: 0.2, // Sequential one-by-one pop in
            ease: 'back.out(1.4)',
            scrollTrigger: {
              trigger: cardsContainerRef.current,
              start: 'top 80%',
              toggleActions: 'play none none reverse',
            },
          }
        );

        // Arrows pulse reveal
        const arrows = cardsContainerRef.current.querySelectorAll('.flow-arrow-indicator');
        gsap.fromTo(
          arrows,
          { scale: 0, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.5,
            stagger: 0.22,
            delay: 0.4,
            ease: 'elastic.out(1.2, 0.5)',
            scrollTrigger: {
              trigger: cardsContainerRef.current,
              start: 'top 78%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="process"
      ref={sectionRef}
      className="relative w-full py-14 sm:py-16 lg:py-20 overflow-hidden bg-gradient-to-b from-[#F8FAFC] via-[#F4F6F9] to-[#FFFFFF] text-[#06182F] font-sans"
    >
      {/* ======================================================== */}
      {/* RICH BRANDED VISUAL BACKGROUND: Mesh Orbs & Wave Curves  */}
      {/* ======================================================== */}
      <div className="absolute inset-0 pointer-events-none select-none overflow-hidden z-0">
        {/* Soft Ambient Brand Mesh Glows */}
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[1000px] h-[400px] bg-gradient-to-b from-[#0066FF]/[0.08] via-[#2563EB]/[0.05] to-transparent rounded-full blur-[130px]" />
        <div className="absolute top-1/3 -left-32 w-[450px] h-[450px] rounded-full bg-[#0066FF]/[0.07] blur-[120px]" />
        <div className="absolute -bottom-24 -right-24 w-[500px] h-[500px] rounded-full bg-[#06182F]/[0.06] blur-[130px]" />

        {/* Dynamic Architectural Tech Curves / Wave Lines */}
        <svg
          className="absolute inset-0 w-full h-full opacity-35"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          viewBox="0 0 1440 600"
          fill="none"
        >
          <path
            d="M-80,110 C300,30 520,290 940,130 C1220,30 1380,210 1620,150"
            stroke="url(#ryviom-gradient-1)"
            strokeWidth="1.75"
            strokeDasharray="6 6"
          />
          <path
            d="M-60,490 C280,330 700,580 1140,390 C1380,310 1520,430 1640,400"
            stroke="url(#ryviom-gradient-2)"
            strokeWidth="1.5"
          />
          <path
            d="M-30,270 C420,190 820,390 1220,210 C1420,130 1540,230 1670,190"
            stroke="url(#ryviom-gradient-1)"
            strokeWidth="1"
            strokeOpacity="0.4"
          />
          <defs>
            <linearGradient id="ryviom-gradient-1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0066FF" stopOpacity="0.6" />
              <stop offset="50%" stopColor="#0D9488" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#2563EB" stopOpacity="0.6" />
            </linearGradient>
            <linearGradient id="ryviom-gradient-2" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#06182F" stopOpacity="0.3" />
              <stop offset="50%" stopColor="#0066FF" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#7C3AED" stopOpacity="0.35" />
            </linearGradient>
          </defs>
        </svg>

        {/* High-Precision Tech Blueprint Dot Matrix */}
        <div className="absolute inset-0 bg-[radial-gradient(#06182F0F_1.2px,transparent_1.2px)] [background-size:28px_28px] opacity-75" />
      </div>

      {/* ======================================================== */}
      {/* CONTAINER: Expanded width across the whole screen        */}
      {/* ======================================================== */}
      <div className="max-w-[1540px] w-full mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 relative z-10">
        
        {/* ======================================================== */}
        {/* SECTION HEADER: Crisp Branding, Badges & Colors          */}
        {/* ======================================================== */}
        <div
          ref={headerRef}
          className="flex flex-col items-center text-center mb-12 sm:mb-14"
        >
          {/* Eyebrow Pill */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/95 backdrop-blur-md border border-slate-200/90 shadow-xs text-xs font-bold uppercase tracking-widest text-[#0066FF] mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#0066FF]" />
            <span>OUR WORKING PROCESS</span>
          </div>

          {/* Main Title: BUSINESS INFOGRAPHIC */}
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight text-[#06182F] mb-3">
            BUSINESS <span className="bg-gradient-to-r from-[#0066FF] to-[#00D2FF] bg-clip-text text-transparent">INFOGRAPHIC</span>
          </h2>

          {/* 4 Colored Indicator Dots */}
          <div className="flex items-center justify-center gap-2.5 my-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#0066FF] shadow-[0_0_10px_rgba(0,102,255,0.8)] ring-2 ring-white" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#0D9488] shadow-[0_0_10px_rgba(13,148,136,0.8)] ring-2 ring-white" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#2563EB] shadow-[0_0_10px_rgba(37,99,235,0.8)] ring-2 ring-white" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#7C3AED] shadow-[0_0_10px_rgba(124,58,237,0.8)] ring-2 ring-white" />
          </div>

          {/* Subtitle */}
          <p className="font-body text-[#475569] text-sm sm:text-base max-w-xl mt-2 font-medium">
            A structured four-stage methodology turning your ambitious digital ideas into scalable enterprise solutions.
          </p>
        </div>

        {/* ======================================================== */}
        {/* INFOGRAPHIC 4-STEP CARDS: Beautiful Harmonized Colors    */}
        {/* ======================================================== */}
        <div
          ref={cardsContainerRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-5 xl:gap-7 items-stretch"
        >
          {infographicSteps.map((step, idx) => {
            const Icon = step.icon;
            const isLast = idx === infographicSteps.length - 1;

            return (
              <div
                key={idx}
                className="infographic-card-item group relative flex flex-col pt-3 pl-3 transition-all duration-300"
              >
                {/* 1. OUTER OFFSET BORDER FRAME (Original Reference Visual) */}
                <div 
                  className="absolute inset-0 top-0 left-0 rounded-[24px] border-2 pointer-events-none transition-all duration-300 group-hover:scale-[1.01]"
                  style={{ 
                    borderColor: step.color,
                    boxShadow: `0 8px 24px -6px ${step.glowColor}`
                  }}
                >
                  {/* Top-Right Decorative Corner Dot from Reference */}
                  <div 
                    className="absolute -top-1.5 -right-1.5 w-3.5 h-3.5 rounded-full shadow-md ring-2 ring-white"
                    style={{ backgroundColor: step.color }}
                  />
                </div>

                {/* 2. MAIN WHITE CARD WITH LEFT VERTICAL SIDE TAB */}
                <div className="relative z-10 w-full h-full bg-white rounded-[20px] shadow-[0_12px_32px_rgba(6,24,47,0.06)] hover:shadow-[0_20px_45px_rgba(6,24,47,0.12)] border border-slate-100 flex overflow-hidden transition-all duration-300 hover:-translate-y-1.5">
                  
                  {/* Left Vertical Gradient Color Tab (Rotated Text "OPTIONS 01") */}
                  <div 
                    className={`w-10 sm:w-11 ${step.accentBg} text-white flex items-center justify-center font-heading font-black text-xs tracking-widest shrink-0 py-4 shadow-inner`}
                  >
                    <span 
                      className="whitespace-nowrap transform -rotate-90 select-none uppercase tracking-wider text-[11px]"
                    >
                      {step.step}
                    </span>
                  </div>

                  {/* Card Main Body */}
                  <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between items-center text-center">
                    <div>
                      {/* Central Line-Art Icon with Soft Brand Glow */}
                      <div 
                        className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110 shadow-xs border border-white`}
                        style={{ 
                          backgroundColor: `${step.color}14`,
                          color: step.color,
                          boxShadow: `0 4px 14px ${step.color}20`
                        }}
                      >
                        <Icon className="w-7 h-7 stroke-[2.2]" />
                      </div>

                      {/* Title */}
                      <h3 
                        className="font-heading text-lg sm:text-[19px] font-black tracking-tight mb-1 transition-colors uppercase"
                        style={{ color: step.color }}
                      >
                        {step.title}
                      </h3>

                      {/* Subtitle */}
                      <span className="text-[11px] font-bold text-[#64748B] uppercase tracking-wider block mb-3">
                        {step.subtitle}
                      </span>

                      {/* Description */}
                      <p className="font-body text-[#475569] text-xs sm:text-[13px] leading-relaxed font-normal">
                        {step.desc}
                      </p>
                    </div>

                    {/* Bottom Status / Stage Indicator */}
                    <div className="w-full pt-4 mt-4 border-t border-slate-100 flex items-center justify-between text-[11px] font-bold text-[#64748B]">
                      <span>STAGE {step.stageNumber} OF 04</span>
                      <span 
                        className="w-2.5 h-2.5 rounded-full shadow-xs" 
                        style={{ backgroundColor: step.color }}
                      />
                    </div>
                  </div>

                </div>

                {/* 3. CONNECTING FLOW ARROW (Visible on Desktop) */}
                {!isLast && (
                  <div className="flow-arrow-indicator hidden lg:flex absolute -right-3.5 top-1/2 -translate-y-1/2 z-20 pointer-events-none items-center justify-center">
                    <div 
                      className="w-7 h-7 rounded-full bg-white border-2 shadow-sm flex items-center justify-center transition-transform group-hover:translate-x-0.5"
                      style={{ 
                        borderColor: step.color,
                        color: step.color 
                      }}
                    >
                      <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" />
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
