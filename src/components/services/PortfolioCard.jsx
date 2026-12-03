'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function PortfolioCard({ service, innerRef }) {
  const IconComponent = service.icon;

  return (
    <article
      ref={innerRef}
      className="portfolio-card group relative bg-white rounded-[26px] sm:rounded-[30px] border border-slate-200/80 hover:border-[#0066FF]/50 transition-all duration-300 flex flex-col justify-between shadow-[0_8px_30px_rgba(6,24,47,0.06)] hover:shadow-[0_20px_50px_rgba(0,102,255,0.16)] hover:-translate-y-2 h-full w-full cursor-pointer"
    >
      {/* -------------------------------------------------------- */}
      {/* 1. TOP IMAGE BANNER WITH OVERLAPPING ROUND CIRCLE ICON   */}
      {/* Rounded top corners, exactly matching reference image    */}
      {/* -------------------------------------------------------- */}
      <div className="relative w-full h-48 sm:h-52 rounded-t-[26px] sm:rounded-t-[30px] overflow-visible bg-slate-900">
        <div className="w-full h-full rounded-t-[26px] sm:rounded-t-[30px] overflow-hidden relative">
          <img
            src={service.image}
            alt={service.title}
            loading="lazy"
            className="portfolio-image w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 ease-out"
          />
          {/* Soft gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/20" />

          {/* Category Pill on Image (Top-Left) */}
          <div className="absolute top-3 left-3 z-10 px-3 py-1 rounded-full bg-white/95 backdrop-blur-md text-[10.5px] font-bold uppercase tracking-wider text-[#06182F] shadow-sm">
            {service.category}
          </div>

          {/* Service Number on Image (Top-Right) */}
          <div className="absolute top-3 right-3 z-10 w-7 h-7 rounded-full bg-black/40 backdrop-blur-md text-white font-black text-xs flex items-center justify-center font-heading">
            {service.number}
          </div>
        </div>

        {/* Central Circular Icon Badge (Half in image, half in card body - Exact Reference) */}
        <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 z-30">
          <div className="w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-white border-4 border-white shadow-[0_8px_25px_rgba(6,24,47,0.18)] flex items-center justify-center group-hover:scale-110 group-hover:shadow-[0_8px_25px_rgba(0,102,255,0.4)] transition-all duration-300">
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-blue-50 group-hover:bg-[#0066FF] flex items-center justify-center text-[#0066FF] group-hover:text-white transition-colors duration-300">
              <IconComponent className="w-5 h-5 stroke-[2.2]" />
            </div>
          </div>
        </div>
      </div>

      {/* -------------------------------------------------------- */}
      {/* 2. CARD BODY CONTENT: Title, Description, Skills, Button */}
      {/* -------------------------------------------------------- */}
      <div className="pt-10 pb-6 px-6 sm:px-7 flex-1 flex flex-col justify-between items-center text-center">
        <div>
          {/* Service Title */}
          <h3 className="text-xl sm:text-[22px] font-heading font-black tracking-tight text-[#06182F] mb-2 group-hover:text-[#0066FF] transition-colors duration-300 leading-snug">
            {service.title}
          </h3>

          {/* Service Description */}
          <p className="text-xs sm:text-[13px] font-body text-[#64748B] leading-relaxed mb-4 line-clamp-3">
            {service.description}
          </p>

          {/* Technology Pills */}
          <div className="flex flex-wrap items-center justify-center gap-1.5 mb-5">
            {service.tags.map((tag) => (
              <span
                key={tag}
                className="text-[10.5px] font-semibold px-2.5 py-0.5 rounded-full bg-slate-50 border border-slate-200/80 text-[#06182F] group-hover:border-[#0066FF]/30 transition-colors"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* -------------------------------------------------------- */}
        {/* 3. CENTERED SOLID READ MORE PILL BUTTON (Exact Reference)*/}
        {/* Exactly matching reference: centered rounded pill button */}
        {/* -------------------------------------------------------- */}
        <div className="w-full flex justify-center pt-2">
          <Link
            href={service.link || '/services'}
            className="w-auto inline-flex items-center justify-center gap-2 py-2.5 px-8 rounded-full bg-[#0066FF] hover:bg-[#06182F] text-white text-xs sm:text-[13px] font-extrabold tracking-wider uppercase shadow-[0_6px_18px_rgba(0,102,255,0.3)] hover:shadow-[0_6px_20px_rgba(6,24,47,0.3)] transition-all duration-300 hover:scale-[1.03] active:scale-[0.98] cursor-pointer"
          >
            <span>Read More</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </article>
  );
}
