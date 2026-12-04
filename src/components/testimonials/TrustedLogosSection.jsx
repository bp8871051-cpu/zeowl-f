'use client';

import React from 'react';

// Line 1 Brand Vector Logos (Flows Left)
const rowOneLogos = [
  {
    name: 'TATA',
    svg: (
      <svg viewBox="0 0 140 40" className="h-11 sm:h-12 w-auto fill-current" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 12v3.5h5.5v15.5h4V15.5H27V12H12zm22 0l-6 19h4.2l1.3-4.5h6.6l1.3 4.5H46l-6-19zm-0.1 5l2.3 7h-4.7l2.4-7zm17.1-5v3.5h5.5v15.5h4V15.5H66V12H51zm22 0l-6 19h4.2l1.3-4.5h6.6l1.3 4.5H85l-6-19zm-0.1 5l2.3 7h-4.7l2.4-7z" fill="#1B365D"/>
        <circle cx="108" cy="21" r="11" stroke="#1B365D" strokeWidth="2.2" fill="none"/>
        <path d="M108 13c-2.5 3.5-4 7-4 8s1.5 4 4 4 4-3 4-4-1.5-4.5-4-8z" fill="#1B365D"/>
      </svg>
    ),
  },
  {
    name: 'adani',
    svg: (
      <svg viewBox="0 0 140 40" className="h-11 sm:h-12 w-auto fill-current" xmlns="http://www.w3.org/2000/svg">
        <text x="5" y="28" fontFamily="sans-serif" fontWeight="700" fontSize="26" fill="#222222" letterSpacing="-1">adani</text>
        <path d="M85 16c3-3 7-5 12-3 5 2 8 7 7 12s-5 10-10 10-9-3-9-9l1-10z" fill="#0077B6" opacity="0.85"/>
        <path d="M91 14c3 2 5 7 3 11s-5 7-10 6" stroke="#0066FF" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
      </svg>
    ),
  },
  {
    name: 'Infosys',
    svg: (
      <svg viewBox="0 0 140 40" className="h-11 sm:h-12 w-auto" xmlns="http://www.w3.org/2000/svg">
        <text x="10" y="28" fontFamily="serif" fontWeight="600" fontSize="27" fill="#007CC3" letterSpacing="0.5">Infosys</text>
        <circle cx="108" cy="21" r="3" fill="#007CC3"/>
      </svg>
    ),
  },
  {
    name: 'LARSEN & TOUBRO',
    svg: (
      <svg viewBox="0 0 170 40" className="h-11 sm:h-12 w-auto" xmlns="http://www.w3.org/2000/svg">
        <circle cx="20" cy="20" r="13" fill="#0B2545"/>
        <text x="13" y="24.5" fontFamily="sans-serif" fontWeight="900" fontSize="12" fill="#FFFFFF">L&amp;T</text>
        <text x="40" y="19" fontFamily="sans-serif" fontWeight="800" fontSize="11" fill="#0B2545" letterSpacing="1.2">LARSEN &amp; TOUBRO</text>
        <text x="40" y="28" fontFamily="sans-serif" fontWeight="600" fontSize="8" fill="#64748B" letterSpacing="1">ENGINEERING</text>
      </svg>
    ),
  },
  {
    name: 'Reliance Industries',
    svg: (
      <svg viewBox="0 0 170 40" className="h-11 sm:h-12 w-auto" xmlns="http://www.w3.org/2000/svg">
        <path d="M16 12h12c5 0 8 2.5 8 6 0 2.5-1.5 4-4 5l5 7h-5l-4-6.5h-3v6.5h-4V12zm4 3.5v5h7c2.5 0 3.5-1 3.5-2.5s-1-2.5-3.5-2.5h-7z" fill="#D9232D"/>
        <text x="44" y="19" fontFamily="sans-serif" fontWeight="800" fontSize="13" fill="#0A2540" letterSpacing="0.5">Reliance</text>
        <text x="44" y="28" fontFamily="sans-serif" fontWeight="600" fontSize="8" fill="#64748B" letterSpacing="1.2">INDUSTRIES LIMITED</text>
      </svg>
    ),
  },
  {
    name: 'wipro',
    svg: (
      <svg viewBox="0 0 140 40" className="h-11 sm:h-12 w-auto" xmlns="http://www.w3.org/2000/svg">
        <circle cx="18" cy="20" r="10" fill="#E82C2A" opacity="0.25"/>
        <circle cx="21" cy="17" r="7" fill="#1B365D" opacity="0.8"/>
        <circle cx="26" cy="22" r="5" fill="#70C041"/>
        <circle cx="23" cy="25" r="3.5" fill="#0066FF"/>
        <text x="38" y="26" fontFamily="sans-serif" fontWeight="700" fontSize="21" fill="#1B365D" letterSpacing="0.5">wipro</text>
      </svg>
    ),
  },
  {
    name: 'Mahindra',
    svg: (
      <svg viewBox="0 0 150 40" className="h-11 sm:h-12 w-auto" xmlns="http://www.w3.org/2000/svg">
        <path d="M10 23l6-9 6 9h-3.5l-2.5-4.5-2.5 4.5H10zm13 0l6-9 6 9h-3.5l-2.5-4.5-2.5 4.5H23z" fill="#E31837"/>
        <text x="40" y="27" fontFamily="sans-serif" fontWeight="900" fontSize="19" fill="#E31837" letterSpacing="0.5">Mahindra</text>
      </svg>
    ),
  },
  {
    name: 'Jio',
    svg: (
      <svg viewBox="0 0 135 40" className="h-11 sm:h-12 w-auto" xmlns="http://www.w3.org/2000/svg">
        <circle cx="26" cy="20" r="14" fill="#0A3A82"/>
        <text x="17.5" y="26" fontFamily="sans-serif" fontWeight="900" fontSize="17" fill="#FFFFFF" fontStyle="italic">Jio</text>
        <text x="50" y="26" fontFamily="sans-serif" fontWeight="800" fontSize="18" fill="#0A3A82" letterSpacing="0.5">True 5G</text>
      </svg>
    ),
  },
];

