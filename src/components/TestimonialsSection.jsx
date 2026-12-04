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

          {/* 3-Card Carousel Section */}
          <div
            data-testi-marquee-container
            className="relative w-full max-w-[1220px] mx-auto px-8 sm:px-14"
          >
            {/* Left Arrow */}
            <button
              type="button"
              onClick={handlePrevCard}
              aria-label="Previous review"
              className="absolute left-0 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white border border-slate-200 shadow-md flex items-center justify-center text-[#071A36] hover:bg-[#0052ff] hover:text-white hover:border-[#0052ff] transition-all duration-300 cursor-pointer active:scale-90"
            >
              <ChevronLeft className="w-5 h-5" strokeWidth={2} />
            </button>

            {/* Right Arrow */}
            <button
              type="button"
              onClick={handleNextCard}
              aria-label="Next review"
              className="absolute right-0 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white border border-slate-200 shadow-md flex items-center justify-center text-[#071A36] hover:bg-[#0052ff] hover:text-white hover:border-[#0052ff] transition-all duration-300 cursor-pointer active:scale-90"
            >
              <ChevronRight className="w-5 h-5" strokeWidth={2} />
            </button>

            {/* 3-Card Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7 items-stretch">
              {[0, 1, 2].map((offset) => {
                const idx = (activeCardIndex + offset) % testimonials.length;
                const card = testimonials[idx] || testimonials[0];
                const isCenter = offset === 1;

                return (
                  <div
                    key={`${card.id}-${offset}`}
                    onClick={() => {
                      if (offset === 0) handlePrevCard();
                      if (offset === 2) handleNextCard();
                    }}
                    className={`relative rounded-2xl p-7 sm:p-8 flex flex-col justify-between text-center overflow-hidden transition-all duration-500 ${
                      offset === 0 ? 'hidden md:flex' : ''
                    } ${offset === 2 ? 'hidden lg:flex' : ''} ${
                      isCenter
                        ? 'bg-[#0052ff] text-white shadow-[0_20px_50px_rgba(0,82,255,0.28)] lg:-translate-y-2'
                        : 'bg-white text-[#071A36] border border-slate-100 shadow-[0_12px_35px_rgba(15,23,42,0.07)] hover:shadow-[0_18px_40px_rgba(15,23,42,0.1)] cursor-pointer'
                    }`}
                  >
                    {/* Top-Right Quarter-Circle Quote Badge */}
                    <div
                      className={`absolute top-0 right-0 w-20 h-20 rounded-bl-full flex items-start justify-end p-4 ${
                        isCenter ? 'bg-white/15 text-white' : 'bg-[#0052ff] text-white'
                      }`}
                    >
                      <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <path d="M11 7H7a4 4 0 0 0-4 4v5h6v-5H6a1 1 0 0 1 1-1h4V7zm10 0h-4a4 4 0 0 0-4 4v5h6v-5h-3a1 1 0 0 1 1-1h4V7z" />
                      </svg>
                    </div>

                    {/* Card Content */}
                    <div className="pt-8 pb-6 flex-1 flex flex-col items-center">
                      <h4
                        className={`text-lg sm:text-xl font-extrabold mb-3 leading-snug ${
                          isCenter ? 'text-white' : 'text-[#0052ff]'
                        }`}
                      >
                        {card.project_name || card.company || 'Verified Client'}
                      </h4>

                      <p
                        className={`text-sm sm:text-[15px] leading-relaxed line-clamp-5 ${
                          isCenter ? 'text-white/90' : 'text-[#64748B]'
                        }`}
                      >
                        {card.review}
                      </p>
                    </div>

                    {/* Avatar & Author */}
                    <div className="flex flex-col items-center pt-2">
                      <div
                        className={`w-16 h-16 rounded-full ${
                          isCenter ? 'bg-white text-[#0052ff]' : `${card.avatarBg} text-white`
                        } font-bold text-base flex items-center justify-center shadow-md ring-4 ${
                          isCenter ? 'ring-white/30' : 'ring-slate-100'
                        } mb-3`}
                      >
                        {card.initials}
                      </div>
                      <h5
                        className={`font-bold text-base leading-tight ${
                          isCenter ? 'text-white' : 'text-[#0052ff]'
                        }`}
                      >
                        {card.name}
                      </h5>
                      <span
                        className={`text-xs sm:text-[13px] font-medium mt-1 ${
                          isCenter ? 'text-white/80' : 'text-slate-500'
                        }`}
                      >
                        {card.designation}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
