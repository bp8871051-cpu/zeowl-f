'use client';

import React, { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function AboutHero() {
  const containerRef = useRef(null);
  const headingRef = useRef(null);

  useGSAP(
    () => {
      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;

      if (prefersReducedMotion) return;

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      // Heading: Animate in with smooth slide-up
      if (headingRef.current) {
        tl.fromTo(
          headingRef.current,
          {
            opacity: 0,
            y: 40,
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            delay: 0.1,
          }
        );
      }
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      id="about-hero"
      className="relative w-full min-h-[440px] sm:min-h-[500px] lg:min-h-[580px] flex items-center justify-center overflow-hidden bg-white text-[#06182f] pt-24 sm:pt-28 pb-16 sm:pb-20 font-sans"
    >
      {/* ======================================================== */}
      {/* 1. HIGH-DEFINITION VIDEO BACKGROUND                      */}
      {/* ======================================================== */}
      <div className="absolute inset-0 w-full h-full pointer-events-none select-none overflow-hidden z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover object-center filter contrast-[1.05] brightness-[1]"
        >
          <source src="/about/about-video.mp4" type="video/mp4" />
        </video>

        {/* Subtle, soft cinematic dark gradient so text pop without washing out the video */}
        <div className="absolute inset-0 bg-black/25" />

        {/* Minimal edge blend so it flows smoothly into the next section */}
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-white to-transparent pointer-events-none" />
      </div>

      {/* ======================================================== */}
      {/* 2. FOREGROUND CONTENT: ONLY "ABOUT US" CENTERED           */}
      {/* ======================================================== */}
      <div className="max-w-[1420px] w-[92%] sm:w-[90%] mx-auto relative z-10 flex items-center justify-center">
        {/* Large Bold Clean "ABOUT US" Heading in Center with drop-shadow for 100% crisp contrast */}
        <h1
          ref={headingRef}
          className="font-heading font-black tracking-[-0.03em] leading-tight text-[48px] sm:text-[68px] md:text-[80px] lg:text-[96px] text-white text-center select-none drop-shadow-[0_4px_16px_rgba(0,0,0,0.6)]"
        >
          About <span className="text-[#0066FF]">Us</span>
        </h1>
      </div>
    </section>
  );
}
