'use client';

import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import TestimonialsHero from '@/components/testimonials/TestimonialsHero';
import TrustedLogosSection from '@/components/testimonials/TrustedLogosSection';
import TestimonialsGrid from '@/components/testimonials/TestimonialsGrid';
import TestimonialsCTA from '@/components/testimonials/TestimonialsCTA';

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

export default function TestimonialsPage() {
  useEffect(() => {
    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <main className="w-full bg-white text-[#0A1C30] overflow-x-hidden min-h-screen">
      {/* 1. Client Testimonials Hero */}
      <TestimonialsHero />

      {/* 2. Trusted by Businesses Worldwide Logo Strip */}
      <motion.div initial="hidden" whileInView="visible" viewport={{ once: false, amount: 0.12 }} variants={sectionVariants}>
        <TrustedLogosSection />
      </motion.div>

      {/* 3. Client Feedback 3-Card Grid / Interactive Carousel */}
      <motion.div initial="hidden" whileInView="visible" viewport={{ once: false, amount: 0.12 }} variants={sectionVariants}>
        <TestimonialsGrid />
      </motion.div>

      {/* 4. Bottom Let's Build Something Great Wave CTA */}
      <motion.div initial="hidden" whileInView="visible" viewport={{ once: false, amount: 0.12 }} variants={sectionVariants}>
        <TestimonialsCTA />
      </motion.div>
    </main>
  );
}
