'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { fetchPortfolio } from '@/lib/api';
import {
  ArrowUpRight,
  Layers,
  Sparkles,
  TrendingUp,
  ExternalLink
} from 'lucide-react';

const projectsData = [
  {
    id: '01',
    domain: 'WEB DEVELOPMENT',
    title: 'Modern Real Estate & Web Engineering Platform',
    category: 'Web Apps',
    categoryLabel: 'EDTECH & WEB PLATFORMS',
    description:
      'High-performance full-stack web application featuring interactive property searches, real-time client consultations, and sub-second page transitions.',
    impact: '+180% Placement Rate',
    tech: ['Next.js', 'React', 'Node.js', 'PostgreSQL'],
    image: '/portfolio/mockup-web-dev.jpg',
  },
  {
    id: '02',
    domain: 'SOFTWARE DEVELOPMENT',
    title: 'FinVibe SaaS Enterprise Analytics Suite',
    category: 'Web Apps',
    categoryLabel: 'FINTECH & ENTERPRISE SAAS',
    description:
      'Comprehensive cloud software platform with real-time analytics, automated multi-currency ledger, live KPI telemetry dashboards, and automated payouts.',
    impact: '$42M+ Processed Vol',
    tech: ['React', 'TypeScript', 'Redux', 'Chart.js'],
    image: '/portfolio/mockup-software-dev.jpg',
  },
  {
    id: '03',
    domain: 'AI & AUTOMATION',
    title: 'AutomateIQ Multi-Agent Intelligence Engine',
    category: 'AI & Automation',
    categoryLabel: 'AI AGENTS & PIPELINES',
    description:
      'Enterprise autonomous AI pipeline and document intelligence system that extracts complex financial records and automates CRM workflows.',
    impact: '1,200+ Hrs Saved/Mo',
    tech: ['Python', 'LangChain', 'FastAPI', 'OpenAI'],
    image: '/portfolio/mockup-ai-automation.jpg',
  },
  {
    id: '04',
    domain: 'APP DEVELOPMENT',
    title: 'Nova Health Telemedicine & Patient App',
    category: 'Mobile Apps',
    categoryLabel: 'HEALTHCARE & MOBILE',
    description:
      'Cross-platform telemedicine and EHR application featuring instant specialist video booking, biometric authentication, and digital prescription tracking.',
    impact: '4.9 App Store Rating',
    tech: ['Flutter', 'React Native', 'Firebase', 'WebRTC'],
    image: '/portfolio/mockup-mobile-app.jpg',
  },
  {
    id: '05',
    domain: 'SOFTWARE DEVELOPMENT',
    title: 'Zenro Omnichannel Cloud Commerce Platform',
    category: 'Web Apps',
    categoryLabel: 'E-COMMERCE & CLOUD',
    description:
      'High-velocity headless commerce storefront engineered with sub-second page loads, unified multi-warehouse inventory, and customized cart checkout.',
    impact: '+64% Checkout Lift',
    tech: ['Next.js', 'Shopify Plus', 'Stripe', 'GraphQL'],
    image: '/portfolio/mockup-ecommerce.jpg',
  },
  {
    id: '06',
    domain: 'UI/UX DESIGN',
    title: 'Apex Design System Architecture & Figma Tokens',
    category: 'UI/UX Design',
    categoryLabel: 'DESIGN SYSTEM & TOKENS',
    description:
      'Unified design system and component architecture comprising 400+ interactive Figma components, WCAG AAA accessibility tokens, and live React storybook.',
    impact: '3x Design Velocity',
    tech: ['Figma', 'Design Tokens', 'Storybook', 'Tailwind'],
    image: '/portfolio/mockup-uiux-design.jpg',
  },
];

