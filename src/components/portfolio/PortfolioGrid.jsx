'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  Sparkles,
  Layers,
  TrendingUp,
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
    users: '15,000+ Active Users',
    tech: ['Next.js', 'React', 'Node.js', 'PostgreSQL', 'Tailwind CSS'],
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
    users: 'Sub-50ms Query Latency',
    tech: ['React', 'TypeScript', 'Redux Toolkit', 'Chart.js', 'Go'],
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
    users: '99.4% Extraction Acc',
    tech: ['Python', 'LangChain', 'FastAPI', 'OpenAI', 'Redis'],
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
    users: '85k+ Consultations',
    tech: ['Flutter', 'React Native', 'Firebase', 'WebRTC', 'FastAPI'],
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
    users: '99.99% Uptime',
    tech: ['Next.js', 'Shopify Plus', 'Stripe', 'GraphQL', 'Tailwind'],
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
    users: '12 Brands Unified',
    tech: ['Figma', 'Design Tokens', 'Storybook', 'WCAG AAA', 'Tailwind'],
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
  const filteredProjects =
    activeCategory === 'All Projects'
      ? projectsData
      : projectsData.filter((p) => p.category === activeCategory);

  return (
    <section id="projects-grid" className="relative w-full py-16 sm:py-20 lg:py-24 bg-white font-sans text-[#06182f] overflow-hidden">
      <div className="max-w-[1440px] w-[94%] sm:w-[92%] mx-auto relative z-10">
        {/* ========================================================================= */}
        {/* Section Header + FILTER BY DOMAIN PILLS                                   */}
        {/* ========================================================================= */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 pb-6 border-b border-[#06182f]/[0.08]">
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left mx-auto lg:mx-0">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#f57e20]/10 border border-[#f57e20]/25 text-[#f57e20] text-[11px] sm:text-xs font-bold font-mono uppercase tracking-wider mb-2.5">
              <Layers className="w-3.5 h-3.5" />
              <span>CURATED CASE STUDIES</span>
            </div>
            <h2 className="font-heading font-black text-2xl sm:text-3xl lg:text-4xl text-[#06182f] tracking-tight">
              Selected Work & <span className="text-[#f57e20]">Featured Products</span>
            </h2>
            <div className="text-xs sm:text-sm font-medium text-[#64748B] max-w-lg mt-2 mx-auto lg:mx-0">
              Showing <span className="font-bold text-[#06182f] font-mono">{filteredProjects.length}</span> proven engineering solutions engineered with modern technology standards.
            </div>
          </div>

          {/* FILTER BY DOMAIN: Interactive Category Pills */}
          <div className="flex flex-col items-center lg:items-start gap-2.5 w-full lg:w-auto">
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
                    className={`inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-1.5 rounded-full text-xs font-bold transition-all duration-300 border cursor-pointer select-none ${
                      isActive
                        ? 'bg-[#f57e20] text-white border-[#f57e20] shadow-[0_4px_16px_rgba(245,126,32,0.3)] scale-[1.02]'
                        : 'bg-white hover:bg-[#F8FAFC] text-[#06182f] border-[#06182f]/10 hover:border-[#f57e20]/50 shadow-xs'
                    }`}
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        isActive ? 'bg-white' : 'bg-[#f57e20]'
                      }`}
                    />
                    <span>{cat}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* 3-COLUMN RESPONSIVE BALANCED GRID (1 col mobile, 2 col tablet, 3 col desktop) */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 40, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="group relative bg-white rounded-[22px] border border-[#06182f]/[0.08] hover:border-[#f57e20]/50 shadow-[0_6px_25px_rgba(6,24,47,0.04)] hover:shadow-[0_16px_40px_rgba(6,24,47,0.1)] transition-all duration-400 overflow-hidden flex flex-col justify-between hover:-translate-y-1.5"
              >
                {/* Full-card Clickable Link Overlay */}
                <Link href="/contact" className="absolute inset-0 z-20" aria-label={`View ${project.title}`}>
                  <span className="sr-only">View Case Study</span>
                </Link>

                {/* Top Glowing Brand Accent Line */}
                <div className="absolute top-0 left-0 w-0 h-[2.5px] bg-gradient-to-r from-[#f57e20] via-[#FFA84A] to-[#f57e20] group-hover:w-full transition-all duration-400 ease-out z-30" />

                {/* Top Half: Device Mockup Preview Area */}
                <div>
                  <div className="relative w-full aspect-[16/10] overflow-hidden bg-[#06182f]">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover object-center group-hover:scale-105 transition-transform duration-600 ease-out select-none"
                    />

                    {/* Gradient Overlay for visual depth */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent pointer-events-none" />

                    {/* Top Badges */}
                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between z-10 pointer-events-none">
                      <span className="px-2.5 py-0.5 rounded-full bg-[#06182f]/85 backdrop-blur-md border border-white/20 text-white/95 text-[10px] font-mono font-bold tracking-wider uppercase shadow-xs">
                        {project.categoryLabel}
                      </span>

                      <div className="flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#f57e20] text-white text-[10px] font-mono font-bold shadow-[0_2px_10px_rgba(245,126,32,0.35)]">
                        <TrendingUp className="w-3 h-3" />
                        <span>{project.impact}</span>
                      </div>
                    </div>
                  </div>

                  {/* Notch / Pill Badge */}
                  <div className="relative -mt-4 ml-4 sm:ml-5 z-20 pointer-events-none">
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-white rounded-full shadow-[0_4px_16px_rgba(6,24,47,0.1)] border border-[#06182f]/[0.08]">
                      <span className="w-5 h-5 rounded-full bg-[#f57e20] text-white flex items-center justify-center text-[10px] font-mono font-black shadow-xs">
                        {project.id}
                      </span>
                      <span className="text-[11px] font-heading font-black tracking-wider text-[#f57e20] uppercase">
                        {project.domain}
                      </span>
                    </div>
                  </div>

                  {/* Card Title & Description */}
                  <div className="p-4 sm:p-5 pt-3">
                    <h3 className="font-heading font-bold text-lg sm:text-[19px] leading-snug text-[#06182f] tracking-tight group-hover:text-[#f57e20] transition-colors duration-300 mb-2 line-clamp-2">
                      {project.title}
                    </h3>
                    <p className="font-body text-[#64748B] text-xs sm:text-[13px] leading-relaxed line-clamp-3">
                      {project.description}
                    </p>
                  </div>
                </div>

                {/* Bottom: Tech Stack Badges + Action Button */}
                <div className="p-4 sm:p-5 pt-3 border-t border-[#06182f]/[0.06] flex items-center justify-between gap-2 relative z-30">
                  <div className="flex flex-wrap gap-1 items-center">
                    {project.tech.slice(0, 3).map((t) => (
                      <span
                        key={t}
                        className="px-2 py-0.5 rounded bg-[#06182f]/[0.04] border border-[#06182f]/[0.06] text-[10px] font-mono font-medium text-[#06182f]/80"
                      >
                        {t}
                      </span>
                    ))}
                    {project.tech.length > 3 && (
                      <span className="text-[10px] font-mono text-[#64748B] font-semibold pl-1">
                        +{project.tech.length - 3}
                      </span>
                    )}
                  </div>

                  <span className="inline-flex items-center gap-1 text-xs font-bold text-[#06182f] group-hover:text-[#f57e20] transition-colors shrink-0">
                    <span>Inquire</span>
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
