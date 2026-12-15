"use client";

import React, { useRef, useState, useEffect } from 'react';
import Image from 'next/image';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(useGSAP);

const LOADING_DURATION = 2.4;

function getPhaseLabel(val) {
  if (val < 35) return 'Architecting Experience';
  if (val < 70) return 'Loading Core Systems';
  if (val < 100) return 'Preparing Interface';
  return 'System Ready';
}

export default function RyviomLoader({ onComplete }) {
  const containerRef = useRef(null);
  const topPillRef = useRef(null);
  const orbitRef = useRef(null);
  const cardRef = useRef(null);
  const progressBlockRef = useRef(null);
  const progressBarRef = useRef(null);
  const phaseRef = useRef(null);
  const percentWrapperRef = useRef(null);
  const percentRef = useRef(null);

  const [isDone, setIsDone] = useState(false);

  const shouldHide = isDone;

  useEffect(() => {
    if (shouldHide) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    if (window.lenis) {
      window.lenis.stop();
    }

    return () => {
      document.body.style.overflow = prevOverflow;
      if (window.lenis) {
        window.lenis.start();
      }
    };
  }, [shouldHide]);

  useGSAP(
    () => {
      if (shouldHide || !containerRef.current) return;

      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;

      const finishLoader = () => {
        setIsDone(true);
        if (window.lenis) {
          window.lenis.start();
        }
        if (onComplete) onComplete();
      };

      if (prefersReducedMotion) {
        if (percentRef.current) percentRef.current.innerText = '100%';
        if (phaseRef.current) phaseRef.current.innerText = 'System Ready';
        gsap.set(
          [
            topPillRef.current,
            orbitRef.current,
            cardRef.current,
            progressBlockRef.current,
            percentWrapperRef.current,
          ],
          { opacity: 1, y: 0, scale: 1 }
        );
        if (progressBarRef.current) {
          gsap.set(progressBarRef.current, { scaleX: 1 });
        }
        gsap.to(containerRef.current, {
          opacity: 0,
          duration: 0.25,
          delay: 0.15,
          ease: 'power2.out',
          onComplete: finishLoader,
        });
        return;
      }

      const progressObj = { value: 0 };

      gsap.set(progressBarRef.current, { scaleX: 0, transformOrigin: 'left center' });
      gsap.set([topPillRef.current, progressBlockRef.current, percentWrapperRef.current], {
        opacity: 0,
        y: 12,
      });
      gsap.set([orbitRef.current, cardRef.current], {
        opacity: 0,
        scale: 0.92,
      });

      const masterTl = gsap.timeline({
        onComplete: () => {
          const exitTl = gsap.timeline({
            onComplete: finishLoader,
          });

          exitTl
            .to(
              [
                topPillRef.current,
                orbitRef.current,
                cardRef.current,
                progressBlockRef.current,
                percentWrapperRef.current,
              ],
              {
                opacity: 0,
                y: -18,
                scale: 0.97,
                duration: 0.35,
                ease: 'power3.in',
                delay: 0.28,
              }
            )
            .to(
              containerRef.current,
              {
                yPercent: -100,
                duration: 0.65,
                ease: 'power4.inOut',
              },
              '-=0.12'
            );
        },
      });

      // 1. Staggered entrance of brand elements
      masterTl
        .to(topPillRef.current, {
          opacity: 1,
          y: 0,
          duration: 0.4,
          ease: 'power3.out',
        })
        .to(
          [orbitRef.current, cardRef.current],
          {
            opacity: 1,
            scale: 1,
            duration: 0.5,
            ease: 'power3.out',
          },
          '-=0.25'
        )
        .to(
          [progressBlockRef.current, percentWrapperRef.current],
          {
            opacity: 1,
            y: 0,
            duration: 0.4,
            ease: 'power2.out',
          },
          '-=0.25'
        );

      // 2. Smooth synchronized progress bar, phase label & percentage count (00% -> 100%)
      masterTl.addLabel('loadStart', 0.18);

      masterTl.to(
        progressObj,
        {
          value: 100,
          duration: LOADING_DURATION,
          ease: 'power1.inOut',
          onUpdate: () => {
            const val = Math.round(progressObj.value);
            if (percentRef.current) {
              percentRef.current.innerText = `${val < 10 ? `0${val}` : val}%`;
            }
            if (phaseRef.current) {
              phaseRef.current.innerText = getPhaseLabel(val);
            }
          },
        },
        'loadStart'
      );

      masterTl.to(
        progressBarRef.current,
        {
          scaleX: 1,
          duration: LOADING_DURATION,
          ease: 'power1.inOut',
        },
        'loadStart'
      );
    },
    { dependencies: [shouldHide], scope: containerRef }
  );

  if (shouldHide) return null;

  return (
    <div
      ref={containerRef}
      data-lenis-prevent
      aria-live="polite"
      aria-label="Loading Ryviom IT Solutions"
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-white overflow-hidden select-none px-5 sm:px-8"
    >
      {/* Subtle tech grid & ambient brand glows */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(#071A350F_1px,transparent_1px)] [background-size:24px_24px] opacity-60" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] sm:w-[480px] md:w-[600px] h-[300px] sm:h-[480px] md:h-[600px] rounded-full bg-gradient-to-tr from-[#0052ff]/[0.07] via-[#00D2FF]/[0.06] to-[#7928CA]/[0.06] blur-[90px] sm:blur-[120px]" />
      </div>

      {/* Top Studio Badge */}
      <div
        ref={topPillRef}
        className="absolute top-6 sm:top-10 z-10 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-50/90 border border-slate-200/80 shadow-xs backdrop-blur-sm"
      >
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#0066FF] opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-[#0066FF]" />
        </span>
        <span className="text-[10px] sm:text-[11px] font-mono font-bold tracking-[0.2em] uppercase text-[#071A35]/80">
          Ryviom IT Solutions
        </span>
      </div>

      {/* Centerpiece: Orbital Rings + Brand Logo Card + Progress */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center w-full max-w-md">
        <div className="relative flex items-center justify-center mb-7 sm:mb-9">
          {/* Concentric Orbital Rings */}
          <div
            ref={orbitRef}
            className="absolute inset-0 flex items-center justify-center pointer-events-none"
          >
            <div className="w-52 h-52 sm:w-64 sm:h-64 md:w-72 md:h-72 rounded-full border border-dashed border-[#0066FF]/25 animate-[spin_18s_linear_infinite]" />
            <div className="absolute w-40 h-40 sm:w-52 sm:h-52 md:w-56 md:h-56 rounded-full border border-[#00D2FF]/25 animate-[spin_12s_linear_infinite_reverse]" />
          </div>

          {/* Elevated Logo Card */}
          <div
            ref={cardRef}
            className="relative bg-white/95 backdrop-blur-md rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-[0_16px_48px_rgba(0,82,255,0.12)] border border-slate-100"
          >
            <Image
              src="/logo/ryviom-logo.png"
              alt="Ryviom IT Solutions"
              width={422}
              height={128}
              loading="eager"
              fetchPriority="high"
              sizes="(max-width: 640px) 128px, (max-width: 768px) 160px, 192px"
              className="w-32 sm:w-40 md:w-48 h-auto object-contain"
            />
          </div>
        </div>

        {/* Synchronized Progress Bar & Dynamic Phase */}
        <div ref={progressBlockRef} className="w-full max-w-[240px] sm:max-w-[300px] flex flex-col items-center">
          <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden mb-3 shadow-inner">
            <div
              ref={progressBarRef}
              className="h-full w-full bg-gradient-to-r from-[#0052ff] via-[#00D2FF] to-[#7928CA] rounded-full origin-left"
              style={{ transform: 'scaleX(0)' }}
            />
          </div>
          <p
            ref={phaseRef}
            className="text-[11px] sm:text-xs font-mono font-semibold tracking-[0.2em] uppercase text-[#071A35]/70"
          >
            Architecting Experience
          </p>
        </div>
      </div>

      {/* Bottom Percentage & Tagline */}
      <div
        ref={percentWrapperRef}
        className="absolute bottom-6 sm:bottom-10 w-full flex flex-col items-center justify-center z-10 pointer-events-none px-4"
      >
        <div
          ref={percentRef}
          className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tighter text-[#071A35] tabular-nums mb-1"
        >
          00%
        </div>
        <span className="text-[10px] sm:text-[11px] tracking-[0.24em] font-semibold text-slate-400 uppercase text-center">
          Engineering Digital Experiences
        </span>
      </div>
    </div>
  );
}
