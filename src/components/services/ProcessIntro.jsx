'use client';

import React from 'react';

export default function ProcessIntro({
  introRef,
  eyebrowRef,
  lineRef,
  headingRef,
  descRef,
  handwrittenRef,
}) {
  return (
    <div
      ref={introRef}
      className="process-intro flex flex-col justify-center text-left w-full max-w-[440px] z-20"
    >
      {/* 1. EYEBROW: OUR PROCESS ───── */}
      <div className="flex items-center gap-3 mb-3 sm:mb-4">
        <span
          ref={eyebrowRef}
          className="text-[12px] sm:text-[13px] font-bold uppercase tracking-[0.2em] text-[#0066FF] select-none"
          style={{
            fontFamily: 'var(--font-manrope), sans-serif',
          }}
        >
          OUR PROCESS
        </span>
        <span
          ref={lineRef}
          className="h-[2px] bg-[#0066FF] rounded-full inline-block origin-left"
          style={{ width: '45px' }}
        />
      </div>

      {/* 2. MAIN HEADING: From Strategy to Success */}
      <h2
        ref={headingRef}
        className="font-bold tracking-tight mb-2 sm:mb-3 select-none leading-[1.12]"
        style={{
          fontSize: 'clamp(22px, 2.1vw, 32px)',
          fontFamily: 'var(--font-space-grotesk), sans-serif',
        }}
      >
        <span className="block heading-line text-white">
          From Strategy to
        </span>
        <span className="block heading-line text-[#0066FF]">
          Success
        </span>
      </h2>

      {/* 3. DESCRIPTION: Clean 2 natural lines */}
      <p
        ref={descRef}
        className="text-[12px] sm:text-[13px] lg:text-[13.5px] leading-relaxed max-w-[320px] mb-3.5 sm:mb-4.5 font-normal text-white/85"
        style={{
          fontFamily: 'var(--font-inter), sans-serif',
        }}
      >
        A simple and transparent process to deliver result-driven digital solutions.
      </p>

      {/* 4. HANDWRITTEN DECORATION: Caveat font + subtle curved arrow */}
      <div
        ref={handwrittenRef}
        className="decorative-script flex items-center gap-2 pt-0.5 select-none"
      >
        <div
          className="text-[16px] sm:text-[17px] lg:text-[18px] font-normal text-[#0066FF] leading-tight tracking-wide -rotate-2"
          style={{ fontFamily: 'var(--font-caveat), cursive' }}
        >
          <span className="block whitespace-nowrap">A Journey Built</span>
          <span className="block whitespace-nowrap">for Real Results</span>
        </div>

        {/* Small curved handwritten arrow pointing toward the process timeline */}
        <svg
          viewBox="0 0 54 34"
          className="w-8 h-5 text-[#0066FF] -rotate-6 pointer-events-none flex-shrink-0"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M4 22 C 18 12, 32 10, 48 18" />
          <path d="M38 11 L 48 18 L 38 24" />
        </svg>
      </div>
    </div>
  );
}
