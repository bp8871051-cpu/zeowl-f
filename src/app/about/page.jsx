'use client';

import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import AboutHero from '@/components/about/AboutHero';
import WhoWeAre from '@/components/about/WhoWeAre';
import CoreValues from '@/components/about/CoreValues';
import TechnologyStack from '@/components/about/TechnologyStack';
import ProjectMindCTA from '@/components/about/ProjectMindCTA';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const sectionVariants = {
  hidden: { opacity: 0, y: 55, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function AboutPage() {
  useEffect(() => {
    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 200);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="w-full bg-white text-[#06182F] overflow-x-hidden min-h-screen">
      {/* 1. About Hero Section */}
      <AboutHero />

      {/* 2. Section 2: Who We Are */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.15 }}
        variants={sectionVariants}
      >
        <WhoWeAre />
      </motion.div>

      {/* 3. Section 3: Our Core Values */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.15 }}
        variants={sectionVariants}
      >
        <CoreValues />
      </motion.div>

      {/* 4. Section 4: Technologies We Work With */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.15 }}
        variants={sectionVariants}
      >
        <TechnologyStack />
      </motion.div>

      {/* 5. Section 5: Have a Project in Mind CTA */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.15 }}
        variants={sectionVariants}
      >
        <ProjectMindCTA />
      </motion.div>
    </div>
  );
}
