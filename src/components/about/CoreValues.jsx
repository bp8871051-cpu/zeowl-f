'use client';

import React, { useRef } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  ShieldCheck, 
  Palette, 
  Lightbulb, 
  Users2, 
  Sparkles
} from 'lucide-react';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const coreValues = [
  {
    number: '01',
    title: 'Integrity',
    description:
      'We build lasting trust through open, honest communication, unwavering transparency, and consistency in every project.',
    icon: ShieldCheck,
    tag: 'Core Principle',
  },
  {
    number: '02',
    title: 'Thoughtful Design',
    description:
      'Every digital solution is intentionally crafted to balance functionality, stunning aesthetics, and long-term business value.',
    icon: Palette,
    tag: 'User Centric',
  },
  {
    number: '03',
    title: 'Strategic Thinking',
    description:
      'We combine deep tech expertise with sharp strategic insight to guide progress seamlessly from concept to reality.',
    icon: Lightbulb,
    tag: 'Innovation',
  },
  {
    number: '04',
    title: 'Collaboration',
    description:
      'We work alongside our clients with clarity and proactive support, creating an effortless partnership for long-term growth.',
    icon: Users2,
    tag: 'Partnership',
  },
];

export default function CoreValues() {
  const containerRef = useRef(null);
  const headerRef = useRef(null);
  const gridRef = useRef(null);
  const centerCircleRef = useRef(null);
  const mobileCenterCircleRef = useRef(null);

  useGSAP(
    () => {
      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;

      if (prefersReducedMotion) return;

      // 1. Header Reveal
      if (headerRef.current) {
        gsap.fromTo(
          headerRef.current.children,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: headerRef.current,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }

      // 2. Desktop Center Circle Pop & Floating Animation
      if (centerCircleRef.current) {
        gsap.fromTo(
          centerCircleRef.current,
          { scale: 0, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.9,
            ease: 'back.out(1.7)',
            scrollTrigger: {
              trigger: gridRef.current,
              start: 'top 80%',
              toggleActions: 'play none none reverse',
            },
          }
        );

        // Continuous subtle pulsing/floating
        gsap.to(centerCircleRef.current, {
          y: -5,
          duration: 2.6,
          repeat: -1,
          yoyo: true,
          ease: 'power1.inOut',
        });
      }

      // 3. Mobile Center Circle Reveal
      if (mobileCenterCircleRef.current) {
        gsap.fromTo(
          mobileCenterCircleRef.current,
          { scale: 0.6, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.8,
            ease: 'back.out(1.6)',
            scrollTrigger: {
              trigger: mobileCenterCircleRef.current,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
          }
        );

        // Subtle float for mobile circle too
        gsap.to(mobileCenterCircleRef.current, {
          y: -4,
          duration: 2.6,
          repeat: -1,
          yoyo: true,
          ease: 'power1.inOut',
        });
      }

      // 4. Grid Cards Diagonal / Staggered Entrance
      if (gridRef.current) {
        const cards = gridRef.current.querySelectorAll('.value-card');
        gsap.fromTo(
          cards,
          { y: 35, opacity: 0, scale: 0.97 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.8,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: gridRef.current,
              start: 'top 82%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }
    },
    { scope: containerRef }
  );

  return (
    <section
      id="core-values"
      ref={containerRef}
      className="relative w-full py-16 sm:py-20 lg:py-28 font-sans overflow-hidden bg-[#FBFBFC]"
    >
      {/* Background Graphic Patterns & Glows */}
      <div className="absolute inset-0 pointer-events-none select-none overflow-hidden z-0">
        {/* Subtle grid pattern */}
        <div className="absolute inset-0 bg-[radial-gradient(#06182F08_1.2px,transparent_1.2px)] [background-size:24px_24px] opacity-60" />

        {/* Ambient Warm Gradient Glows */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[350px] bg-gradient-to-tr from-[#0066FF]/[0.08] via-[#06182F]/[0.03] to-transparent rounded-full blur-[110px]" />
        <div className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full bg-[#0066FF]/[0.05] blur-3xl" />
        <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-[#06182F]/[0.04] blur-3xl" />
      </div>

      <div className="max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        
        {/* ======================================================== */}
        {/* SECTION HEADER: Clean Reference Typography with Ryviom Theme */}
        {/* ======================================================== */}
        <div
          ref={headerRef}
          className="flex flex-col items-center text-center mb-12 sm:mb-16 lg:mb-20"
        >
          {/* Top Pill / Badge */}
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#0066FF] text-white font-bold text-xs sm:text-[13px] tracking-wider uppercase mb-4 sm:mb-5 shadow-[0_6px_20px_rgba(0,102,255,0.32)]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Our Core</span>
          </div>

          {/* Big Hero Wordmark */}
          <h2 className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-[76px] font-black tracking-tight text-[#06182F] leading-none mb-3 sm:mb-4">
            Values
          </h2>

          {/* Subtitle with Orange Accent */}
          <div className="flex items-center gap-3">
            <span className="w-6 sm:w-8 h-[2px] bg-[#0066FF]" />
            <p className="font-body text-[#0066FF] text-sm sm:text-base md:text-lg lg:text-xl font-bold tracking-wide">
              What drives our company forward
            </p>
            <span className="w-6 sm:w-8 h-[2px] bg-[#0066FF]" />
          </div>
        </div>

        {/* ======================================================== */}
        {/* 2x2 GRID + PERFECT CIRCULAR LOGO (DESKTOP & MOBILE)      */}
        {/* ======================================================== */}
        <div
          ref={gridRef}
          className="relative max-w-[1050px] mx-auto"
        >
          {/* Desktop connecting lines */}
          <div className="hidden lg:block absolute inset-0 pointer-events-none z-10">
            <div className="absolute top-6 bottom-6 left-1/2 -translate-x-1/2 w-[2px] bg-gradient-to-b from-transparent via-[#0066FF]/25 to-transparent" />
            <div className="absolute left-6 right-6 top-1/2 -translate-y-1/2 h-[2px] bg-gradient-to-r from-transparent via-[#0066FF]/25 to-transparent" />
          </div>

          {/* 4 Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 relative z-0">
            {coreValues.map((item, idx) => {
              const Icon = item.icon;
              return (
                <React.Fragment key={idx}>
                  <div
                    className="value-card group relative bg-white text-[#06182F] rounded-[28px] sm:rounded-[36px] p-6 sm:p-9 shadow-[0_10px_35px_rgba(6,24,47,0.06)] hover:shadow-[0_20px_50px_rgba(0,102,255,0.16)] border border-slate-100 hover:border-[#0066FF]/40 transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between min-h-[230px] sm:min-h-[270px] overflow-hidden"
                  >
                    {/* Subtle Top Orange Hover Accent Bar */}
                    <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#0066FF] via-cyan-400 to-[#0066FF] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                    {/* Top Content: Title & Description */}
                    <div>
                      <div className="flex items-center justify-between mb-2.5 sm:mb-3">
                        <h3 className="font-heading text-xl sm:text-2xl lg:text-[26px] font-black text-[#06182F] tracking-tight group-hover:text-[#0066FF] transition-colors duration-300">
                          {item.title}
                        </h3>
                        <span className="text-[11px] sm:text-xs font-semibold px-2.5 py-1 rounded-full bg-slate-100 text-[#475569] group-hover:bg-blue-50 group-hover:text-[#0066FF] transition-colors">
                          {item.tag}
                        </span>
                      </div>
                      <p className="font-body text-[#64748B] text-xs sm:text-sm lg:text-[15px] leading-relaxed font-normal">
                        {item.description}
                      </p>
                    </div>

                    {/* Bottom Row: Number on left + Cutout Quarter-Circle Icon on right */}
                    <div className="mt-6 sm:mt-8 pt-2 flex items-end justify-between relative">
                      {/* Big Stylized Number */}
                      <span className="font-heading text-3xl sm:text-4xl font-black text-[#0066FF] tracking-tight group-hover:scale-105 transition-transform duration-300">
                        {item.number}
                      </span>

                      {/* Quarter-Circle Notch / Icon Container from user mockup */}
                      <div className="relative -mb-4 -mr-4 sm:-mb-6 sm:-mr-6 w-16 h-16 sm:w-20 sm:h-20 rounded-tl-[28px] sm:rounded-tl-[36px] bg-[#EFF6FF] border-t-2 border-l-2 border-blue-100 flex items-center justify-center pl-1.5 pt-1.5 group-hover:bg-[#0066FF] group-hover:border-[#0066FF] transition-all duration-300 shadow-sm">
                        <Icon className="w-6 h-6 sm:w-8 sm:h-8 text-[#0066FF] group-hover:text-white transition-colors duration-300 stroke-[2.2]" />
                      </div>
                    </div>
                  </div>

                  {/* MOBILE & TABLET: Circular Ryviom Logo badge with Vertical Line connecting Cards */}
                  {idx === 1 && (
                    <div 
                      className="lg:hidden flex flex-col items-center justify-center my-6 relative"
                    >
                      {/* Top Vertical Line connecting from Card 02 */}
                      <div className="w-[2px] h-8 bg-gradient-to-b from-[#0066FF]/40 to-[#0066FF]" />
                      
                      {/* Circular Badge matching Desktop Exactly */}
                      <div
                        ref={mobileCenterCircleRef}
                        className="relative z-10 w-24 h-24 rounded-full bg-white border-4 border-white shadow-[0_12px_30px_rgba(6,24,47,0.12),0_0_20px_rgba(0,102,255,0.18)] flex flex-col items-center justify-center p-2"
                      >
                        {/* Inner Orange Accent Ring */}
                        <div className="absolute inset-1 rounded-full border border-blue-100" />

                        {/* Ryviom Logo */}
                        <div className="relative w-10 h-10 flex items-center justify-center">
                          <Image
                            src="/logo/ryviom-emblem.png"
                            alt="Ryviom Logo"
                            width={40}
                            height={40}
                            className="object-contain drop-shadow-sm"
                          />
                        </div>

                        {/* Ryviom Text */}
                        
                      </div>

                      {/* Bottom Vertical Line connecting to Card 03 */}
                      <div className="w-[2px] h-8 bg-gradient-to-b from-[#0066FF] to-[#0066FF]/40" />
                    </div>
                  )}
                </React.Fragment>
              );
            })}
          </div>

          {/* ======================================================== */}
          {/* DESKTOP CENTER CIRCLE (HUB)                              */}
          {/* ======================================================== */}
          <div className="hidden lg:flex absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 pointer-events-none items-center justify-center">
            
            {/* Soft Ambient Glow */}
            <div className="absolute w-36 h-36 rounded-full bg-[#0066FF]/15 blur-xl pointer-events-none" />

            {/* Clean Center Circular Badge (Exact Round Shape with Ryviom Logo) */}
            <div
              ref={centerCircleRef}
              className="pointer-events-auto relative w-28 h-28 xl:w-32 xl:h-32 rounded-full bg-white border-4 border-white shadow-[0_15px_40px_rgba(6,24,47,0.14),0_0_25px_rgba(0,102,255,0.2)] flex flex-col items-center justify-center p-3 cursor-pointer group hover:scale-105 transition-transform duration-300"
            >
              {/* Inner Solid Clean Accent Border */}
              <div className="absolute inset-1 rounded-full border border-blue-100 group-hover:border-[#0066FF] transition-colors" />

              {/* Ryviom Mascot / Logo Mark */}
              <div className="relative w-12 h-12 xl:w-14 xl:h-14 flex items-center justify-center">
                <Image
                  src="/logo/ryviom-emblem.png"
                  alt="Ryviom IT Solutions Logo"
                  width={52}
                  height={52}
                  className="object-contain drop-shadow-sm group-hover:scale-110 transition-transform duration-300"
                  priority
                />
              </div>

              {/* Little Ryviom Brand Text */}
              
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
