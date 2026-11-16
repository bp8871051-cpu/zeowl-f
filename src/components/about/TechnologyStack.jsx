'use client';

import React, { useRef, useState } from 'react';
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
  Sparkles,
} from 'lucide-react';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const techCategories = [
  {
    id: 'frontend',
    name: 'Frontend',
    icon: Code2,
    description: 'Modern, reactive interfaces engineered for ultra-fast load times and smooth user journeys.',
    skills: ['Next.js', 'React', 'TypeScript', 'Tailwind', 'Vue.js', 'Framer Motion'],
  },
  {
    id: 'backend',
    name: 'Backend',
    icon: Server,
    description: 'High-throughput microservices, robust architectures, and dependable REST/GraphQL APIs.',
    skills: ['Node.js', 'Express', 'Python', 'Django', 'Laravel', 'NestJS'],
  },
  {
    id: 'database',
    name: 'Database',
    icon: Database,
    description: 'Optimized schema design, high-speed caching, and reliable multi-region replication.',
    skills: ['PostgreSQL', 'MongoDB', 'Redis', 'MySQL', 'Supabase', 'Firebase'],
  },
  {
    id: 'graphic-design',
    name: 'UI/UX & Design',
    icon: Palette,
    description: 'User-centric wireframes, design systems, engaging graphics, and interactive prototypes.',
    skills: ['Figma', 'Photoshop', 'Illustrator', 'Adobe XD', 'Brand Identity', 'Prototypes'],
  },
  {
    id: 'digital-marketing',
    name: 'Digital Marketing',
    icon: TrendingUp,
    description: 'Data-driven campaigns, conversion-focused ad funnels, and performance SEO strategies.',
    skills: ['Google Ads', 'Meta Ads', 'SEO', 'Analytics 4', 'Content Funnels', 'Social Ads'],
  },
  {
    id: 'ai-automation',
    name: 'AI & Automation',
    icon: Cpu,
    description: 'Intelligent automation workflows, autonomous agents, and enterprise AI assistants.',
    skills: ['OpenAI', 'LangChain', 'n8n', 'Python AI', 'Custom LLMs', 'Make.com'],
  },
  {
    id: 'cloud',
    name: 'Cloud & DevOps',
    icon: Cloud,
    description: 'Cloud-native scalable hosting, containerization, and automated CI/CD pipelines.',
    skills: ['AWS', 'Google Cloud', 'Docker', 'Kubernetes', 'Vercel', 'GitHub Actions'],
  },
  {
    id: 'tools',
    name: 'Tools & Testing',
    icon: Wrench,
    description: 'Automated test suites, API debugging workflows, and telemetry performance tracking.',
    skills: ['GitHub', 'Postman', 'Jest / Cypress', 'Jira', 'VS Code', 'Sentry'],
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
              once: true,
            },
          }
        );
      }

      // Tech cards stagger
      if (gridRef.current) {
        gsap.fromTo(
          gridRef.current.children,
          { y: 35, opacity: 0, scale: 0.98 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.8,
            stagger: 0.09,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: gridRef.current,
              start: 'top 80%',
              once: true,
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
      className="relative w-full py-20 lg:py-28 font-sans overflow-hidden bg-white"
    >
      {/* Background Graphic with Low Opacity so cards stand out cleanly */}
      <div 
        className="absolute inset-0 w-full h-full pointer-events-none select-none z-0 bg-no-repeat bg-cover bg-center opacity-30"
        style={{
          backgroundImage: "url('/about/tech-ecosystem-bg.png')",
        }}
      />

      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        
        {/* Section Header */}
        <div
          ref={headerRef}
          className="text-center max-w-2xl mx-auto mb-12 flex flex-col items-center"
        >
          <div className="flex items-center gap-2.5 mb-2.5">
            <div className="w-6 h-[2px] bg-[#F57E20] rounded-full" />
            <span className="text-[#F57E20] uppercase tracking-[0.2em] text-xs font-bold">
              MODERN TECH &amp; CREATIVE ECOSYSTEM
            </span>
            <div className="w-6 h-[2px] bg-[#F57E20] rounded-full" />
          </div>

          <h2 className="font-heading text-3xl sm:text-4xl lg:text-[2.6rem] font-black text-[#06182F] tracking-tight leading-[1.18] mb-3.5">
            Technologies &amp; Expertise We Work With
          </h2>

          <p className="font-body text-[#566579] text-sm sm:text-base leading-relaxed font-normal max-w-xl">
            We leverage proven engineering technologies, creative design tools, and data-driven marketing to scale your brand.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-12 max-w-4xl mx-auto">
          <button
            type="button"
            onClick={() => setActiveCategory('all')}
            className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all duration-300 cursor-pointer ${
              activeCategory === 'all'
                ? 'bg-[#F57E20] text-white shadow-sm shadow-[#F57E20]/30'
                : 'bg-white text-[#06182F]/70 border border-[#06182F]/10 hover:border-[#F57E20]/40 hover:text-[#06182F]'
            }`}
          >
            All Categories
          </button>
          {techCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all duration-300 cursor-pointer ${
                activeCategory === cat.id
                  ? 'bg-[#F57E20] text-white shadow-sm shadow-[#F57E20]/30'
                  : 'bg-white text-[#06182F]/70 border border-[#06182F]/10 hover:border-[#F57E20]/40 hover:text-[#06182F]'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Technology Cards Grid: Balanced, Spacious and Comfortable Size */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 xl:gap-7"
        >
          {displayedCategories.map((cat) => {
            const IconComp = cat.icon;
            return (
              <div
                key={cat.id}
                className="group relative bg-white/95 backdrop-blur-sm rounded-2xl sm:rounded-3xl p-6 sm:p-7 border border-[#06182F]/[0.08] hover:border-[#F57E20]/60 shadow-[0_6px_22px_rgba(6,24,47,0.04)] hover:shadow-[0_16px_40px_rgba(245,126,32,0.13)] transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between"
              >
                <div>
                  {/* Category Header */}
                  <div className="flex items-center gap-3.5 mb-4">
                    <div className="w-11 h-11 rounded-xl bg-[#06182F]/[0.03] border border-[#06182F]/[0.08] flex items-center justify-center text-[#06182F] transition-all duration-300 group-hover:scale-105 group-hover:bg-[#F57E20] group-hover:text-white group-hover:border-[#F57E20] group-hover:shadow-[0_0_16px_rgba(245,126,32,0.3)] shrink-0">
                      <IconComp className="w-5 h-5 sm:w-5.5 sm:h-5.5" strokeWidth={1.9} />
                    </div>

                    <div>
                      <h3 className="font-heading text-lg font-bold text-[#06182F] tracking-tight leading-snug">
                        {cat.name}
                      </h3>
                      <span className="text-[11px] font-bold text-[#F57E20] uppercase tracking-wider">
                        {cat.skills.length} Core Tools
                      </span>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="font-body text-[#566579] text-[13px] leading-[1.65] mb-4.5 font-normal">
                    {cat.description}
                  </p>

                  {/* Skill Badges */}
                  <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-3">
                    {cat.skills.map((skill) => (
                      <span
                        key={skill}
                        className="font-body inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-[#F8FAFC] border border-[#06182F]/[0.06] text-xs font-semibold text-[#06182F] group-hover:border-[#F57E20]/30 transition-colors"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#F57E20]" />
                        <span>{skill}</span>
                      </span>
                    ))}
                  </div>
                </div>

                {/* Bottom Status */}
                <div className="mt-5 pt-3.5 border-t border-[#06182F]/[0.06] flex items-center justify-between text-xs font-bold text-[#06182F]/40 group-hover:text-[#F57E20] transition-colors">
                  <span className="uppercase tracking-wider text-[11px]">ENTERPRISE GRADE</span>
                  <Sparkles className="w-3.5 h-3.5" />
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
