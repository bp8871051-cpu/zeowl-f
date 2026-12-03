'use client';
import React, { useRef, useEffect, useState } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Star,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { fetchTestimonials } from '@/lib/api';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const defaultTestimonialsCards = [
  {
    id: 1,
    name: 'Alexander Hayes',
    designation: 'CTO, FinVibe Technologies',
    company: 'FinVibe Technologies',
    project_name: 'FinVibe SaaS Platform',
    review:
      'Ryviom engineered our core transaction processing engine from scratch. Their mastery of high-throughput architecture, sub-second query tuning, and flawless UI delivery helped us onboard 150k active users without a glitch.',
    rating: 5,
    initials: 'AH',
    avatarBg: 'bg-gradient-to-tr from-[#071A36] to-[#1E293B]',
    pdf: '/testimonials/ryviom-testimonials.pdf',
  },
  {
    id: 2,
    name: 'Dr. Elena Rostova',
    designation: 'Founder & Chief Medical Officer, Nova Health',
    company: 'Nova Health Corp',
    project_name: 'Nova Health Telemedicine App',
    review:
      'The mobile telehealth application built by Ryviom has transformed our patient care delivery. Fluid 60fps video, rock-solid HIPAA encryption, and intuitive design that our elderly patients find effortless to navigate.',
    rating: 5,
    initials: 'ER',
    avatarBg: 'bg-gradient-to-tr from-[#0066FF] to-[#00D2FF]',
    pdf: '/testimonials/ryviom-testimonials.pdf',
  },
  {
    id: 3,
    name: 'Marcus Vance',
    designation: 'VP of Engineering, AutomateIQ Solutions',
    company: 'AutomateIQ Solutions',
    project_name: 'AutomateIQ Multi-Agent Engine',
    review:
      'Ryviom’s AI team delivered an autonomous document extraction pipeline that reduced our weekly processing overhead by over 1,200 hours. Their deterministic guardrails eliminated hallucinations completely.',
    rating: 5,
    initials: 'MV',
    avatarBg: 'bg-gradient-to-tr from-[#0F2D59] to-[#0066FF]',
    pdf: '/testimonials/ryviom-testimonials.pdf',
  },
  {
    id: 4,
    name: 'Jay Patel',
    designation: 'Founder, Patel Construction Group',
    company: 'Patel Construction Group',
    project_name: 'Enterprise Construction Portal',
    review:
      'Ryviom IT Solutions delivered our enterprise web platform with exceptional quality and strictly on time. Their engineering team is proactive, highly responsive, and brought immediate value to our business operations.',
    rating: 5,
    initials: 'JP',
    avatarBg: 'bg-gradient-to-tr from-[#071A36] to-[#2563EB]',
    pdf: '/testimonials/ryviom-testimonials.pdf',
  },
  {
    id: 5,
    name: 'Priya Shah',
    designation: 'Managing Director, Meridian Estates',
    company: 'Meridian Estates',
    project_name: 'Meridian Real Estate CRM',
    review:
      'Working with Ryviom was an outstanding experience. They engineered an intuitive, ultra-fast client portal that streamlined our property transactions and elevated our digital brand prestige.',
    rating: 5,
    initials: 'PS',
    avatarBg: 'bg-gradient-to-tr from-[#0066FF] to-[#E11D48]',
    pdf: '/testimonials/ryviom-testimonials.pdf',
  },
  {
    id: 6,
    name: 'Karan Desai',
    designation: 'CEO, Digital Creators Hub',
    company: 'Digital Creators Hub',
    project_name: 'Creator SaaS Platform',
    review:
      'Exceptional communication, creative architectural direction, and immaculate attention to detail. Ryviom IT Solutions is an indispensable technology partner for any high-growth scale-up.',
    rating: 5,
    initials: 'KD',
    avatarBg: 'bg-gradient-to-tr from-[#0F2D59] to-[#0D9488]',
    pdf: '/testimonials/ryviom-testimonials.pdf',
  },
];

