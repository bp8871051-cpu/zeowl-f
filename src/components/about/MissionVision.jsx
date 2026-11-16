'use client';

import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

// Bespoke SVGs matching Figma/Design Mockup exactly
function TargetMissionIcon({ className = 'w-7 h-7 text-[#F57E20]' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <circle cx="12" cy="12" r="6" />
      <circle cx="12" cy="12" r="2" fill="currentColor" />
      <path d="M19 5l-7 7" />
      <path d="M15 5h4v4" />
    </svg>
  );
}

function VisionEyeIcon({ className = 'w-7 h-7 text-[#F57E20]' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7z" />
      <circle cx="12" cy="12" r="3.5" />
      <circle cx="12" cy="12" r="1.5" fill="currentColor" />
    </svg>
  );
}

function CodeBracketIcon({ className = 'w-5 h-5 text-[#F57E20]' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </svg>
  );
}

function LayersIcon({ className = 'w-5 h-5 text-[#F57E20]' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="12 2 2 7 12 12 22 7 12 2" />
      <polyline points="2 17 12 22 22 17" />
      <polyline points="2 12 12 17 22 12" />
    </svg>
  );
}

function ChartBarIcon({ className = 'w-5 h-5 text-[#F57E20]' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="20" x2="18" y2="10" />
      <line x1="12" y1="20" x2="12" y2="4" />
      <line x1="6" y1="20" x2="6" y2="14" />
    </svg>
  );
}

