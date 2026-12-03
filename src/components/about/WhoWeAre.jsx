'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  ArrowRight, 
  Rocket, 
  Handshake
} from 'lucide-react';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function WhoWeAre() {
  const sectionRef = useRef(null);
  const leftContentRef = useRef(null);
  const rightCardsRef = useRef(null);

  useGSAP(
    () => {
      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;

      if (prefersReducedMotion) return;

      // 1. Left Content Reveal
      if (leftContentRef.current) {
        gsap.fromTo(
          leftContentRef.current.children,
          { opacity: 0, y: 35 },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            stagger: 0.12,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: leftContentRef.current,
              start: 'top 82%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }

      // 2. Right Vision & Mission Cards Staggered Slide In
      if (rightCardsRef.current) {
        gsap.fromTo(
          rightCardsRef.current.children,
          { opacity: 0, x: 40 },
          {
            opacity: 1,
            x: 0,
            duration: 0.85,
            stagger: 0.18,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: rightCardsRef.current,
              start: 'top 80%',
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
      id="who-we-are"
      ref={sectionRef}
      className="relative w-full pt-16 sm:pt-20 lg:pt-24 pb-10 sm:pb-14 lg:pb-16 font-sans bg-[#FBFBFC] text-[#06182F] overflow-hidden"
    >
      {/* ======================================================== */}
      {/* Decorative Wave Graphics on Left & Bottom Right Corners  */}
      {/* Matches the user uploaded design exactly                 */}
      {/* ======================================================== */}
      <div className="absolute inset-0 pointer-events-none select-none overflow-hidden z-0">
        {/* Top-Left Wave Curves */}
        <div className="absolute -top-12 -left-16 w-80 h-80 rounded-full bg-gradient-to-br from-[#0066FF]/[0.08] via-[#06182F]/[0.03] to-transparent blur-2xl" />
        <svg
          className="absolute -top-4 -left-8 w-72 h-72 text-slate-200/50"
          viewBox="0 0 200 200"
          fill="none"
        >
          <path
            d="M-20 60 C40 40, 80 120, 160 100 C200 90, 220 140, 240 160"
            stroke="#0066FF"
            strokeWidth="2.5"
            strokeOpacity="0.25"
            strokeLinecap="round"
          />
        </svg>

        {/* Bottom-Right Dark Navy & Orange Curved Waves */}
        <div className="absolute -bottom-16 -right-16 w-96 h-96 pointer-events-none">
          <svg viewBox="0 0 300 300" fill="none" className="w-full h-full">
            <path
              d="M100 300 C160 260, 220 230, 300 240 L300 300 Z"
              fill="#06182F"
            />
            <path
              d="M60 300 C140 240, 220 200, 300 210 L300 240 C220 230, 160 260, 100 300 Z"
              fill="#0066FF"
            />
          </svg>
        </div>
      </div>

      <div className="max-w-[1340px] mx-auto px-6 sm:px-10 lg:px-12 relative z-10">
        
        {/* ======================================================== */}
        {/* TOP ROW: Left Headline & Story + Right Vision & Mission  */}
        {/* ======================================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* LEFT COLUMN: Our Story Headline, Paragraphs & Button */}
          <div
            ref={leftContentRef}
            className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left"
          >
            {/* Pill Eyebrow: Dot with line + Our Story */}
            <div className="flex items-center gap-2.5 mb-4 justify-center lg:justify-start">
              <div className="flex items-center">
                <span className="w-2.5 h-2.5 rounded-full bg-[#0066FF]" />
                <span className="w-8 h-[2px] bg-[#0066FF]" />
              </div>
              <span className="text-[#06182F] font-bold text-sm sm:text-[15px] tracking-wide">
                Our Story
              </span>
            </div>

            {/* Main Headline with curved orange underline */}
            <div className="relative mb-6 w-full flex flex-col items-center lg:items-start">
              <h2 className="font-heading text-3xl sm:text-4xl lg:text-[44px] xl:text-[48px] font-black text-[#06182F] tracking-tight leading-[1.15]">
                Building a Smarter <br />
                Digital Future <span className="text-[#0066FF]">Together</span>
              </h2>

              {/* Curved Orange Swoosh Under "Together" */}
              <svg
                className="absolute -bottom-3.5 left-1/2 -translate-x-1/2 lg:translate-x-0 lg:left-auto lg:right-6 w-44 sm:w-56 text-[#0066FF]"
                viewBox="0 0 240 18"
                fill="none"
              >
                <path
                  d="M4 14 C70 4, 170 3, 236 12"
                  stroke="#0066FF"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            {/* Paragraph 1 */}
            <p className="font-body text-[#475569] text-sm sm:text-[15.5px] leading-[1.75] font-normal mb-4 max-w-xl mx-auto lg:mx-0">
              Ryviom IT Solutions was founded with a simple vision — to empower businesses with innovative technology and creative solutions. What started as a small idea has now grown into a trusted IT partner for clients across industries.
            </p>

            {/* Paragraph 2 */}
            <p className="font-body text-[#475569] text-sm sm:text-[15.5px] leading-[1.75] font-normal mb-8 max-w-xl mx-auto lg:mx-0">
              Our journey is driven by a passion for technology, a commitment to excellence, and a belief in the power of digital transformation.
            </p>

            {/* Button: Know More About Us → */}
            <div className="w-full flex justify-center lg:justify-start">
              <Link
                href="/contact"
                className="font-button inline-flex items-center gap-2.5 px-8 py-3.5 bg-[#0066FF] hover:bg-[#06182F] text-white font-bold text-sm sm:text-[15px] rounded-full shadow-[0_10px_25px_rgba(0,102,255,0.35)] hover:shadow-[0_10px_25px_rgba(6,24,47,0.3)] transition-all duration-300 group cursor-pointer hover:scale-[1.02]"
              >
                <span>Know More About Us</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5" />
              </Link>
            </div>
          </div>

          {/* RIGHT COLUMN: Our Vision & Our Mission Dual Cards */}
          <div
            ref={rightCardsRef}
            className="lg:col-span-5 flex flex-col gap-6 w-full"
          >
            {/* Card 1: Our Vision */}
            <div className="relative bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-7 shadow-[0_12px_35px_rgba(6,24,47,0.06)] border border-slate-100 flex items-center justify-between hover:shadow-[0_18px_45px_rgba(6,24,47,0.1)] transition-all duration-300 group">
              <div className="flex items-center gap-4 sm:gap-5 min-w-0 pr-4">
                {/* Rocket Icon Container with soft circle */}
                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform duration-300 shadow-sm">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#06182F] to-[#1E3A8A] flex items-center justify-center text-[#0066FF]">
                    <Rocket className="w-5 h-5 fill-[#0066FF] text-[#0066FF]" />
                  </div>
                </div>

                {/* Vertical Divider Line */}
                <div className="w-[2px] h-12 bg-[#0066FF]/50 shrink-0 hidden sm:block" />

                {/* Text Content */}
                <div className="min-w-0">
                  <h3 className="font-heading text-lg sm:text-xl font-extrabold text-[#06182F] mb-1">
                    Our Vision
                  </h3>
                  <p className="text-[#64748B] text-xs sm:text-[13.5px] leading-relaxed font-normal">
                    To be a global leader in IT and digital innovation.
                  </p>
                </div>
              </div>

              {/* Watermark Number: 01 */}
              <div className="text-4xl sm:text-5xl font-black text-slate-200/80 font-heading select-none shrink-0 pl-2">
                01
              </div>
            </div>

            {/* Card 2: Our Mission */}
            <div className="relative bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-7 shadow-[0_12px_35px_rgba(6,24,47,0.06)] border border-slate-100 flex items-center justify-between hover:shadow-[0_18px_45px_rgba(6,24,47,0.1)] transition-all duration-300 group">
              <div className="flex items-center gap-4 sm:gap-5 min-w-0 pr-4">
                {/* Handshake Icon Container with soft circle */}
                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform duration-300 shadow-sm">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#06182F] to-[#1E3A8A] flex items-center justify-center text-[#0066FF]">
                    <Handshake className="w-5 h-5 stroke-[2.2] text-[#0066FF]" />
                  </div>
                </div>

                {/* Vertical Divider Line */}
                <div className="w-[2px] h-12 bg-[#0066FF]/50 shrink-0 hidden sm:block" />

                {/* Text Content */}
                <div className="min-w-0">
                  <h3 className="font-heading text-lg sm:text-xl font-extrabold text-[#06182F] mb-1">
                    Our Mission
                  </h3>
                  <p className="text-[#64748B] text-xs sm:text-[13.5px] leading-relaxed font-normal">
                    To deliver innovative, scalable and result-driven solutions.
                  </p>
                </div>
              </div>

              {/* Watermark Number: 02 */}
              <div className="text-4xl sm:text-5xl font-black text-slate-200/80 font-heading select-none shrink-0 pl-2">
                02
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}