// Line 2 Brand Vector Logos (Flows Right)
const rowTwoLogos = [
  {
    name: 'DHL',
    svg: (
      <svg viewBox="0 0 140 40" className="h-11 sm:h-12 w-auto" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="8" width="128" height="24" rx="3.5" fill="#FFCC00"/>
        <path d="M18 13h11c5 0 7.5 2.5 7.5 6s-2.5 6-7.5 6H18V13zm4 2.5v7h7c2.5 0 4-1 4-3.5s-1.5-3.5-4-3.5h-7zm20-2.5h4v4h7v-4h4v12h-4v-4.5h-7v4.5h-4V13zm20 0h4v9.5h8.5v2.5H62V13z" fill="#D40511" fontStyle="italic"/>
        <line x1="86" y1="16" x2="116" y2="16" stroke="#D40511" strokeWidth="2" strokeLinecap="round"/>
        <line x1="86" y1="20" x2="110" y2="20" stroke="#D40511" strokeWidth="2" strokeLinecap="round"/>
        <line x1="86" y1="24" x2="118" y2="24" stroke="#D40511" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    name: 'SIEMENS',
    svg: (
      <svg viewBox="0 0 140 40" className="h-11 sm:h-12 w-auto" xmlns="http://www.w3.org/2000/svg">
        <text x="10" y="26" fontFamily="sans-serif" fontWeight="900" fontSize="19" fill="#00646E" letterSpacing="3">SIEMENS</text>
      </svg>
    ),
  },
  {
    name: 'HCL Tech',
    svg: (
      <svg viewBox="0 0 140 40" className="h-11 sm:h-12 w-auto" xmlns="http://www.w3.org/2000/svg">
        <text x="12" y="27" fontFamily="sans-serif" fontWeight="900" fontSize="22" fill="#005691" letterSpacing="1.2">HCL</text>
        <text x="66" y="27" fontFamily="sans-serif" fontWeight="700" fontSize="18" fill="#555555">Tech</text>
        <circle cx="118" cy="20" r="3.5" fill="#005691"/>
      </svg>
    ),
  },
  {
    name: 'TCS',
    svg: (
      <svg viewBox="0 0 150 40" className="h-11 sm:h-12 w-auto" xmlns="http://www.w3.org/2000/svg">
        <text x="10" y="24" fontFamily="sans-serif" fontWeight="900" fontSize="18" fill="#1B365D" letterSpacing="1.8">TCS</text>
        <text x="10" y="32" fontFamily="sans-serif" fontWeight="600" fontSize="6.5" fill="#64748B" letterSpacing="0.6">TATA CONSULTANCY SERVICES</text>
      </svg>
    ),
  },
  {
    name: 'Aditya Birla',
    svg: (
      <svg viewBox="0 0 160 40" className="h-11 sm:h-12 w-auto" xmlns="http://www.w3.org/2000/svg">
        <path d="M18 11l9 16H9l9-16z" fill="#BA141A"/>
        <circle cx="18" cy="18" r="3.5" fill="#FDB813"/>
        <text x="34" y="20" fontFamily="sans-serif" fontWeight="800" fontSize="11" fill="#BA141A" letterSpacing="0.8">ADITYA BIRLA</text>
        <text x="34" y="28" fontFamily="sans-serif" fontWeight="600" fontSize="8" fill="#64748B" letterSpacing="1.2">GROUP</text>
      </svg>
    ),
  },
  {
    name: 'Bajaj Finserv',
    svg: (
      <svg viewBox="0 0 150 40" className="h-11 sm:h-12 w-auto" xmlns="http://www.w3.org/2000/svg">
        <path d="M14 13c3.5 0 6 2 6 5s-2.5 5-6 5h-2.5v-10H14zm-7-2.5v15h9.5c5 0 8.5-3.5 8.5-7.5s-3.5-7.5-8.5-7.5H7z" fill="#004C97"/>
        <text x="30" y="21" fontFamily="sans-serif" fontWeight="900" fontSize="13" fill="#004C97" letterSpacing="0.8">BAJAJ</text>
        <text x="30" y="29" fontFamily="sans-serif" fontWeight="700" fontSize="8" fill="#00A3E0" letterSpacing="0.8">FINSERV</text>
      </svg>
    ),
  },
  {
    name: 'Cognizant',
    svg: (
      <svg viewBox="0 0 140 40" className="h-11 sm:h-12 w-auto" xmlns="http://www.w3.org/2000/svg">
        <circle cx="18" cy="20" r="9" stroke="#0033A0" strokeWidth="2.5" fill="none"/>
        <path d="M18 13l3.5 7-3.5 7" stroke="#0033A0" strokeWidth="2" strokeLinecap="round" fill="none"/>
        <text x="34" y="25" fontFamily="sans-serif" fontWeight="700" fontSize="16" fill="#0033A0" letterSpacing="0.5">cognizant</text>
      </svg>
    ),
  },
  {
    name: 'Tech Mahindra',
    svg: (
      <svg viewBox="0 0 160 40" className="h-11 sm:h-12 w-auto" xmlns="http://www.w3.org/2000/svg">
        <circle cx="18" cy="20" r="8" fill="#E31837"/>
        <text x="34" y="20" fontFamily="sans-serif" fontWeight="800" fontSize="12" fill="#222222">Tech</text>
        <text x="34" y="29" fontFamily="sans-serif" fontWeight="900" fontSize="13" fill="#E31837">Mahindra</text>
      </svg>
    ),
  },
];

export default function TrustedLogosSection() {
  return (
    <section className="relative w-full py-12 sm:py-16 bg-white border-y border-slate-100 overflow-hidden font-sans select-none">
      

      {/* Eyebrow Header */}
      <div className="max-w-[1360px] mx-auto px-6 mb-8 sm:mb-10 text-center">
        <div className="inline-flex items-center justify-center gap-3">
          <span className="w-8 sm:w-12 h-[2px] bg-[#0066FF]" />
          <span className="text-[#0066FF] font-bold text-xs sm:text-[13px] uppercase tracking-[0.25em]">
            TRUSTED BY BUSINESSES WORLDWIDE
          </span>
          <span className="w-8 sm:w-12 h-[2px] bg-[#0066FF]" />
        </div>
      </div>

      {/* Dual Direction Ticker Container with edge gradient masks */}
      <div className="relative w-full overflow-hidden brand-marquee-wrapper flex flex-col gap-5 sm:gap-6">
        {/* Soft Left & Right fade masks for seamless entry/exit */}
        <div className="absolute left-0 inset-y-0 w-16 sm:w-28 bg-gradient-to-r from-white via-white/95 to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 inset-y-0 w-16 sm:w-28 bg-gradient-to-l from-white via-white/95 to-transparent z-10 pointer-events-none" />

        {/* ======================================================== */}
        {/* LINE 1: Vector Logos Scroll to LEFT automatically        */}
        {/* ======================================================== */}
        <div className="w-full overflow-hidden flex items-center">
          <div className="brand-marquee-left flex w-max items-center gap-12 sm:gap-16 pr-12 sm:pr-16">
            {/* Set 1 */}
            {rowOneLogos.map((item, i) => (
              <div
                key={`logo-r1-a-${i}`}
                className="shrink-0 min-w-[130px] sm:min-w-[150px] flex items-center justify-center px-4 sm:px-6 py-3 opacity-95 hover:opacity-100 hover:scale-105 transition-all duration-300 cursor-pointer"
                title={item.name}
              >
                {item.svg}
              </div>
            ))}
            {/* Duplicated for seamless infinite loop */}
            {rowOneLogos.map((item, i) => (
              <div
                key={`logo-r1-b-${i}`}
                className="shrink-0 min-w-[130px] sm:min-w-[150px] flex items-center justify-center px-4 sm:px-6 py-3 opacity-95 hover:opacity-100 hover:scale-105 transition-all duration-300 cursor-pointer"
                title={item.name}
              >
                {item.svg}
              </div>
            ))}
          </div>
        </div>

        {/* ======================================================== */}
        {/* LINE 2: Vector Logos Scroll to RIGHT automatically       */}
        {/* ======================================================== */}
        <div className="w-full overflow-hidden flex items-center">
          <div className="brand-marquee-right flex w-max items-center gap-12 sm:gap-16 pr-12 sm:pr-16">
            {/* Set 1 */}
            {rowTwoLogos.map((item, i) => (
              <div
                key={`logo-r2-a-${i}`}
                className="shrink-0 min-w-[130px] sm:min-w-[150px] flex items-center justify-center px-4 sm:px-6 py-3 opacity-95 hover:opacity-100 hover:scale-105 transition-all duration-300 cursor-pointer"
                title={item.name}
              >
                {item.svg}
              </div>
            ))}
            {/* Duplicated for seamless infinite loop */}
            {rowTwoLogos.map((item, i) => (
              <div
                key={`logo-r2-b-${i}`}
                className="shrink-0 min-w-[130px] sm:min-w-[150px] flex items-center justify-center px-4 sm:px-6 py-3 opacity-95 hover:opacity-100 hover:scale-105 transition-all duration-300 cursor-pointer"
                title={item.name}
              >
                {item.svg}
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx global>{`
        @keyframes marqueeLeft {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        @keyframes marqueeRight {
          0% {
            transform: translateX(-50%);
          }
          100% {
            transform: translateX(0%);
          }
        }
        .brand-marquee-left {
          animation: marqueeLeft 55s linear infinite;
          will-change: transform;
        }
        .brand-marquee-right {
          animation: marqueeRight 55s linear infinite;
          will-change: transform;
        }
        .brand-marquee-wrapper:hover .brand-marquee-left,
        .brand-marquee-wrapper:hover .brand-marquee-right {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
}
