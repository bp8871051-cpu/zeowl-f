'use client';

import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Code2,
  Server,
  Database,
  Palette,
  TrendingUp,
  Cpu,
  Cloud,
  Wrench,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const techCategories = [
  {
    id: 'frontend',
    name: 'Frontend Development',
    icon: Code2,
    accentColor: '#0066FF', // Ryviom primary orange
    badgeColor: 'bg-[#0066FF]',
    textColor: 'text-[#0066FF]',
    description: 'Modern reactive web interfaces built for high speed, flawless responsiveness, and delightful user experiences.',
    skills: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Vue.js', 'Framer Motion'],
  },
  {
    id: 'backend',
    name: 'Backend Architecture',
    icon: Server,
    accentColor: '#06182F', // Ryviom deep navy
    badgeColor: 'bg-[#06182F]',
    textColor: 'text-[#06182F]',
    description: 'Scalable cloud microservices, high-concurrency APIs, and rock-solid server-side application logic.',
    skills: ['Node.js', 'Express', 'Python', 'Django', 'Laravel', 'NestJS'],
  },
  {
    id: 'database',
    name: 'Database & Caching',
    icon: Database,
    accentColor: '#2563EB', // Tech blue
    badgeColor: 'bg-[#2563EB]',
    textColor: 'text-[#2563EB]',
    description: 'Optimized schema models, robust data security, high-throughput caching, and dependable multi-region sync.',
    skills: ['PostgreSQL', 'MongoDB', 'Redis', 'MySQL', 'Supabase', 'Firebase'],
  },
  {
    id: 'graphic-design',
    name: 'UI/UX & Creative Design',
    icon: Palette,
    accentColor: '#EC4899', // Vibrant magenta/pink
    badgeColor: 'bg-[#EC4899]',
    textColor: 'text-[#EC4899]',
    description: 'User-centric wireframes, scalable design systems, custom visual assets, and high-fidelity interactive prototypes.',
    skills: ['Figma', 'Photoshop', 'Illustrator', 'Adobe XD', 'Design Systems', 'Prototypes'],
  },
  {
    id: 'digital-marketing',
    name: 'Growth & Digital Marketing',
    icon: TrendingUp,
    accentColor: '#10B981', // Emerald green
    badgeColor: 'bg-[#10B981]',
    textColor: 'text-[#10B981]',
    description: 'Performance-driven advertising campaigns, SEO dominance, and high-conversion customer acquisition funnels.',
    skills: ['Google Ads', 'Meta Ads', 'Technical SEO', 'GA4 Analytics', 'Funnels', 'Social Ads'],
  },
  {
    id: 'ai-automation',
    name: 'AI & Smart Automation',
    icon: Cpu,
    accentColor: '#8B5CF6', // Purple/AI tone
    badgeColor: 'bg-[#8B5CF6]',
    textColor: 'text-[#8B5CF6]',
    description: 'Custom intelligent AI agents, automated workflow orchestration, and generative LLM enterprise integrations.',
    skills: ['OpenAI API', 'LangChain', 'n8n', 'Python AI', 'Custom LLMs', 'Make.com'],
  },
  {
    id: 'cloud',
    name: 'Cloud & DevOps Infrastructure',
    icon: Cloud,
    accentColor: '#0EA5E9', // Sky blue
    badgeColor: 'bg-[#0EA5E9]',
    textColor: 'text-[#0EA5E9]',
    description: 'Cloud-native infrastructure, automated CI/CD deployment pipelines, zero-downtime clustering, and monitoring.',
    skills: ['AWS', 'Google Cloud', 'Docker', 'Kubernetes', 'Vercel', 'GitHub Actions'],
  },
  {
    id: 'tools',
    name: 'QA Testing & Dev Tools',
    icon: Wrench,
    accentColor: '#F59E0B', // Amber
    badgeColor: 'bg-[#F59E0B]',
    textColor: 'text-[#F59E0B]',
    description: 'Automated end-to-end test suites, API contracts, telemetry, and modern developer tooling.',
    skills: ['GitHub', 'Postman', 'Jest & Cypress', 'Jira', 'VS Code', 'Sentry Error Log'],
  },
];

