'use client';

import React from 'react';
import { motion } from 'framer-motion';
import ContactHero from '@/components/contact/ContactHero';
import ContactSection from '@/components/contact/ContactSection';
import ContactConnectSection from '@/components/contact/ContactConnectSection';
import ContactLocations from '@/components/contact/ContactLocations';
import ContactFAQ from '@/components/contact/ContactFAQ';
import ContactFinalCTA from '@/components/contact/ContactFinalCTA';

const sectionVariants = {
  hidden: { opacity: 0, y: 50, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function ContactPage() {
  return (
    <div className="w-full bg-white text-[#06182f] overflow-x-hidden min-h-screen">
      {/* 1. Video Hero Header */}
      <ContactHero />

      {/* 2. Main Hero Contact Form & Information Split */}
      <motion.div initial="hidden" whileInView="visible" viewport={{ once: false, amount: 0.12 }} variants={sectionVariants}>
        <ContactSection isTopSection={false} />
      </motion.div>

      {/* 3. Direct Channels (Email, Phone, WhatsApp, Meet) */}
      <motion.div initial="hidden" whileInView="visible" viewport={{ once: false, amount: 0.12 }} variants={sectionVariants}>
        <ContactConnectSection />
      </motion.div>

      {/* 4. Global Development Studios & Presence */}
      <motion.div initial="hidden" whileInView="visible" viewport={{ once: false, amount: 0.12 }} variants={sectionVariants}>
        <ContactLocations />
      </motion.div>

      {/* 5. Frequently Asked Questions (FAQ) Accordion */}
      <motion.div initial="hidden" whileInView="visible" viewport={{ once: false, amount: 0.12 }} variants={sectionVariants}>
        <ContactFAQ />
      </motion.div>

      {/* 6. Final Let's Build Something Great Wave CTA */}
      <motion.div initial="hidden" whileInView="visible" viewport={{ once: false, amount: 0.12 }} variants={sectionVariants}>
        <ContactFinalCTA />
      </motion.div>
    </div>
  );
}
