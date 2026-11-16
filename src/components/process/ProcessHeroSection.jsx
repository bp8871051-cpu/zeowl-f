'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Lightbulb, Compass, Code, Rocket } from 'lucide-react';

export default function ProcessHeroSection() {
  const sectionRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    gsap.registerPlugin(ScrollTrigger);

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.process-reveal-item',
        { opacity: 0, y: 25 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="process-hero"
      className="relative w-full min-h-[640px] sm:min-h-[700px] lg:min-h-[780px] xl:min-h-[840px] flex items-center overflow-hidden bg-white text-[#06182F] pt-24 sm:pt-28 lg:pt-32 pb-16 sm:pb-20 select-none"
    >
      {/* ======================================================== */}
      {/* 1. SEAMLESS WIDE PROCESS BACKGROUND ARTWORK              */}
      {/* Feathered left edge to eliminate any visible line seam   */}
      {/* ======================================================== */}
      <div className="absolute inset-0 w-full h-full pointer-events-none select-none z-0">
        <img
          src="/process-bg-seamless.jpg"
          alt="Zeowl Process - From Idea Spark to Digital Summit"
          className="w-full h-full object-cover object-[right_center] select-none"
          loading="eager"
        />

        {/* Responsive mobile/tablet background protective overlay */}
        <div className="absolute inset-0 bg-white/85 sm:bg-white/60 lg:hidden pointer-events-none" />
      </div>

      {/* ======================================================== */}
      {/* 2. FOREGROUND CONTENT CONTAINER                           */}
      {/* Shifted slightly to the right with balanced margins      */}
      {/* ======================================================== */}
      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 xl:px-16">
        <div
          ref={contentRef}
          className="w-full max-w-lg lg:max-w-[500px] xl:max-w-[540px] flex flex-col items-center lg:items-start text-center lg:text-left mx-auto lg:ml-12 xl:ml-20"
        >
          {/* Eyebrow Pill */}
          <div className="process-reveal-item inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#06182F]/15 text-[11px] sm:text-xs font-mono uppercase tracking-widest text-[#f57e20] font-bold mb-5 shadow-xs">
            <span className="w-2 h-2 rounded-full bg-[#f57e20] animate-pulse" />
            <span>OUR PROVEN PROCESS</span>
          </div>

          {/* Main Heading */}
          <h1 className="process-reveal-item text-3xl sm:text-4xl md:text-[44px] lg:text-[46px] xl:text-[50px] font-heading font-black tracking-tight text-[#06182F] leading-[1.12] mb-5 text-center lg:text-left">
            From The Spark of An Idea <br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-[#f57e20] via-[#E86714] to-[#C8550B] bg-clip-text text-transparent">
              To Digital Summit
            </span>
          </h1>

          {/* Divider */}
          <div className="process-reveal-item h-[3px] w-16 bg-[#f57e20] rounded-full shadow-[0_2px_8px_rgba(244,123,32,0.4)] mb-5 mx-auto lg:mx-0" />

          {/* Subheading / Description */}
          <p className="process-reveal-item text-sm sm:text-[15px] text-[#475569] font-medium leading-relaxed mb-7 text-center lg:text-left mx-auto lg:mx-0">
            We follow a transparent, collaborative, and agile delivery process engineered to bring clarity to complex challenges and turn your vision into high-impact digital solutions.
          </p>

          {/* Feature Badges Grid (2x2 balanced) */}
          <div className="process-reveal-item grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8 w-full text-left">
            <div className="flex items-center gap-3 p-3 rounded-xl bg-white/95 backdrop-blur-md border border-[#06182F]/10 shadow-[0_2px_10px_rgba(6,24,47,0.03)] hover:border-[#f57e20]/60 hover:shadow-sm transition-all">
              <div className="w-9 h-9 rounded-lg bg-[#f57e20]/15 flex items-center justify-center text-[#f57e20] shrink-0">
                <Lightbulb className="w-4.5 h-4.5" />
              </div>
              <div>
                <div className="text-xs sm:text-[13px] font-heading font-extrabold text-[#06182F]">1. Discovery</div>
                <div className="text-[11px] text-[#64748B] font-mono font-bold">Goal Alignment</div>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 rounded-xl bg-white/95 backdrop-blur-md border border-[#06182F]/10 shadow-[0_2px_10px_rgba(6,24,47,0.03)] hover:border-[#f57e20]/60 hover:shadow-sm transition-all">
              <div className="w-9 h-9 rounded-lg bg-[#f57e20]/15 flex items-center justify-center text-[#f57e20] shrink-0">
                <Compass className="w-4.5 h-4.5" />
              </div>
              <div>
                <div className="text-xs sm:text-[13px] font-heading font-extrabold text-[#06182F]">2. Strategy</div>
                <div className="text-[11px] text-[#64748B] font-mono font-bold">Roadmap & Tech</div>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 rounded-xl bg-white/95 backdrop-blur-md border border-[#06182F]/10 shadow-[0_2px_10px_rgba(6,24,47,0.03)] hover:border-[#f57e20]/60 hover:shadow-sm transition-all">
              <div className="w-9 h-9 rounded-lg bg-[#f57e20]/15 flex items-center justify-center text-[#f57e20] shrink-0">
                <Code className="w-4.5 h-4.5" />
              </div>
              <div>
                <div className="text-xs sm:text-[13px] font-heading font-extrabold text-[#06182F]">3. Execution</div>
                <div className="text-[11px] text-[#64748B] font-mono font-bold">Sprint Builds & QA</div>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 rounded-xl bg-white/95 backdrop-blur-md border border-[#06182F]/10 shadow-[0_2px_10px_rgba(6,24,47,0.03)] hover:border-[#f57e20]/60 hover:shadow-sm transition-all">
              <div className="w-9 h-9 rounded-lg bg-[#f57e20]/15 flex items-center justify-center text-[#f57e20] shrink-0">
                <Rocket className="w-4.5 h-4.5" />
              </div>
              <div>
                <div className="text-xs sm:text-[13px] font-heading font-extrabold text-[#06182F]">4. Scale & Grow</div>
                <div className="text-[11px] text-[#64748B] font-mono font-bold">Continuous Success</div>
              </div>
            </div>
          </div>

          {/* CTA & Explore Buttons */}
          <div className="process-reveal-item flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3.5 sm:gap-4 w-full">
            <a
              href="#our-journey"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3 rounded-full bg-[#f57e20] text-white font-button font-bold text-sm hover:bg-[#06182F] shadow-lg shadow-[#f57e20]/30 hover:shadow-none transition-all duration-300 group cursor-pointer text-center"
            >
              <span>Explore The Journey</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 group-hover:rotate-45 transition-transform" />
            </a>

            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-white hover:bg-[#F8FAFC] text-[#06182F] font-button font-bold text-sm border border-[#06182F]/15 shadow-xs hover:border-[#f57e20] hover:text-[#f57e20] transition-all duration-300 text-center"
            >
              <span>Let's Work Together</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Seamless curved transition from Section 1 (Hero) into Section 2 (#040C1A) */}
      <div className="absolute -bottom-[1px] left-0 right-0 w-full overflow-hidden leading-none z-10 pointer-events-none">
        <svg
          viewBox="0 0 1440 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-14 sm:h-20 md:h-24 lg:h-28 block"
          preserveAspectRatio="none"
        >
          <path
            d="M 0 120 L 1440 120 L 1440 15 C 1180 45 950 100 720 105 C 460 110 200 80 0 75 Z"
            fill="#040C1A"
          />
        </svg>
      </div>
    </section>
  );
}
