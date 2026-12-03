'use client';

import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import ServicesShowcaseSection from '@/components/services/ServicesShowcaseSection';
import ServicesIntro from '@/components/services/ServicesIntro';
import ServicesGrid from '@/components/services/ServicesGrid';
import ProcessSection from '@/components/services/ProcessSection';
import IndustriesIntroSection from '@/components/services/IndustriesIntroSection';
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

export default function ServicesPage() {
  useEffect(() => {
    const refreshTimer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 200);

    return () => clearTimeout(refreshTimer);
  }, []);

  return (
    <div className="w-full bg-[#F6F7F9] text-[#10243E] overflow-x-hidden min-h-screen">
      {/* 1. Custom 3D Services Showcase Hero */}
      <ServicesShowcaseSection />

      {/* 2. Services Intro */}
      <motion.div initial="hidden" whileInView="visible" viewport={{ once: false, amount: 0.12 }} variants={sectionVariants}>
        <ServicesIntro />
      </motion.div>

      {/* 3. Our Complete Portfolio */}
      <motion.div initial="hidden" whileInView="visible" viewport={{ once: false, amount: 0.1 }} variants={sectionVariants}>
        <ServicesGrid />
      </motion.div>

      {/* 4. From Strategy to Success - Process Section */}
      <motion.div initial="hidden" whileInView="visible" viewport={{ once: false, amount: 0.12 }} variants={sectionVariants}>
        <ProcessSection />
      </motion.div>

      {/* 5. Industries & Businesses We Work With */}
      <motion.div initial="hidden" whileInView="visible" viewport={{ once: false, amount: 0.12 }} variants={sectionVariants}>
        <IndustriesIntroSection />
      </motion.div>

      {/* 6. Grow Your Business Together - Premium CTA Section */}
      <motion.div initial="hidden" whileInView="visible" viewport={{ once: false, amount: 0.12 }} variants={sectionVariants}>
        <GrowthCTASection />
      </motion.div>
    </div>
  );
}