export default function TestimonialsSection() {
  const sectionRef = useRef(null);
  const imageRef = useRef(null);
  const [testimonials, setTestimonials] = useState(defaultTestimonialsCards);
  const [activeCardIndex, setActiveCardIndex] = useState(0);
  const [animKey, setAnimKey] = useState(0);
  const [animType, setAnimType] = useState('next');
  const cardDeckRef = useRef(null);

  const handlePrevCard = () => {
    setAnimType('prev');
    setAnimKey((k) => k + 1);
    setActiveCardIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNextCard = () => {
    setAnimType('next');
    setAnimKey((k) => k + 1);
    setActiveCardIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  // Fetch dynamic testimonials from Laravel API with fallback to static cards
  useEffect(() => {
    let isMounted = true;
    async function loadTestimonials() {
      try {
        const apiData = await fetchTestimonials();
        if (isMounted && apiData && Array.isArray(apiData) && apiData.length > 0) {
          const bgs = [
            'bg-gradient-to-tr from-[#071A36] to-[#1E293B]',
            'bg-gradient-to-tr from-[#0066FF] to-[#00D2FF]',
            'bg-gradient-to-tr from-[#0F2D59] to-[#0066FF]',
            'bg-gradient-to-tr from-[#071A36] to-[#2563EB]',
            'bg-gradient-to-tr from-[#0066FF] to-[#E11D48]',
            'bg-gradient-to-tr from-[#0F2D59] to-[#0D9488]',
          ];
          const mapped = apiData.map((item, index) => {
            const clientName = item.name || item.client_name || 'Client';
            const initials = clientName
              ? clientName
                .split(' ')
                .map((n) => n[0])
                .join('')
                .toUpperCase()
                .slice(0, 2)
              : 'CL';
            const desigParts = [item.role || item.client_role, item.company, item.designation]
              .filter(Boolean);
            const designation = desigParts.length > 0 ? desigParts.join(', ') : 'Verified Client';
            return {
              id: item.id || index + 1,
              name: clientName,
              designation,
              company: item.company || '',
              project_name: item.project_name || '',
              review: item.content || item.review || item.quote || '',
              rating: item.rating || 5,
              initials,
              avatarBg: bgs[index % bgs.length],
              pdf: item.pdf_url || item.pdf || null,
            };
          });
          setTestimonials(mapped);
        }
      } catch (err) {
        // Fallback remains in place
      }
    }
    loadTestimonials();
    return () => {
      isMounted = false;
    };
  }, []);

  // Ensure ScrollTrigger and Lenis positions stay accurate after hydration
  useEffect(() => {
    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
      if (typeof window !== 'undefined' && window.lenis) {
        window.lenis.resize();
      }
    }, 600);
    return () => clearTimeout(timer);
  }, [testimonials]);

  useGSAP(
    () => {
      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;
      if (prefersReducedMotion) return;

      const isMobile = window.innerWidth < 768;

      // ----------------------------------------------------
      // 1. CLIENT TESTIMONIAL CARDS SCROLL ENTRANCE
      // ----------------------------------------------------
      gsap.from('[data-testi-card-header]', {
        opacity: 0,
        y: 25,
        duration: 0.5,
        ease: 'power3.out',
        immediateRender: false,
        scrollTrigger: {
          trigger: '[data-testi-card-header]',
          start: 'top 92%',
          once: true,
        },
      });

      gsap.from('[data-testi-marquee-container]', {
        opacity: 0,
        y: 30,
        duration: 0.6,
        ease: 'power3.out',
        immediateRender: false,
        scrollTrigger: {
          trigger: '[data-testi-marquee-container]',
          start: 'top 92%',
          once: true,
        },
      });
    },
    { scope: sectionRef }
  );

  // Desktop subtle mouse parallax on the background collage image (max 8-12px)
  useEffect(() => {
    // Parallax logic cleaned up with hero removal
  }, []);

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      className="testimonials-section relative w-full bg-[#FFFFFF] overflow-hidden font-sans text-[#071A36]"
    >
      {/* ======================================================== */}
      {/* CLIENT TESTIMONIALS & PDF SHOWCASE                       */}
      {/* ======================================================== */}
      <div className="testimonials-container max-w-[1450px] w-[92%] mx-auto relative z-10 pt-16 sm:pt-20 lg:pt-24 pb-16 sm:pb-20 lg:pb-24">
        {/* PART 2: CLIENT TESTIMONIALS (What Our Clients Say) */}
        <div id="testimonials-cards">
          {/* Section Header */}
          <div
            data-testi-card-header
            className="text-center max-w-2xl mx-auto mb-12 sm:mb-16"
          >
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2.5 mb-3.5">
              <div className="w-6 h-[2px] bg-[#0066FF] rounded-full" />
              <span className="text-[#0066FF] uppercase text-[13px] font-bold tracking-[0.12em] font-mono">
                CLIENT TESTIMONIALS
              </span>
              <div className="w-6 h-[2px] bg-[#0066FF] rounded-full" />
            </div>

            {/* Heading: "What Our" (Dark Navy) + "Clients Say" (Orange) */}
            <h3 className="text-[#071A36] text-[30px] sm:text-[38px] lg:text-[44px] font-extrabold tracking-tight leading-[1.1] mb-4">
              What Our <span className="text-[#0066FF]">Clients Say</span>
            </h3>

            {/* Description */}
            <p className="text-[#64748B] text-[15.5px] sm:text-[17px] leading-[1.6] font-normal">
              Read genuine feedback and experiences from the businesses and clients
              we&apos;ve worked with.
            </p>
          </div>

          {/* Stacked Cards Review Section */}
          <div
            data-testi-marquee-container
            className="relative w-full max-w-4xl mx-auto py-4 px-4"
          >
            {/* Top Bar: "Review" heading & sleek Navigation arrows */}
            <div className="flex items-center justify-between mb-8 max-w-[620px] mx-auto px-2">
              <span className="text-xl sm:text-2xl font-medium text-[#1E293B] tracking-tight">
                Review
              </span>
              <div className="flex items-center gap-3 sm:gap-4">
                <button
                  type="button"
                  onClick={handlePrevCard}
                  aria-label="Previous review"
                  className="p-1.5 rounded-full hover:bg-slate-100 text-slate-600 hover:text-[#071A36] transition-all cursor-pointer active:scale-90"
                >
                  <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" strokeWidth={1.75} />
                </button>
                <button
                  type="button"
                  onClick={handleNextCard}
                  aria-label="Next review"
                  className="p-1.5 rounded-full hover:bg-slate-100 text-slate-600 hover:text-[#071A36] transition-all cursor-pointer active:scale-90"
                >
                  <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" strokeWidth={1.75} />
                </button>
              </div>
            </div>

            {/* Stacked Cards Deck Area with 3D Depth & Backside-to-Upside Animation */}
            <div className="relative w-full max-w-[640px] min-h-[350px] sm:min-h-[330px] mx-auto flex items-center justify-center [perspective:1400px]">
              {/* Back card - Left tilted stack (Distinctly visible background card) */}
              {(() => {
                const prevIdx = (activeCardIndex - 1 + testimonials.length) % testimonials.length;
                const prevCard = testimonials[prevIdx];
                return (
                  <div
                    onClick={handlePrevCard}
                    className="absolute inset-0 w-full h-full bg-[#F1F5F9] rounded-[28px] sm:rounded-[32px] p-6 sm:p-8 transform -rotate-[6deg] -translate-x-8 sm:-translate-x-10 translate-y-3 opacity-80 border border-slate-200/90 shadow-[0_12px_30px_rgba(15,23,42,0.06)] pointer-events-auto cursor-pointer transition-all duration-300 ease-out select-none overflow-hidden hidden sm:block hover:opacity-100 hover:-translate-x-12"
                  >
                    <div className="flex items-center gap-1 mb-3 text-slate-300">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-slate-300" />
                      ))}
                    </div>
                    <p className="text-slate-400 text-sm line-clamp-3 select-none leading-relaxed">
                      &ldquo;{prevCard?.review}&rdquo;
                    </p>
                  </div>
                );
              })()}

              {/* Back card - Right tilted stack (Distinctly visible background card) */}
              {(() => {
                const nextIdx = (activeCardIndex + 1) % testimonials.length;
                const nextCard = testimonials[nextIdx];
                return (
                  <div
                    onClick={handleNextCard}
                    className="absolute inset-0 w-full h-full bg-[#E2E8F0] rounded-[28px] sm:rounded-[32px] p-6 sm:p-8 transform rotate-[5deg] translate-x-7 sm:translate-x-9 translate-y-2.5 opacity-90 border border-slate-200/90 shadow-[0_12px_30px_rgba(15,23,42,0.07)] pointer-events-auto cursor-pointer transition-all duration-300 ease-out select-none overflow-hidden hidden sm:block hover:opacity-100 hover:translate-x-11"
                  >
                    <div className="flex items-center gap-1 mb-3 text-slate-300">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-slate-300" />
                      ))}
                    </div>
                    <p className="text-slate-500 text-sm line-clamp-3 select-none leading-relaxed">
                      &ldquo;{nextCard?.review}&rdquo;
                    </p>
                  </div>
                );
              })()}

              {/* Active Foreground Card (Animated: enters from backside/upside on next) */}
              {(() => {
                const card = testimonials[activeCardIndex] || testimonials[0];
                return (
                  <div
                    key={`card-${animKey}-${activeCardIndex}`}
                    className={`relative z-10 w-full bg-white rounded-[26px] sm:rounded-[30px] p-6 sm:p-9 shadow-[0_25px_60px_rgba(15,23,42,0.12)] border border-slate-100 flex flex-col justify-between min-h-[300px] sm:min-h-[310px] transform-gpu ${animType === 'next'
                      ? 'animate-card-from-back'
                      : 'animate-card-from-front'
                      }`}
                  >
                    {/* Review text */}
                    <div>
                      <div className="flex items-center gap-1 mb-4 text-[#0066FF]">
                        {[...Array(card.rating || 5)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-[#0066FF]" />
                        ))}
                      </div>
                      <p className="text-[#334155] text-[15px] sm:text-[17px] leading-[1.65] font-normal tracking-normal mb-6">
                        {card.review}
                      </p>
                    </div>

                    {/* Reviewer info + Pill badge */}
                    <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-100/90">
                      <div className="flex items-center gap-3.5">
                        <div
                          className={`w-12 h-12 rounded-full ${card.avatarBg} text-white font-bold text-sm flex items-center justify-center shrink-0 shadow-sm ring-2 ring-white`}
                        >
                          {card.initials}
                        </div>
                        <div>
                          <h4 className="font-bold text-[#0F172A] text-base leading-snug">
                            {card.name}
                          </h4>
                          <span className="text-xs sm:text-[13px] text-slate-500 font-medium leading-none block mt-0.5">
                            {card.designation}
                          </span>
                        </div>
                      </div>

                      {/* Pill Badge matching sample image */}
                      <div className="inline-flex items-center px-4 py-1.5 rounded-full border border-slate-300 text-slate-600 text-xs sm:text-[13px] font-medium bg-slate-50/60">
                        {card.project_name || card.company || 'Verified Client'}
                      </div>
                    </div>
                  </div>
                );
              })()}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
