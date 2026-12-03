'use client';

import React from 'react';

export default function ProcessStep({
  number,
  icon: IconComponent,
  title,
  description,
  isActive = false,
  stepRef,
  onSelect,
}) {
  return (
    <div
      ref={stepRef}
      onClick={onSelect}
      onMouseEnter={onSelect}
      className="process-step group relative flex flex-col items-center text-center cursor-pointer select-none w-full"
    >
      {/* 1. NUMBER: Positioned ABOVE Icon (Static size, no grow) */}
      <span
        className={`step-number text-[13px] sm:text-[14px] font-bold mb-2 tracking-widest transition-colors duration-300 ${
          isActive
            ? 'text-[#0066FF]'
            : 'text-white/70 group-hover:text-[#0066FF]'
        }`}
        style={{ fontFamily: 'var(--font-jetbrains-mono), monospace' }}
      >
        {number}
      </span>

      {/* 2. CIRCULAR ICON: Constant fixed size, completely stable (NO GROW / NO SCALE) */}
      <div
        className={`step-circle relative w-[60px] h-[60px] sm:w-[64px] sm:h-[64px] rounded-full flex items-center justify-center transition-colors duration-300 z-10 ${
          isActive
            ? 'border-2 border-[#0066FF] bg-[#102035] shadow-[0_0_18px_rgba(255,122,24,0.45)]'
            : 'border border-[rgba(255,122,24,0.45)] bg-[#071629] group-hover:border-[#0066FF] group-hover:bg-[#0c1f38]'
        }`}
      >
        {/* Icon Component (Static size, no scaling) */}
        <IconComponent
          className={`w-6 h-6 sm:w-7 sm:h-7 transition-colors duration-300 ${
            isActive
              ? 'text-[#0066FF]'
              : 'text-white/90 group-hover:text-[#0066FF]'
          }`}
          strokeWidth={1.85}
        />
      </div>

      {/* 3. TITLE: Space Grotesk 14-15px (Static size, no scale) */}
      <h3
        className={`step-title mt-3 font-medium sm:font-semibold text-[14px] sm:text-[15px] leading-tight text-center whitespace-pre-line tracking-tight transition-colors duration-300 min-h-[36px] flex items-center justify-center ${
          isActive
            ? 'text-white font-bold'
            : 'text-white/85 group-hover:text-white'
        }`}
        style={{ fontFamily: 'var(--font-space-grotesk), sans-serif' }}
      >
        {title}
      </h3>

      <span className="sr-only">{description}</span>
    </div>
  );
}
