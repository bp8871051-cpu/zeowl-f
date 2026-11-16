'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

export default function PortfolioCard({ service, innerRef }) {
  const IconComponent = service.icon;
  const isCover = service.imageType === 'cover';

  return (
    <article
      ref={innerRef}
      className="portfolio-card group relative bg-white rounded-2xl sm:rounded-[22px] border border-[#06182f]/10 hover:border-[#f57e20]/60 transition-all duration-400 overflow-hidden flex flex-col justify-between shadow-[0_4px_20px_rgba(22,43,83,0.03)] hover:shadow-[0_16px_40px_rgba(22,43,83,0.09)] hover:-translate-y-1.5 h-full w-full max-w-xl mx-auto cursor-pointer"
    >
      {/* Full Card Clickable Overlay: Clicking anywhere on the card navigates directly to the service page */}
      <Link
        href={service.link || '/services'}
        className="absolute inset-0 z-30 focus:outline-none"
        aria-label={`Open ${service.title} details`}
      />

      {/* Accent Orange Line Expands on Hover */}
      <div className="absolute top-0 left-0 w-0 h-[3px] bg-gradient-to-r from-[#f57e20] via-[#ff9b4e] to-[#f57e20] group-hover:w-full transition-all duration-400 ease-out z-20 pointer-events-none" />

      {/* Subtle top-right ambient gold sheen */}
      <div
        className="absolute top-0 right-0 w-56 h-56 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-0"
        style={{
          background: 'radial-gradient(circle at top right, rgba(245, 126, 32, 0.12) 0%, transparent 70%)',
        }}
      />

      {/* Internal Content Container: Compact and Proportional Spacing */}
      <div className="relative p-5 sm:p-6 lg:p-6.5 flex-1 flex flex-col justify-between z-10 pointer-events-none">
        <div>
          {/* Top Row: Category Indicator + Faded Number + Service Icon */}
          <div className="flex items-start justify-between gap-3 mb-4">
            <div className="flex items-center">
              <span className="text-[10px] font-mono-tech uppercase tracking-widest text-[#06182f]/70 font-bold px-2.5 py-1 rounded-md bg-[#06182f]/[0.04] border border-[#06182f]/8">
                {service.category}
              </span>
            </div>

            <div className="flex items-center gap-2.5">
              {/* Service Number */}
              <span className="portfolio-number text-3xl sm:text-4xl font-mono-tech font-black text-[#06182f]/[0.08] group-hover:text-[#f57e20]/35 transition-colors duration-400 select-none tracking-tighter leading-none">
                {service.number}
              </span>

              {/* Service Icon */}
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center bg-[#06182f]/[0.04] border border-[#06182f]/10 text-[#06182f] group-hover:bg-[#06182f] group-hover:text-[#f57e20] group-hover:border-[#06182f] transition-all duration-300 shadow-xs group-hover:scale-105 flex-shrink-0">
                <IconComponent className="w-4 h-4 transition-transform duration-300 group-hover:scale-110" />
              </div>
            </div>
          </div>

          {/* Service Title */}
          <h3 className="text-xl sm:text-2xl font-heading font-extrabold tracking-tight text-[#06182f] mb-2 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-[#f57e20]">
            {service.title}
          </h3>

          {/* Short Description */}
          <p className="text-xs sm:text-[13.5px] font-body text-[#64748B] leading-relaxed mb-4">
            {service.description}
          </p>

          {/* Technology Pills / Tags */}
          <div className="flex flex-wrap gap-1.5 mb-4">
            {service.tags.map((tag) => (
              <span
                key={tag}
                className="text-[11px] font-mono-tech font-medium px-2.5 py-0.5 rounded-full bg-[#06182f]/[0.03] text-[#06182f]/80 border border-[#06182f]/8 group-hover:border-[#f57e20]/30 group-hover:bg-[#f57e20]/[0.04] transition-colors"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Middle CTA Row: "View Case Study →" and ↗ button */}
        <div className="flex items-center justify-between pt-3 pb-4 border-t border-[#06182f]/8">
          <div className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-button font-bold text-[#06182f] group-hover:text-[#f57e20] transition-colors duration-300">
            <span>View Case Study</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1.5 text-[#f57e20]" />
          </div>

          <div
            className="w-8 h-8 rounded-full bg-[#06182f]/[0.04] border border-[#06182f]/10 flex items-center justify-center text-[#06182f] group-hover:bg-[#f57e20] group-hover:text-white group-hover:border-[#f57e20] transition-all duration-300 shadow-xs"
          >
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:rotate-45" />
          </div>
        </div>

        {/* Portfolio Visual Preview: Compact Height */}
        <div className="portfolio-preview relative w-full h-44 sm:h-52 lg:h-56 rounded-xl overflow-hidden bg-gradient-to-br from-[#06182f]/[0.02] via-[#F7F8FA] to-[#06182f]/[0.05] border border-[#06182f]/8 p-3 flex items-center justify-center group-hover:border-[#f57e20]/30 transition-all duration-400">
          {/* Subtle architectural dot grid pattern */}
          <div className="absolute inset-0 bg-[radial-gradient(#06182f_1px,transparent_1px)] [background-size:14px_14px] opacity-10 pointer-events-none" />

          {/* Radial gold spotlight on hover */}
          <div
            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
            style={{
              background: 'radial-gradient(circle at center, rgba(245, 126, 32, 0.14) 0%, transparent 70%)',
            }}
          />

          {/* Floating Category/Telemetry Pill */}
          <div className="absolute top-2.5 left-2.5 z-10 flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/95 backdrop-blur-md border border-[#06182f]/10 shadow-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-[#f57e20] animate-pulse" />
            <span className="text-[10px] font-mono-tech font-bold text-[#06182f]/85 tracking-wide">
              {service.badge}
            </span>
          </div>

          {/* Visual Project Preview Image */}
          <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
            {isCover ? (
              <img
                src={service.image}
                alt={`${service.title} portfolio preview`}
                loading="lazy"
                className="portfolio-image w-full h-full object-cover rounded-lg transition-transform duration-500 ease-out group-hover:scale-104"
              />
            ) : (
              <img
                src={service.image}
                alt={`${service.title} portfolio preview`}
                loading="lazy"
                className="portfolio-image max-h-[85%] max-w-[85%] object-contain filter drop-shadow-[0_12px_24px_rgba(22,43,83,0.1)] transition-transform duration-500 ease-out group-hover:scale-106 group-hover:-translate-y-1"
              />
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
