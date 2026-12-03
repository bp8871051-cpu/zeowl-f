'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import PortfolioHero from '@/components/portfolio/PortfolioHero';
import PortfolioGrid from '@/components/portfolio/PortfolioGrid';
import PortfolioCTA from '@/components/portfolio/PortfolioCTA';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const sectionVariants = {
  hidden: { opacity: 0, y: 50, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
  },
};

const categories = [
  'All Projects',
  'Web Apps',
  'Mobile Apps',
  'UI/UX Design',
  'AI & Automation',
];

export default function PortfolioPage() {
  const [activeCategory, setActiveCategory] = useState('All Projects');

  useEffect(() => {
    const refreshTimer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 200);

    return () => clearTimeout(refreshTimer);
  }, []);

  return (
    <div className="w-full bg-white text-[#06182f] overflow-x-hidden min-h-screen">
      {/* 1. Our Work Hero */}
      <PortfolioHero />

      {/* 2. Interactive Curated Case Studies Grid */}
      <motion.div initial="hidden" whileInView="visible" viewport={{ once: false, amount: 0.1 }} variants={sectionVariants}>
        <PortfolioGrid
          activeCategory={activeCategory}
          setActiveCategory={setActiveCategory}
          categories={categories}
        />
      </motion.div>

      {/* 3. Let's Build Together Conversion CTA */}
      <motion.div initial="hidden" whileInView="visible" viewport={{ once: false, amount: 0.12 }} variants={sectionVariants}>
        <PortfolioCTA />
      </motion.div>
    </div>
  );
}