export default function PortfolioGrid({
  activeCategory = 'All Projects',
  setActiveCategory,
  categories = [
    'All Projects',
    'Web Apps',
    'Mobile Apps',
    'UI/UX Design',
    'AI & Automation',
  ],
}) {
  const [projects, setProjects] = useState(projectsData);

  useEffect(() => {
    let isMounted = true;
    async function loadProjects() {
      const apiData = await fetchPortfolio();
      if (isMounted && Array.isArray(apiData)) {
        const mapped = apiData.map((item, idx) => {
          const rawImg = item.image || '';
          const image = rawImg.startsWith('http') || rawImg.startsWith('/')
            ? rawImg
            : rawImg
              ? `http://127.0.0.1:8000/storage/${rawImg}`
              : '/portfolio/mockup-web-dev.jpg';
          return {
            id: item.code || String(idx + 1).padStart(2, '0'),
            domain: item.domain || 'DIGITAL ENGINEERING',
            title: item.title || 'Project',
            category: item.category || 'Web Apps',
            categoryLabel: item.domain || item.category || 'FEATURED PROJECT',
            description: item.description || '',
            impact: item.impact || 'High Impact',
            tech: Array.isArray(item.tech) ? item.tech : ['Next.js', 'React'],
            image,
          };
        });
        setProjects(mapped);
      }
    }
    loadProjects();
    return () => {
      isMounted = false;
    };
  }, []);

  const filteredProjects =
    activeCategory === 'All Projects'
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="projects-grid" className="relative w-full py-10 sm:py-14 lg:py-16 bg-[#FAFAFA] font-sans text-[#06182f] overflow-hidden select-none">
      
      {/* Background Soft Glows */}
      <div className="absolute inset-0 pointer-events-none select-none z-0">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[300px] bg-[#0066FF]/[0.03] rounded-full blur-[140px]" />
        <div className="absolute inset-0 bg-[radial-gradient(#06182F06_1px,transparent_1px)] [background-size:24px_24px] opacity-60" />
      </div>

      <div className="max-w-[1540px] w-full mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 relative z-10">
        
        {/* ========================================================================= */}
        {/* SECTION HEADER + FILTER BY DOMAIN PILLS (Tight Spacing)                   */}
        {/* ========================================================================= */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-8 sm:mb-10 pb-5 border-b border-slate-200/80">
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left mx-auto lg:mx-0">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#0066FF]/10 border border-[#0066FF]/25 text-[#0066FF] text-xs font-bold font-mono uppercase tracking-wider mb-2 shadow-2xs">
              <Layers className="w-3.5 h-3.5 text-[#0066FF]" />
              <span>CURATED CASE STUDIES</span>
            </div>
            <h2 className="font-heading font-black text-2xl sm:text-3xl lg:text-4xl text-[#06182f] tracking-tight">
              Selected Work & <span className="text-[#0066FF]">Featured Products</span>
            </h2>
            <div className="text-xs sm:text-sm font-medium text-[#64748B] max-w-lg mt-1 mx-auto lg:mx-0">
              Showing <span className="font-bold text-[#06182f] font-mono">{filteredProjects.length}</span> proven engineering solutions engineered with modern technology standards.
            </div>
          </div>

          {/* FILTER BY DOMAIN: Interactive Category Pills */}
          <div className="flex flex-col items-center lg:items-start gap-2 w-full lg:w-auto">
            <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#64748B]">
              FILTER BY DOMAIN:
            </div>
            <div className="flex flex-wrap gap-2 items-center justify-center lg:justify-start">
              {categories.map((cat) => {
                const isActive = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory?.(cat)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-all duration-300 border cursor-pointer select-none ${
                      isActive
                        ? 'bg-[#0066FF] text-white border-[#0066FF] shadow-[0_3px_12px_rgba(0,102,255,0.3)] scale-[1.02]'
                        : 'bg-white hover:bg-slate-50 text-[#06182f] border-slate-200 shadow-2xs'
                    }`}
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        isActive ? 'bg-white' : 'bg-[#0066FF]'
                      }`}
                    />
                    <span>{cat}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* PREMIUM LIGHT CARD GRID: CLEAN, WHITE, COMPACT SPACING                    */}
        {/* ========================================================================= */}
        <motion.div 
          layout 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7 items-stretch"
        >
          <AnimatePresence>
            {filteredProjects.map((project, idx) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 35, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ 
                  duration: 0.5, 
                  delay: (idx % 3) * 0.1,
                  ease: [0.22, 1, 0.36, 1] 
                }}
                className="group relative bg-white rounded-[20px] border border-slate-200/90 shadow-[0_4px_20px_rgba(6,24,47,0.04)] hover:shadow-[0_16px_36px_rgba(6,24,47,0.08)] hover:border-[#0066FF]/40 transition-all duration-300 flex flex-col justify-between overflow-hidden hover:-translate-y-1"
              >
                {/* Full-card Clickable Link Overlay */}
                <Link href="/contact" className="absolute inset-0 z-20" aria-label={`View ${project.title}`}>
                  <span className="sr-only">View Case Study</span>
                </Link>

                {/* Top Half: Device Mockup Image Preview */}
                <div>
                  <div className="relative w-full aspect-[16/10] overflow-hidden bg-slate-100">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover object-center group-hover:scale-105 transition-transform duration-600 ease-out select-none"
                    />

                    {/* Subtle Gradient Overlay for visual clarity */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-black/10 pointer-events-none" />

                    {/* Top Badge */}
                    <div className="absolute top-3 left-3 right-3 flex items-center justify-start z-10 pointer-events-none">
                      <span className="px-2.5 py-1 rounded-full bg-[#06182f]/80 backdrop-blur-md text-white text-[10px] font-mono font-bold tracking-wider uppercase shadow-xs">
                        {project.categoryLabel}
                      </span>
                    </div>
                  </div>

                  {/* Card Content Area */}
                  <div className="p-5 sm:p-6 pb-4">
                    {/* Domain Eyebrow */}
                    <div className="flex items-center gap-2 mb-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#0066FF]" />
                      <span className="text-[11px] font-mono font-bold text-[#0066FF] uppercase tracking-wider">
                        {project.domain}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="font-heading font-black text-lg sm:text-[19px] leading-snug text-[#06182f] tracking-tight group-hover:text-[#0066FF] transition-colors duration-300 mb-2.5 line-clamp-2">
                      {project.title}
                    </h3>

                    {/* Description */}
                    <p className="font-body text-[#64748B] text-xs sm:text-[13px] leading-relaxed line-clamp-2 font-normal">
                      {project.description}
                    </p>
                  </div>
                </div>

                {/* Bottom Bar: Tech Stack + Inquire Action */}
                <div className="px-5 sm:px-6 py-3.5 bg-slate-50/80 border-t border-slate-100 flex items-center justify-between gap-2 relative z-30">
                  <div className="flex flex-wrap gap-1.5 items-center">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2 py-0.5 rounded-md bg-white border border-slate-200/80 text-[10px] font-mono font-semibold text-[#64748B]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <span className="inline-flex items-center gap-1 text-xs font-bold text-[#06182f] group-hover:text-[#0066FF] transition-colors shrink-0">
                    <span>Explore</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}
