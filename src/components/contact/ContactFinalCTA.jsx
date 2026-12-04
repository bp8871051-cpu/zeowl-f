'use client';

import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Sparkles } from 'lucide-react';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function ContactFinalCTA() {
  const containerRef = useRef(null);
  const contentRef = useRef(null);

  useGSAP(
    () => {
      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;

      if (prefersReducedMotion) return;

      if (contentRef.current) {
        gsap.fromTo(
          contentRef.current.children,
          { opacity: 0, y: 35 },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            stagger: 0.16,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: contentRef.current,
              start: 'top 85%',
              once: true,
            },
          }
        );
      }
    },
    { scope: containerRef }
  );

  const handleStartProject = (e) => {
    e.preventDefault();
    const formEl = document.getElementById('contact-form');
    if (formEl) {
      formEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      const nameInput = document.getElementById('fullName');
      if (nameInput) {
        setTimeout(() => nameInput.focus(), 600);
      }
    }
  };

  return (
    <section
      id="final-cta-section"
      ref={containerRef}
      className="relative w-full py-10 sm:py-14 bg-white font-sans overflow-hidden"
    >
      <div className="max-w-[1200px] w-[92%] mx-auto relative z-10">
        <div
          ref={contentRef}
          className="relative rounded-3xl bg-[#06182f] text-white p-7 sm:p-10 lg:p-12 overflow-hidden border border-white/10 shadow-[0_20px_50px_rgba(6,24,47,0.18)]"
        >
          {/* Background Graphic & Atmospheric Depth */}
          <div className="absolute inset-0 w-full h-full pointer-events-none select-none z-0">
            <img
              src="/lets-build-bg.png"
              alt="Ryviom IT Solutions Summit"
              className="w-full h-full object-cover object-center opacity-15 mix-blend-luminosity"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#06182f] via-[#06182f]/90 to-[#06182f]/75" />
          </div>

          {/* Ambient Radial Glow */}
          <div className="absolute -right-20 -top-20 w-[380px] h-[280px] bg-[#0066FF]/25 rounded-full blur-[100px] pointer-events-none" />

          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-6 lg:gap-10 text-center lg:text-left">
            <div className="max-w-xl">
              {/* Eyebrow */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-bold text-[#38BDF8] uppercase tracking-[0.2em] mb-3.5 backdrop-blur-md font-button">
                <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
                <span>HAVE A BIGGER IDEA?</span>
              </div>

              {/* Heading */}
              <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-black text-white tracking-tight leading-[1.15] mb-2.5">
                Let’s Make It <span className="text-[#0066FF]">Happen Together.</span>
              </h2>

              {/* Description */}
              <p className="font-body text-white/75 text-sm sm:text-base leading-relaxed">
                Have a bold idea or a business challenge? Let’s turn it into a powerful digital solution that creates real impact.
              </p>
            </div>

            {/* Right CTA */}
            <div className="flex flex-col items-center lg:items-end shrink-0">
              <button
                type="button"
                onClick={handleStartProject}
                className="font-button inline-flex items-center justify-center gap-3 px-7 py-3.5 bg-[#0066FF] hover:bg-white text-white hover:text-[#06182f] font-bold text-sm sm:text-base rounded-full shadow-[0_0_25px_rgba(0,102,255,0.4)] hover:shadow-[0_0_25px_rgba(255,255,255,0.35)] transition-all duration-300 group cursor-pointer"
              >
                <span>Start Your Project</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
              <p className="font-body text-[11px] text-white/55 tracking-wider mt-3">
                No commitment • Free initial consultation
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
