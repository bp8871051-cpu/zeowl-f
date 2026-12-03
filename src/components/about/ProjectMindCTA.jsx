'use client';

import React, { useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  ArrowRight, 
  BookOpen, 
  RotateCw, 
  Download, 
  Calendar, 
  FileText, 
  Sparkles
} from 'lucide-react';
import Link from 'next/link';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function ProjectMindCTA() {
  const sectionRef = useRef(null);
  const leftColRef = useRef(null);
  const brochureRef = useRef(null);
  const actionButtonsRef = useRef(null);

  useGSAP(
    () => {
      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;

      if (prefersReducedMotion) return;

      // 1. Left content reveal
      if (leftColRef.current) {
        gsap.fromTo(
          leftColRef.current.children,
          { x: -35, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.85,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }

      // 2. 3D Brochure Entrance and Tilt
      if (brochureRef.current) {
        gsap.fromTo(
          brochureRef.current,
          { y: 35, opacity: 0, scale: 0.94 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.9,
            ease: 'back.out(1.5)',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 82%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }

      // 3. Staggered Pill Buttons on Right
      if (actionButtonsRef.current) {
        gsap.fromTo(
          actionButtonsRef.current.children,
          { x: 30, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 82%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="project-in-mind"
      ref={sectionRef}
      className="relative w-full py-20 sm:py-24 lg:py-32 overflow-hidden bg-[#FBFBFC] text-[#06182F] font-sans"
    >
      {/* Clean Modern Branded Background: Soft Waves & Blueprint Dots */}
      <div className="absolute inset-0 pointer-events-none select-none overflow-hidden z-0 bg-gradient-to-b from-[#F8FAFC] via-[#FFFFFF] to-[#F1F5F9]">
        <div className="absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full bg-[#0066FF]/[0.05] blur-[110px]" />
        <div className="absolute -bottom-24 -right-24 w-[460px] h-[460px] rounded-full bg-[#00D2FF]/[0.06] blur-[120px]" />
        <div className="absolute inset-0 bg-[radial-gradient(#06182F08_1.2px,transparent_1.2px)] [background-size:24px_24px] opacity-70" />
      </div>

      {/* Main Content Layout directly rendered without outer white card box */}
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          
          {/* ==================================================== */}
          {/* 1. LEFT COLUMN: Headline, Details, Button            */}
          {/* ==================================================== */}
          <div 
            ref={leftColRef}
            className="lg:col-span-5 flex flex-col items-center lg:items-start text-center lg:text-left"
          >
            {/* Tag / Eyebrow */}
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/90 backdrop-blur-md border border-blue-100 shadow-sm text-[#0066FF] text-xs font-bold tracking-wider uppercase mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Company Overview</span>
            </div>

            {/* Big Section Title */}
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-[44px] xl:text-[48px] font-black text-[#06182F] tracking-tight leading-[1.15] mb-3.5">
              Have a Project <br className="hidden sm:inline" />
              <span className="text-[#0066FF]">in Mind?</span>
            </h2>

            {/* Document / Edition Title */}
            <h3 className="font-heading text-base sm:text-lg font-bold text-[#06182F] mb-3">
              Ryviom IT Solutions Profile &amp; Case Studies
            </h3>

            {/* Meta details with icons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 text-xs font-medium text-[#64748B] mb-7">
              <span className="inline-flex items-center gap-1.5 bg-white/80 backdrop-blur-xs px-3 py-1 rounded-full border border-slate-200/60 shadow-2xs">
                <Calendar className="w-3.5 h-3.5 text-[#0066FF]" />
                <span>Latest Edition 2026</span>
              </span>
              <span className="inline-flex items-center gap-1.5 bg-white/80 backdrop-blur-xs px-3 py-1 rounded-full border border-slate-200/60 shadow-2xs">
                <FileText className="w-3.5 h-3.5 text-[#0066FF]" />
                <span>PDF • 4.5 MB</span>
              </span>
            </div>

            {/* Dark Navy Pill Button */}
            <div>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2.5 px-8 py-3.5 sm:py-4 rounded-full bg-[#06182F] hover:bg-[#0066FF] text-white text-xs sm:text-sm font-bold tracking-wider uppercase shadow-[0_10px_25px_rgba(6,24,47,0.25)] hover:shadow-[0_12px_28px_rgba(0,102,255,0.35)] transition-all duration-300 group cursor-pointer"
              >
                <span>Start a Conversation</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          {/* ==================================================== */}
          {/* 2. CENTER COLUMN: 3D Layered Magazine / Brochure     */}
          {/* ==================================================== */}
          <div className="lg:col-span-4 flex items-center justify-center my-4 lg:my-0">
            <div 
              ref={brochureRef}
              className="relative group cursor-pointer transition-transform duration-300 hover:scale-104"
            >
              {/* Backing Accent Folder Page */}
              <div className="absolute inset-0 bg-[#0066FF] rounded-2xl sm:rounded-3xl transform translate-x-3 translate-y-2.5 rotate-2 shadow-lg opacity-90 transition-transform duration-300 group-hover:translate-x-4 group-hover:translate-y-3.5 group-hover:rotate-3" />

              {/* Main Front Booklet / Brochure Card */}
              <div className="relative w-[210px] sm:w-[240px] md:w-[260px] bg-white rounded-2xl sm:rounded-3xl p-3.5 sm:p-4 shadow-[0_18px_40px_rgba(6,24,47,0.18)] border border-slate-100 flex flex-col justify-between overflow-hidden">
                
                {/* Top Booklet Header: Logo & Edition Header */}
                <div className="text-center pb-2.5 border-b border-slate-100">
                  <div className="flex items-center justify-center gap-1.5 mb-1">
                    <Image
                      src="/logo/ryviom-emblem.png"
                      alt="Ryviom Logo"
                      width={24}
                      height={24}
                      className="object-contain"
                    />
                    <span className="font-heading font-black text-sm tracking-widest text-[#06182F]">
                      RYVIOM
                    </span>
                  </div>
                  <p className="text-[10px] font-bold text-[#0066FF] uppercase tracking-wider">
                    Company Portfolio • 2026
                  </p>
                </div>

                {/* Brochure Cover Image / Preview Mockup */}
                <div className="relative w-full h-[155px] sm:h-[180px] rounded-xl overflow-hidden my-2.5 shadow-inner bg-slate-900 group">
                  <Image
                    src="/portfolio/mockup-web-dev.jpg"
                    alt="Ryviom Profile Booklet"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {/* Gradient Overlay with Title */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#06182F]/90 via-[#06182F]/30 to-transparent flex flex-col justify-end p-3">
                    <span className="text-[10px] font-bold text-[#0066FF] uppercase tracking-wider">
                      Next-Gen Solutions
                    </span>
                    <span className="text-xs font-extrabold text-white leading-tight">
                      Transforming Digital Reality
                    </span>
                  </div>
                </div>

                {/* Bottom Booklet Badge Footer */}
                <div className="pt-2 text-center border-t border-slate-100">
                  <p className="text-[9.5px] font-semibold text-[#64748B]">
                    Official Corporate Presentation
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* ==================================================== */}
          {/* 3. RIGHT COLUMN: 3 Orange Action Pill Buttons        */}
          {/* ==================================================== */}
          <div 
            ref={actionButtonsRef}
            className="lg:col-span-3 flex flex-col gap-3.5 sm:gap-4 justify-center max-w-xs sm:max-w-sm mx-auto lg:max-w-none w-full"
          >
            {/* Button 1: View Presentation */}
            <Link
              href="/portfolio"
              className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-gradient-to-r from-[#0066FF] to-[#0052CC] hover:from-[#06182F] hover:to-[#06182F] text-white text-xs sm:text-[13px] font-extrabold tracking-wider uppercase shadow-[0_8px_20px_rgba(0,102,255,0.25)] hover:shadow-[0_10px_25px_rgba(6,24,47,0.3)] transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
            >
              <BookOpen className="w-4 h-4 stroke-[2.2]" />
              <span>View Portfolio</span>
            </Link>

            {/* Button 2: Interactive Services */}
            <Link
              href="/services"
              className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-white hover:bg-[#06182F] text-[#06182F] hover:text-white border border-slate-200/90 text-xs sm:text-[13px] font-extrabold tracking-wider uppercase shadow-sm hover:shadow-[0_10px_25px_rgba(6,24,47,0.2)] transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
            >
              <RotateCw className="w-4 h-4 stroke-[2.2]" />
              <span>Explore Services</span>
            </Link>

            {/* Button 3: Download Brochure */}
            <Link
              href="/contact"
              className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-[#06182F] hover:bg-[#0066FF] text-white text-xs sm:text-[13px] font-extrabold tracking-wider uppercase shadow-[0_8px_20px_rgba(6,24,47,0.2)] hover:shadow-[0_10px_25px_rgba(0,102,255,0.3)] transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
            >
              <Download className="w-4 h-4 stroke-[2.2]" />
              <span>Download Brochure</span>
            </Link>
          </div>

        </div>
      </div>
    </section>
  );
}