export default function MissionVision() {
  const containerRef = useRef(null);
  const leftColRef = useRef(null);
  const orbRef = useRef(null);
  const cardsRef = useRef(null);

  useGSAP(
    () => {
      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;

      if (prefersReducedMotion) return;

      if (leftColRef.current) {
        gsap.fromTo(
          leftColRef.current.children,
          { x: -35, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.85,
            stagger: 0.12,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: leftColRef.current,
              start: 'top 85%',
              once: true,
            },
          }
        );
      }

      if (orbRef.current) {
        gsap.fromTo(
          orbRef.current,
          { scale: 0.75, opacity: 0, rotate: -15 },
          {
            scale: 1,
            opacity: 1,
            rotate: 0,
            duration: 1,
            ease: 'back.out(1.6)',
            scrollTrigger: {
              trigger: orbRef.current,
              start: 'top 85%',
              once: true,
            },
          }
        );
      }

      if (cardsRef.current) {
        gsap.fromTo(
          cardsRef.current.children,
          { scale: 0.88, y: 30, opacity: 0 },
          {
            scale: 1,
            y: 0,
            opacity: 1,
            duration: 0.85,
            stagger: 0.18,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: cardsRef.current,
              start: 'top 85%',
              once: true,
            },
          }
        );
      }
    },
    { scope: containerRef }
  );

  return (
    <section
      id="mission-vision"
      ref={containerRef}
      className="relative w-full py-16 sm:py-20 lg:py-28 bg-[#FAFBFC] font-sans overflow-hidden"
    >
      {/* Background Subtle Waves */}
      <div className="absolute inset-0 w-full h-full pointer-events-none select-none z-0">
        <img
          src="/about-wave-bg.jpg"
          alt="Wave Lines Background"
          className="w-full h-full object-cover object-center opacity-75"
          loading="lazy"
        />
      </div>

      {/* Ambient warm glows */}
      <div className="absolute top-1/2 left-1/3 -translate-y-1/2 w-[450px] h-[350px] bg-[#F57E20]/[0.035] rounded-full blur-[130px] pointer-events-none z-0" />
      <div className="absolute top-1/2 right-10 -translate-y-1/2 w-[400px] h-[300px] bg-[#06182F]/[0.02] rounded-full blur-[120px] pointer-events-none z-0" />

      {/* Main Container Container Box */}
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 xl:gap-12 items-center">

          {/* ======================================================== */}
          {/* 1. LEFT COLUMN: Text + 3 Core Values (Build, Innovate, Grow) */}
          {/* ======================================================== */}
          <div ref={leftColRef} className="lg:col-span-5 flex flex-col items-center lg:items-start text-center lg:text-left">
            {/* Tagline pill badge */}
            <div className="flex items-center gap-2 mb-3">
              <span className="w-8 h-[2.5px] bg-[#F57E20] rounded-full inline-block" />
              <span className="text-[12px] sm:text-xs font-black uppercase tracking-[0.22em] text-[#06182F]/80">
                OUR PURPOSE
              </span>
            </div>

            {/* Main Heading */}
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-[46px] font-black text-[#06182F] tracking-tight leading-[1.12] mb-4">
              Our Mission <span className="text-[#F57E20]">&amp;</span>
              <br />
              Vision
            </h2>

            {/* Description */}
            <p className="text-[#566579] text-sm sm:text-base leading-relaxed font-normal max-w-md mb-8 sm:mb-10">
              Driving digital transformation with innovative solutions, cutting-edge technology and a client-first approach.
            </p>

            {/* 3 Pillars / Values with Orange Accent line on left */}
            <div className="w-full flex items-center justify-center lg:justify-start gap-4 sm:gap-7 border-l-0 lg:border-l-[2.5px] lg:border-[#F57E20] lg:pl-5 py-1">
              {/* Pillar 1 */}
              <div className="flex flex-col items-center lg:items-start">
                <div className="w-8 h-8 rounded-lg bg-[#F57E20]/10 flex items-center justify-center mb-1.5 text-[#F57E20]">
                  <CodeBracketIcon className="w-4 h-4 text-[#F57E20]" />
                </div>
                <span className="text-xs sm:text-[13px] font-bold text-[#06182F]">Build</span>
                <span className="text-[10px] sm:text-[11px] text-[#718096] whitespace-nowrap">Digital Solutions</span>
              </div>

              {/* Pillar 2 */}
              <div className="flex flex-col items-center lg:items-start">
                <div className="w-8 h-8 rounded-lg bg-[#F57E20]/10 flex items-center justify-center mb-1.5 text-[#F57E20]">
                  <LayersIcon className="w-4 h-4 text-[#F57E20]" />
                </div>
                <span className="text-xs sm:text-[13px] font-bold text-[#06182F]">Innovate</span>
                <span className="text-[10px] sm:text-[11px] text-[#718096] whitespace-nowrap">With Technology</span>
              </div>

              {/* Pillar 3 */}
              <div className="flex flex-col items-center lg:items-start">
                <div className="w-8 h-8 rounded-lg bg-[#F57E20]/10 flex items-center justify-center mb-1.5 text-[#F57E20]">
                  <ChartBarIcon className="w-4 h-4 text-[#F57E20]" />
                </div>
                <span className="text-xs sm:text-[13px] font-bold text-[#06182F]">Grow</span>
                <span className="text-[10px] sm:text-[11px] text-[#718096] whitespace-nowrap">Your Business</span>
              </div>
            </div>
          </div>

          {/* ======================================================== */}
          {/* 2. CENTER COLUMN: Circular 3D Glow Orb with Header Logo  */}
          {/* ======================================================== */}
          <div className="lg:col-span-3 flex justify-center items-center my-4 lg:my-0">
            <div ref={orbRef} className="relative w-44 h-44 sm:w-52 sm:h-52 flex items-center justify-center">
              
              {/* Outer Dashed Orbit Line (Slowly Rotating Continuously) */}
              <div className="absolute inset-0 w-full h-full animate-[spin_24s_linear_infinite] pointer-events-none">
                <svg className="w-full h-full" viewBox="0 0 200 200">
                  <circle
                    cx="100"
                    cy="100"
                    r="88"
                    fill="none"
                    stroke="#F57E20"
                    strokeWidth="1.2"
                    strokeDasharray="4 6"
                    opacity="0.45"
                  />
                </svg>

                {/* Satellite Orange Dots orbiting around */}
                <div className="absolute top-2 right-10 w-2.5 h-2.5 rounded-full bg-[#F57E20] shadow-[0_0_10px_#F57E20]" />
                <div className="absolute bottom-5 left-10 w-2 h-2 rounded-full bg-[#F57E20] shadow-[0_0_8px_#F57E20]" />
                <div className="absolute top-1/2 -right-1 w-2.5 h-2.5 rounded-full bg-[#F57E20] shadow-[0_0_10px_#F57E20]" />
              </div>

              {/* 3D Glowing Gradient Ring (Smooth Infinite Gentle Pulse & Slow Rotation) */}
              <div className="absolute inset-3 sm:inset-4 rounded-full p-[4px] bg-gradient-to-tr from-[#F57E20] via-orange-300 to-transparent shadow-[0_12px_36px_rgba(245,126,32,0.22)] animate-[spin_18s_linear_infinite]">
                <div className="w-full h-full rounded-full bg-white flex items-center justify-center shadow-inner p-1">
                  {/* Outer White Raised Bezel */}
                  <div className="w-full h-full rounded-full bg-gradient-to-b from-[#FFFFFF] to-[#F8FAFC] shadow-[0_8px_20px_rgba(0,0,0,0.06)]" />
                </div>
              </div>

              {/* Inner Core: Keep Logo Stable/Upright so brand is always perfectly readable */}
              <div className="relative z-10 w-28 h-28 sm:w-34 sm:h-34 rounded-full bg-white flex items-center justify-center shadow-[0_4px_20px_rgba(0,0,0,0.06),inset_0_2px_8px_rgba(0,0,0,0.03)] border border-slate-100 p-3 sm:p-4 overflow-hidden group hover:scale-105 transition-transform duration-300">
                <img
                  src="/logo/header-logo-clean.png"
                  alt="Zeowl Header Logo"
                  className="w-full h-auto max-h-16 sm:max-h-18 object-contain drop-shadow-[0_2px_10px_rgba(245,126,32,0.18)]"
                />
              </div>

              {/* Horizontal Connecting Nodes on Desktop */}
              <div className="hidden lg:block absolute -right-8 top-1/3 w-8 h-[1px] bg-gradient-to-r from-[#F57E20]/60 to-transparent pointer-events-none" />
              <div className="hidden lg:block absolute -right-8 bottom-1/3 w-8 h-[1px] bg-gradient-to-r from-[#F57E20]/60 to-transparent pointer-events-none" />
            </div>
          </div>

          {/* ======================================================== */}
          {/* 3. RIGHT COLUMN: 2 Slanted Parallelogram Cards           */}
          {/* ======================================================== */}
          <div ref={cardsRef} className="lg:col-span-4 flex flex-col gap-5 sm:gap-6 w-full">
            
            {/* --- CARD 1: Our Mission --- */}
            <div className="relative group bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-7 sm:pl-8 border border-orange-200/50 shadow-[0_12px_32px_rgba(245,126,32,0.1)] hover:shadow-[0_20px_45px_rgba(245,126,32,0.18)] transition-all duration-300 hover:-translate-y-1 overflow-hidden">
              {/* Subtle Slanted Accent Edge at right */}
              <div className="absolute top-0 right-0 w-2 h-full bg-gradient-to-b from-[#F57E20] to-orange-400 opacity-90 rounded-r-2xl" />

              {/* Huge Background Ghost Number "01" */}
              <span className="absolute top-3 right-6 text-5xl sm:text-6xl font-black text-[#06182F]/[0.07] select-none pointer-events-none font-sans">
                01
              </span>

              <div className="relative z-10 flex items-start gap-4">
                {/* Mission Icon Badge */}
                <div className="w-10 h-10 rounded-xl bg-orange-50 border border-orange-100 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <TargetMissionIcon className="w-5 h-5 text-[#F57E20]" />
                </div>

                {/* Content */}
                <div className="flex-1 pr-6">
                  <h3 className="text-lg sm:text-xl font-black text-[#06182F] tracking-tight mb-2">
                    Our Mission
                  </h3>
                  <p className="text-xs sm:text-[13px] text-[#566579] leading-[1.65] font-normal">
                    To deliver innovative, reliable and scalable technology solutions that help businesses grow, optimize operations and create lasting value.
                  </p>
                </div>
              </div>
            </div>

            {/* --- CARD 2: Our Vision --- */}
            <div className="relative group bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-7 sm:pl-8 border border-orange-200/50 shadow-[0_12px_32px_rgba(245,126,32,0.1)] hover:shadow-[0_20px_45px_rgba(245,126,32,0.18)] transition-all duration-300 hover:-translate-y-1 overflow-hidden">
              {/* Subtle Slanted Accent Edge at right */}
              <div className="absolute top-0 right-0 w-2 h-full bg-gradient-to-b from-[#F57E20] to-orange-400 opacity-90 rounded-r-2xl" />

              {/* Huge Background Ghost Number "02" */}
              <span className="absolute top-3 right-6 text-5xl sm:text-6xl font-black text-[#06182F]/[0.07] select-none pointer-events-none font-sans">
                02
              </span>

              <div className="relative z-10 flex items-start gap-4">
                {/* Vision Icon Badge */}
                <div className="w-10 h-10 rounded-xl bg-orange-50 border border-orange-100 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <VisionEyeIcon className="w-5 h-5 text-[#F57E20]" />
                </div>

                {/* Content */}
                <div className="flex-1 pr-6">
                  <h3 className="text-lg sm:text-xl font-black text-[#06182F] tracking-tight mb-2">
                    Our Vision
                  </h3>
                  <p className="text-xs sm:text-[13px] text-[#566579] leading-[1.65] font-normal">
                    To be a trusted global technology partner, recognized for innovation, excellence and empowering businesses in the digital era.
                  </p>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
