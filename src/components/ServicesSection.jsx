'use client';
import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const services = [
  {
    id: '01',
    title: 'Web\nDevelopment',
    desc: 'Modern, scalable and high-performance websites and web applications.',
    tags: ['Websites', 'Web Apps', 'Platforms'],
    image: '/images for services/01_web-development-removebg-preview.png',
    link: '/services/web-development'
  },
  {
    id: '02',
    title: 'Mobile App\nDevelopment',
    desc: 'Powerful mobile applications for Android and iOS.',
    tags: ['iOS', 'Android', 'Cross-Platform'],
    image: '/images for services/02_mobile-apps-removebg-preview.png',
    link: '/services/app-development'
  },
  {
    id: '03',
    title: 'UI/UX &\nProduct Design',
    desc: 'Human-centered designs that create real impact.',
    tags: ['Wireframes', 'Prototyping', 'User Testing'],
    image: '/images for services/03_ui-ux-design-removebg-preview.png',
    link: '/services/ui-ux-design'
  },
  {
    id: '04',
    title: 'AI &\nAutomation',
    desc: 'Intelligent solutions to streamline and scale your business.',
    tags: ['Machine Learning', 'Bots', 'Data'],
    image: '/images for services/04_ai-automation-removebg-preview.png',
    link: '/services/ai-automation'
  },
  {
    id: '05',
    title: 'Digital\nMarketing',
    desc: 'Data-driven strategies to grow your brand online.',
    tags: ['SEO', 'Content', 'Ads'],
    image: '/images for services/05_digital-marketing-removebg-preview.png',
    link: '/services/digital-marketing'
  },
  {
    id: '06',
    title: 'Custom\nSoftware Solutions',
    desc: 'Tailored solutions for unique business needs.',
    tags: ['Enterprise', 'SaaS', 'Integrations'],
    image: '/images for services/06_custom-software-removebg-preview.png',
    link: '/services/software-development'
  }
];

