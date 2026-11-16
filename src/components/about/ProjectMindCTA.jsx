'use client';

import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Send, Play, Handshake } from 'lucide-react';
import Link from 'next/link';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

// Custom Bespoke Icons matching mockup exactly
function CodeBracketsIcon({ className = 'w-7 h-7 text-[#FF7A18]' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </svg>
  );
}

function LayersStackIcon({ className = 'w-7 h-7 text-[#FF7A18]' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="12 2 2 7 12 12 22 7 12 2" />
      <polyline points="2 17 12 22 22 17" />
      <polyline points="2 12 12 17 22 12" />
    </svg>
  );
}

function CloudInfrastructureIcon({ className = 'w-7 h-7 text-[#FF7A18]' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" />
    </svg>
  );
}

export default function ProjectMindCTA() {
  const sectionRef = useRef(null);
  const leftColRef = useRef(null);
  const rightColRef = useRef(null);

  useGSAP(
    () => {
      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;

      if (prefersReducedMotion) return;

      // Left content reveal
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
              trigger: sectionRef.current,
              start: 'top 82%',
              once: true,
            },
          }
        );
      }

      // Right list reveal
      if (rightColRef.current) {
        gsap.fromTo(
          rightColRef.current.children,
          { x: 35, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.85,
            stagger: 0.14,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 82%',
              once: true,
            },
          }
        );
      }
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="project-in-mind"
      ref={sectionRef}
      className="relative w-full py-20 sm:py-24 lg:py-32 overflow-hidden bg-white text-[#06182F] font-sans"
    >
      {/* ======================================================== */}
      {/* 1. EXACT USER UPLOADED ORANGE FLUID WAVE BACKGROUND      */}
      {/* ======================================================== */}
      <div
        className="absolute inset-0 w-full h-full pointer-events-none select-none z-0 bg-no-repeat bg-cover bg-center opacity-45"
        style={{
          backgroundImage: "url('/about-cta-wave-bg.jpg')",
        }}
        aria-hidden="true"
      />

      {/* Ambient center subtle glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] sm:w-[900px] h-[400px] bg-gradient-to-r from-white/80 via-white/40 to-white/80 pointer-events-none z-0 blur-[60px]"
        aria-hidden="true"
      />

      {/* ======================================================== */}
      {/* 2. MAIN 2-COLUMN SPLIT CONTAINER                         */}
      {/* ======================================================== */}
      <div className="max-w-[1360px] mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          
          {/* ==================================================== */}
          {/* LEFT COLUMN: Headings, Subtext and 2 CTA Buttons     */}
          {/* ==================================================== */}
          <div ref={leftColRef} className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left">
            
            {/* Tagline Badge with Handshake Icon */}
            <div className="inline-flex items-center gap-2 mb-3">
              <span className="text-[#FF7A18]">
                <Handshake className="w-5 h-5 text-[#FF7A18]" />
              </span>
              <span className="text-[12px] sm:text-xs font-black uppercase tracking-[0.22em] text-[#06182F]">
                LET&apos;S BUILD TOGETHER
              </span>
              <span className="w-8 h-[2px] bg-[#FF7A18] rounded-full inline-block ml-1" />
            </div>

            {/* Main Heading with Orange "Mind?" + Hand-drawn Curve */}
            <div className="relative mb-5">
              <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-black text-[#06182F] tracking-tight leading-[1.15]">
                Have a Project in{' '}
                <span className="relative inline-block text-[#FF7A18]">
                  Mind?
                  {/* Subtle Underline Curve Graphic matching mockup */}
                  <svg
                    viewBox="0 0 160 20"
                    className="absolute -bottom-2.5 left-0 w-full h-auto text-[#FF7A18] overflow-visible pointer-events-none"
                    fill="none"
                  >
                    <path
                      d="M 5 8 C 50 18, 110 18, 155 8"
                      stroke="#FF7A18"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </h2>
            </div>

            {/* Subtext description */}
            <p className="font-body text-[#566579] text-base sm:text-lg leading-relaxed font-normal mb-8 sm:mb-9 max-w-xl">
              From custom software to intelligent automation, we turn your ideas into powerful digital solutions.
            </p>

            {/* Action Buttons: 1 Orange Gradient Pill + 1 Outline Pill */}
            <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
              
              {/* Button 1: Start a Conversation */}
              <Link
                href="/contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 sm:px-9 py-3.5 sm:py-4 rounded-full bg-gradient-to-r from-[#FF7A18] to-[#FF9036] hover:from-[#e5680b] hover:to-[#FF7A18] text-white font-bold text-sm sm:text-base shadow-[0_10px_25px_rgba(255,122,24,0.35)] hover:shadow-[0_14px_30px_rgba(255,122,24,0.45)] transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] group cursor-pointer"
              >
                <Send className="w-4 h-4 text-white -rotate-12 transition-transform duration-300 group-hover:translate-x-0.5" />
                <span>Start a Conversation</span>
                <span className="text-base transition-transform duration-300 group-hover:translate-x-1">→</span>
              </Link>

              {/* Button 2: Explore Our Work */}
              <Link
                href="/portfolio"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 sm:px-8 py-3.5 sm:py-4 rounded-full bg-white text-[#06182F] border-[1.8px] border-[#06182F]/80 hover:border-[#FF7A18] hover:text-[#FF7A18] font-bold text-sm sm:text-base shadow-[0_4px_16px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_20px_rgba(255,122,24,0.15)] transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 text-current fill-transparent" />
                <span>Explore Our Work</span>
              </Link>
            </div>
          </div>

          {/* ==================================================== */}
          {/* RIGHT COLUMN: 3 Services Rows with Golden Divider    */}
          {/* ==================================================== */}
          <div className="lg:col-span-5 relative flex flex-col justify-center">
            
            {/* Elegant Vertical Divider Line on Desktop */}
            <div className="hidden lg:block absolute -left-6 xl:-left-8 top-1/2 -translate-y-1/2 w-[2px] h-48 bg-gradient-to-b from-transparent via-[#FF7A18]/60 to-transparent pointer-events-none" />

            <div ref={rightColRef} className="flex flex-col gap-7 sm:gap-8 w-full max-w-md mx-auto lg:mx-0">
              
              {/* Row 1: Custom Development */}
              <div className="flex items-center gap-4 sm:gap-5 group">
                <div className="w-13 h-13 sm:w-14 sm:h-14 rounded-2xl bg-white shadow-[0_6px_20px_rgba(255,122,24,0.12)] border border-orange-100 flex items-center justify-center text-[#FF7A18] group-hover:scale-105 group-hover:border-[#FF7A18]/40 transition-transform duration-300 shrink-0">
                  <CodeBracketsIcon className="w-6 h-6 sm:w-7 sm:h-7 text-[#FF7A18]" />
                </div>
                <div className="flex flex-col">
                  <h3 className="font-heading text-lg sm:text-xl font-extrabold text-[#06182F] tracking-tight group-hover:text-[#FF7A18] transition-colors">
                    Custom Development
                  </h3>
                  <p className="font-body text-[#566579] text-xs sm:text-sm font-medium">
                    Web, Mobile &amp; Enterprise Solutions
                  </p>
                </div>
              </div>

              {/* Row 2: AI & Automation */}
              <div className="flex items-center gap-4 sm:gap-5 group">
                <div className="w-13 h-13 sm:w-14 sm:h-14 rounded-2xl bg-white shadow-[0_6px_20px_rgba(255,122,24,0.12)] border border-orange-100 flex items-center justify-center text-[#FF7A18] group-hover:scale-105 group-hover:border-[#FF7A18]/40 transition-transform duration-300 shrink-0">
                  <LayersStackIcon className="w-6 h-6 sm:w-7 sm:h-7 text-[#FF7A18]" />
                </div>
                <div className="flex flex-col">
                  <h3 className="font-heading text-lg sm:text-xl font-extrabold text-[#06182F] tracking-tight group-hover:text-[#FF7A18] transition-colors">
                    AI &amp; Automation
                  </h3>
                  <p className="font-body text-[#566579] text-xs sm:text-sm font-medium">
                    Automate, Optimize &amp; Grow Faster
                  </p>
                </div>
              </div>

              {/* Row 3: Cloud & DevOps */}
              <div className="flex items-center gap-4 sm:gap-5 group">
                <div className="w-13 h-13 sm:w-14 sm:h-14 rounded-2xl bg-white shadow-[0_6px_20px_rgba(255,122,24,0.12)] border border-orange-100 flex items-center justify-center text-[#FF7A18] group-hover:scale-105 group-hover:border-[#FF7A18]/40 transition-transform duration-300 shrink-0">
                  <CloudInfrastructureIcon className="w-6 h-6 sm:w-7 sm:h-7 text-[#FF7A18]" />
                </div>
                <div className="flex flex-col">
                  <h3 className="font-heading text-lg sm:text-xl font-extrabold text-[#06182F] tracking-tight group-hover:text-[#FF7A18] transition-colors">
                    Cloud &amp; DevOps
                  </h3>
                  <p className="font-body text-[#566579] text-xs sm:text-sm font-medium">
                    Scalable, Secure &amp; Reliable Infrastructure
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
