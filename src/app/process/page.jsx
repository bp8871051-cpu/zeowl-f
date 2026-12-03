'use client';

import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import ProcessHeroSection from '@/components/process/ProcessHeroSection';
import OurJourneySection from '@/components/process/OurJourneySection';
import GrowthCTASection from '@/components/services/GrowthCTASection';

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

export default function ProcessPage() {
  useEffect(() => {
    const refreshTimer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 300);

    return () => clearTimeout(refreshTimer);
  }, []);

  return (
    <div className="w-full bg-white text-[#06182F] overflow-x-hidden min-h-screen">
      {/* 1. Process Hero Section */}
      <ProcessHeroSection />

      {/* 2. Our Journey Section */}
      <motion.div initial="hidden" whileInView="visible" viewport={{ once: false, amount: 0.1 }} variants={sectionVariants}>
        <OurJourneySection />
      </motion.div>

      {/* 3. Let's Build Something Great CTA */}
      <motion.div initial="hidden" whileInView="visible" viewport={{ once: false, amount: 0.12 }} variants={sectionVariants}>
        <GrowthCTASection />
      </motion.div>
    </div>
  );
}