export default function ServicesSection() {
  const router = useRouter();
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef(null);
  const stickyRef = useRef(null);
  const trackRef = useRef(null);

  useGSAP(() => {
    if (typeof window === 'undefined') return;
    const isMobile = window.innerWidth < 1024;
    if (isMobile) return;

    const track = trackRef.current;
    const container = containerRef.current;
    const sticky = stickyRef.current;
    if (!track || !container || !sticky) return;

    // Calculate maximum horizontal travel distance
    const getScrollAmount = () => {
      const trackWidth = track.scrollWidth;
      const windowWidth = window.innerWidth;
      return -(trackWidth - windowWidth + 140);
    };

    const anim = gsap.to(track, {
      x: () => getScrollAmount(),
      ease: 'none',
    });

    const st = ScrollTrigger.create({
      id: 'services-horizontal-scroll',
      trigger: container,
      start: 'top top',
      end: () => `+=${Math.max(1500, Math.abs(getScrollAmount()) + 600)}`,
      pin: sticky,
      pinSpacing: true,
      anticipatePin: 1,
      scrub: 1,
      invalidateOnRefresh: true,
      animation: anim,
      onUpdate: (self) => {
        const progress = self.progress;
        const total = services.length;
        const targetIndex = Math.min(
          total - 1,
          Math.max(0, Math.floor(progress * total))
        );
        setActiveIndex(targetIndex);
      },
    });

    // Refresh after DOM layout is established
    ScrollTrigger.refresh();

    return () => {
      st.kill();
      anim.kill();
    };
  }, { scope: containerRef });

  const scrollToIndex = (index) => {
    setActiveIndex(index);
    if (window.innerWidth < 1024 && trackRef.current) {
      const child = trackRef.current.children[index];
      if (child) {
        const offset = child.offsetLeft - 24;
        trackRef.current.scrollTo({ left: offset, behavior: 'smooth' });
      }
    } else if (containerRef.current) {
      const st = ScrollTrigger.getById('services-horizontal-scroll');
      if (st) {
        const targetProgress = index / (services.length - 1);
        const targetScroll = st.start + (st.end - st.start) * targetProgress;
        if (window.lenis) {
          window.lenis.scrollTo(targetScroll);
        } else {
          window.scrollTo({ top: targetScroll, behavior: 'smooth' });
        }
      }
    }
  };

  const scrollLeft = () => {
    if (activeIndex > 0) {
      scrollToIndex(activeIndex - 1);
    }
  };

  const scrollRight = () => {
    if (activeIndex < services.length - 1) {
      scrollToIndex(activeIndex + 1);
    }
  };

  return (
    <section ref={containerRef} id="services" className="relative w-full bg-[#FCFBF9] z-20">
      <div ref={stickyRef} className="w-full min-h-screen flex flex-col justify-between py-12 md:py-16 relative overflow-hidden font-sans shadow-[0_-20px_50px_rgba(0,0,0,0.05)]">

        {/* Background Watermark bottom */}
        <div className="absolute -bottom-16 left-10 pointer-events-none select-none z-0">
          <span className="text-[12rem] md:text-[16rem] font-bold text-[#EEF1F4]/70 leading-none tracking-tighter">SERVICES</span>
        </div>

        <div className="max-w-[90rem] w-full mx-auto px-6 lg:px-8 relative z-10 flex-1 flex flex-col justify-between">

          {/* HEADER */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mb-8 md:mb-12 items-center">
            <div className="flex flex-col items-center lg:items-start text-center lg:text-left mx-auto lg:mx-0">
              <div className="flex items-center justify-center lg:justify-start gap-3 mb-4">
                <div className="w-8 h-[2px] bg-[#0066FF]"></div>
                <span className="text-[#0066FF] uppercase tracking-wider text-sm font-bold">OUR SERVICES</span>
              </div>
              <h2 className="text-[#071A35] font-black text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-[1.08] tracking-tight mb-4 text-center lg:text-left">
                WE TURN COMPLEX IDEAS<br />
                INTO <span className="text-[#0066FF]">DIGITAL EXPERIENCES.</span>
              </h2>
              <p className="text-[#566579] text-base sm:text-lg max-w-xl leading-relaxed text-center lg:text-left mx-auto lg:mx-0">
                From strategy and design to development and growth, we offer end-to-end digital solutions that help businesses innovate, scale and stay ahead.
              </p>
            </div>

            <div className="relative flex justify-center lg:justify-end items-center py-6 lg:py-0">
              {/* Concentric Circles & Owl */}
              <div className="relative w-64 h-64 flex items-center justify-center hidden md:flex">
                <div className="absolute inset-0 border border-[#EEF1F4] rounded-full animate-[spin_30s_linear_infinite]"></div>
                <div className="absolute inset-4 border border-[#EEF1F4] rounded-full animate-[spin_20s_linear_infinite_reverse]"></div>
                <div className="absolute inset-10 border border-[#EEF1F4] rounded-full animate-[spin_10s_linear_infinite]"></div>

                <div className="w-24 h-24 bg-white rounded-full shadow-[0_10px_30px_rgba(0,0,0,0.08)] flex items-center justify-center z-10 relative">
                  {/* Simplified Logo representation */}
                  <div className="text-4xl font-black text-[#071A35] flex items-center italic">Z<span className="text-[#0066FF] text-4xl">_</span></div>
                </div>

                {/* Dots on rings */}
                <div className="absolute top-0 left-1/2 w-2.5 h-2.5 bg-[#0066FF] rounded-full"></div>
                <div className="absolute bottom-1/4 right-0 w-2 h-2 bg-[#0066FF] rounded-full"></div>

                {/* Handwritten Text - positioned in the top-right quadrant (between top and right) tilted upside */}
                <div className="absolute -top-3 right-5 transform -rotate-[24deg] select-none pointer-events-none z-20">
                  <div className="animate-handwriting text-left">
                    <div className="text-[#0066FF] text-[27px] leading-[1.05] font-semibold" style={{ fontFamily: 'var(--font-caveat), "Caveat", cursive' }}>
                      Build<br />Scale<br />Grow
                    </div>
                    <svg viewBox="0 0 100 24" className="w-18 mt-0.5 opacity-70">
                      <path d="M 2 20 C 35 15, 65 5, 98 2" fill="none" stroke="#0066FF" strokeWidth="2.2" strokeLinecap="round" />
                    </svg>
                  </div>
                </div>
              </div>

              <div className="absolute bottom-4 right-20 text-right hidden lg:block">
                <div className="text-[#071A35]/40 text-[10px] font-bold tracking-widest uppercase">YOUR VISION<br />OUR EXPERTISE</div>
              </div>
            </div>
          </div>

          {/* CAROUSEL TRACK */}
          <div className="w-full overflow-hidden">
            <div
              ref={trackRef}
              className="flex gap-4 lg:gap-6 pb-6 pt-2 items-stretch lg:will-change-transform overflow-x-auto lg:overflow-x-visible hide-scrollbar"
              style={{ msOverflowStyle: 'none', scrollbarWidth: 'none' }}
            >
              {services.map((service, index) => {
                const isActive = index === activeIndex;
                const handleCardClick = () => {
                  if (isActive) {
                    // When the card is active, clicking anywhere navigates directly to the service page
                    router.push(service.link || '/services');
                  } else {
                    // When inactive, first click scrolls & activates the card, or navigates
                    scrollToIndex(index);
                  }
                };

                return (
                  <div
                    key={service.id}
                    onMouseEnter={() => setActiveIndex(index)}
                    onClick={handleCardClick}
                    className={`flex-shrink-0 rounded-[2rem] transition-all duration-500 ease-in-out cursor-pointer overflow-hidden border bg-white flex flex-col p-5 sm:p-6 lg:p-8 relative
                      ${isActive ? 'w-[86vw] sm:w-[400px] md:w-[440px] lg:w-[480px] border-[#0066FF] shadow-[0_10px_40px_rgba(255,122,24,0.15)] scale-100 z-10' : 'w-[72vw] sm:w-[260px] md:w-[280px] border-[#EEF1F4] shadow-sm hover:shadow-lg hover:border-gray-200 opacity-80 hover:opacity-100 scale-95 origin-center z-0'}
                    `}
                  >
                    {/* Top Row: Number & Arrow (Clickable directly to service page) */}
                    <div className="flex justify-between items-start mb-6 z-10">
                      <span className={`text-2xl font-bold transition-colors ${isActive ? 'text-[#0066FF]' : 'text-gray-300'}`}>
                        {service.id}
                      </span>
                      <Link
                        href={service.link || '/services'}
                        aria-label={`Open ${service.title.replace('\n', ' ')} page`}
                        onClick={(e) => e.stopPropagation()}
                        className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 cursor-pointer ${
                          isActive
                            ? 'bg-[#0066FF] text-white shadow-md shadow-[#0066FF]/30 scale-105 hover:bg-[#0052CC]'
                            : 'bg-[#FCFBF9] text-[#071A35] border border-gray-200 hover:border-[#0066FF] hover:text-[#0066FF] hover:scale-105'
                        }`}
                      >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="transform group-hover:translate-x-0.5 transition-transform"><path d="M5 12h14" /><path d="M12 5l7 7-7 7" /></svg>
                      </Link>
                    </div>

                    {/* Title & Desc */}
                    <div className="z-10 flex-1 flex flex-col relative">
                      <h3 className="text-[#071A35] text-2xl font-bold leading-tight mb-3 whitespace-pre-line hover:text-[#0066FF] transition-colors">
                        <Link href={service.link || '/services'} onClick={(e) => e.stopPropagation()}>
                          {service.title}
                        </Link>
                      </h3>
                      <p className="text-[#566579] text-sm leading-relaxed mb-6 max-w-[200px]">
                        {service.desc}
                      </p>

                      {/* Active Content: Link & Tags */}
                      <div className={`transition-all duration-500 overflow-hidden flex-1 flex flex-col justify-end ${isActive ? 'max-h-[300px] opacity-100' : 'max-h-0 opacity-0'}`}>

                        {/* 3D Graphic when ACTIVE */}
                        <div className={`absolute ${index === 0 ? 'right-[-40px] bottom-16' : 'right-[-10px] bottom-10'} w-48 h-48 pointer-events-none transition-all duration-700 delay-100 drop-shadow-2xl`}>
                          <img
                            src={service.image}
                            alt={service.title.replace('\n', ' ')}
                            className={`w-full h-full object-contain ${index === 0 ? '-scale-x-100' : ''}`}
                          />
                        </div>

                        <Link
                          href={service.link || '/services'}
                          onClick={(e) => e.stopPropagation()}
                          className="mb-8 flex items-center text-[#0066FF] text-sm font-semibold group/link cursor-pointer w-fit z-10"
                        >
                          <span className="relative">
                            Explore Service
                            <span className="absolute left-0 -bottom-1 w-full h-[2px] bg-[#0066FF] transform origin-left scale-x-100 transition-transform"></span>
                          </span>
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="ml-2 transform group-hover/link:translate-x-1.5 transition-transform"><path d="M5 12h14" /><path d="M12 5l7 7-7 7" /></svg>
                        </Link>

                        <div className="flex gap-2 flex-wrap z-10 mt-auto">
                          {service.tags.map(tag => (
                            <div key={tag} className="flex items-center gap-1.5 text-[9px] font-bold text-[#071A35] bg-white border border-[#EEF1F4] shadow-sm px-3 py-1.5 rounded-full">
                              <div className="w-1.5 h-1.5 rounded-full bg-[#0066FF]"></div>
                              {tag}
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* 3D Graphic when INACTIVE */}
                      <div className={`absolute left-1/2 -translate-x-1/2 bottom-[15px] w-28 h-28 pointer-events-none transition-all duration-500 drop-shadow-xl ${isActive ? 'opacity-0 scale-50' : 'opacity-100 scale-100'}`}>
                        <img
                          src={service.image}
                          alt={service.title.replace('\n', ' ')}
                          className={`w-full h-full object-contain ${index === 0 ? '-scale-x-100' : ''}`}
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* FOOTER */}
          <div className="flex items-center justify-between mt-4 md:mt-6 pt-4 relative z-10">
            <div className="flex items-center gap-4">
              <div className="w-6 h-8 rounded-full border border-gray-300 flex items-center justify-center p-1">
                <div className="w-0.5 h-2 bg-gray-400 rounded-full animate-bounce"></div>
              </div>
              <span className="text-[#071A35]/50 text-[10px] font-bold tracking-widest uppercase">SCROLL TO EXPLORE SERVICES</span>
              <div className="w-32 h-[1px] bg-gray-200 ml-4 hidden md:block relative overflow-hidden">
                <div className="absolute left-0 top-0 h-full bg-[#0066FF] transition-all duration-300" style={{ width: `${((activeIndex + 1) / services.length) * 100}%` }}></div>
              </div>
            </div>

            <div className="flex items-center gap-8">
              <div className="hidden md:flex flex-col text-right pr-8 border-r border-[#EEF1F4]">
                <span className="text-[#0066FF] text-[9px] font-bold tracking-widest uppercase leading-[1.3]">SAME<br />IDEAS<br />BIGGER<br />POSSIBILITIES<div className="w-6 h-px bg-[#0066FF] inline-block ml-2 align-middle"></div></span>
              </div>
              <div className="flex gap-4">
                <button onClick={scrollLeft} disabled={activeIndex === 0} className={`w-12 h-12 rounded-full border flex items-center justify-center transition-all ${activeIndex === 0 ? 'border-gray-200 text-gray-400 cursor-not-allowed bg-white' : 'border-[#EEF1F4] bg-white text-[#071A35] hover:bg-[#071A35] hover:text-white shadow-sm'}`}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 12H5" /><path d="M12 19l-7-7 7-7" /></svg>
                </button>
                <button onClick={scrollRight} disabled={activeIndex === services.length - 1} className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${activeIndex === services.length - 1 ? 'border border-gray-200 text-gray-400 cursor-not-allowed bg-white' : 'bg-[#0066FF] text-white hover:bg-[#0052CC] shadow-[0_10px_20px_rgba(255,122,24,0.3)]'}`}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14" /><path d="M12 5l7 7-7 7" /></svg>
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