export default function TechnologyStack() {
  const containerRef = useRef(null);
  const headerRef = useRef(null);
  const gridRef = useRef(null);
  const [activeCategory, setActiveCategory] = useState('all');

  useGSAP(
    () => {
      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;

      if (prefersReducedMotion) return;

      // Header reveal
      if (headerRef.current) {
        gsap.fromTo(
          headerRef.current.children,
          { y: 25, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: headerRef.current,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }

      // Cards Grid Staggered Reveal
      if (gridRef.current) {
        gsap.fromTo(
          gridRef.current.children,
          { y: 35, opacity: 0, scale: 0.96 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.8,
            stagger: 0.08,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: gridRef.current,
              start: 'top 82%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }
    },
    { scope: containerRef }
  );

  const displayedCategories =
    activeCategory === 'all'
      ? techCategories
      : techCategories.filter((cat) => cat.id === activeCategory);

  return (
    <section
      id="technologies"
      ref={containerRef}
      className="relative w-full py-20 lg:py-28 font-sans overflow-hidden bg-[#FBFBFC]"
    >
      {/* Background Graphic Elements: Subtle Grid + Tech Wave & Light Ambient Glow */}
      <div className="absolute inset-0 pointer-events-none select-none overflow-hidden z-0">
        {/* Subtle dot matrix texture */}
        <div className="absolute inset-0 bg-[radial-gradient(#06182F07_1.2px,transparent_1.2px)] [background-size:24px_24px] opacity-70" />

        {/* Ambient Soft Glows */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[750px] h-[350px] bg-gradient-to-tr from-[#0066FF]/[0.05] via-[#06182F]/[0.02] to-transparent rounded-full blur-[130px]" />
        <div className="absolute -bottom-16 -right-16 w-80 h-80 rounded-full bg-[#0066FF]/[0.04] blur-3xl" />
        <div className="absolute -top-16 -left-16 w-80 h-80 rounded-full bg-[#06182F]/[0.03] blur-3xl" />

        {/* Delicate Tech Wave Accent Line */}
        <svg
          className="absolute top-1/3 left-0 w-full h-80 text-slate-200/50 opacity-40"
          viewBox="0 0 1440 320"
          fill="none"
        >
          <path
            d="M-40,160 C320,80 440,260 720,160 C1000,60 1120,240 1480,160"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeDasharray="4 4"
          />
        </svg>
      </div>

      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        
        {/* ======================================================== */}
        {/* Section Header */}
        {/* ======================================================== */}
        <div
          ref={headerRef}
          className="text-center max-w-2xl mx-auto mb-12 flex flex-col items-center"
        >
          <div className="flex items-center gap-2.5 mb-2.5">
            <div className="w-6 h-[2px] bg-[#0066FF] rounded-full" />
            <span className="text-[#0066FF] uppercase tracking-[0.2em] text-xs font-bold">
              MODERN TECH &amp; CREATIVE ECOSYSTEM
            </span>
            <div className="w-6 h-[2px] bg-[#0066FF] rounded-full" />
          </div>

          <h2 className="font-heading text-3xl sm:text-4xl lg:text-[2.6rem] font-black text-[#06182F] tracking-tight leading-[1.18] mb-3.5">
            Technologies &amp; Expertise We Work With
          </h2>

          <p className="font-body text-[#566579] text-sm sm:text-base leading-relaxed font-normal max-w-xl">
            We leverage proven engineering technologies, creative design tools, and data-driven marketing to scale your brand.
          </p>
        </div>

        {/* ======================================================== */}
        {/* Filter Tabs */}
        {/* ======================================================== */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-14 max-w-4xl mx-auto">
          <button
            type="button"
            onClick={() => setActiveCategory('all')}
            className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all duration-300 cursor-pointer shadow-sm ${
              activeCategory === 'all'
                ? 'bg-[#0066FF] text-white shadow-[#0066FF]/30'
                : 'bg-white text-[#06182F]/70 border border-slate-200 hover:border-[#0066FF]/40 hover:text-[#06182F]'
            }`}
          >
            All Categories
          </button>
          {techCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all duration-300 cursor-pointer shadow-sm ${
                activeCategory === cat.id
                  ? 'bg-[#0066FF] text-white shadow-[#0066FF]/30'
                  : 'bg-white text-[#06182F]/70 border border-slate-200 hover:border-[#0066FF]/40 hover:text-[#06182F]'
              }`}
            >
              {cat.name.split(' ')[0]}
            </button>
          ))}
        </div>

        {/* ======================================================== */}
        {/* Pinboard / Clip-Note 3D Card Grid Layout (Compact Size)   */}
        {/* ======================================================== */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-6 pt-3"
        >
          {displayedCategories.map((cat) => {
            const IconComp = cat.icon;
            return (
              <div
                key={cat.id}
                className="group relative bg-[#F8FAFC] rounded-[22px] p-5 sm:p-5.5 shadow-[0_8px_22px_rgba(15,23,42,0.06),0_2px_6px_rgba(15,23,42,0.03)] hover:shadow-[0_16px_35px_rgba(15,23,42,0.11),0_4px_12px_rgba(0,102,255,0.1)] border border-slate-200/90 transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between"
              >
                {/* ---------------------------------------------------- */}
                {/* TOP CLIP / HANGING TAB (Compact Pin)                 */}
                {/* ---------------------------------------------------- */}
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 flex items-center justify-center z-20">
                  <div 
                    className="w-13 h-3.5 sm:w-14 sm:h-3.5 rounded-full shadow-[0_3px_8px_rgba(0,0,0,0.16)] border border-white/60 transition-transform duration-300 group-hover:scale-105"
                    style={{ backgroundColor: cat.accentColor }}
                  />
                </div>

                <div>
                  {/* Headline & Icon Row */}
                  <div className="flex items-center justify-between pb-2.5 mb-3 border-b border-slate-200/80">
                    <h3 
                      className="font-heading text-[13.5px] sm:text-sm font-black tracking-wider uppercase transition-colors pr-2 leading-tight"
                      style={{ color: cat.accentColor }}
                    >
                      {cat.name}
                    </h3>

                    {/* Compact Icon */}
                    <div 
                      className="w-7.5 h-7.5 rounded-lg flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105 shadow-xs"
                      style={{ 
                        backgroundColor: `${cat.accentColor}15`,
                        color: cat.accentColor 
                      }}
                    >
                      <IconComp className="w-4 h-4 stroke-[2.2]" />
                    </div>
                  </div>

                  {/* Body Description */}
                  <p className="font-body text-[#566579] text-xs sm:text-[12.5px] leading-relaxed mb-3.5 font-normal">
                    {cat.description}
                  </p>

                  {/* Skills / Tools Pills */}
                  <div className="flex flex-wrap gap-1 sm:gap-1.5 mb-1.5">
                    {cat.skills.map((skill) => (
                      <span
                        key={skill}
                        className="font-body inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-white border border-slate-200 text-[11px] font-semibold text-[#06182F] shadow-[0_1px_2px_rgba(0,0,0,0.02)] group-hover:border-slate-300 transition-colors"
                      >
                        <span 
                          className="w-1.5 h-1.5 rounded-full" 
                          style={{ backgroundColor: cat.accentColor }}
                        />
                        <span>{skill}</span>
                      </span>
                    ))}
                  </div>
                </div>

                {/* Bottom Footer Details */}
                <div className="mt-3.5 pt-2.5 border-t border-slate-200/80 flex items-center justify-between text-[10.5px] font-bold text-[#64748B] group-hover:text-[#06182F] transition-colors">
                  <span className="uppercase tracking-wider">
                    {cat.skills.length} CORE TOOLS
                  </span>
                  <Sparkles 
                    className="w-3 h-3"
                    style={{ color: cat.accentColor }}
                  />
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
