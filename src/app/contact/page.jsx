'use client';

import React from 'react';
import ContactSection from '@/components/contact/ContactSection';
import ContactConnectSection from '@/components/contact/ContactConnectSection';
import ContactLocations from '@/components/contact/ContactLocations';
import ContactFAQ from '@/components/contact/ContactFAQ';
import ContactFinalCTA from '@/components/contact/ContactFinalCTA';

export default function ContactPage() {
  return (
    <div className="w-full bg-white text-[#06182f] overflow-x-hidden min-h-screen">
      {/* 1. Main Hero Contact Form & Information Split */}
      <ContactSection />

      {/* 2. Direct Channels (Email, Phone, WhatsApp, Meet) */}
      <ContactConnectSection />

      {/* 3. Global Development Studios & Presence */}
      <ContactLocations />

      {/* 4. Frequently Asked Questions (FAQ) Accordion */}
      <ContactFAQ />

      {/* 5. Final Let's Build Something Great Wave CTA */}
      <ContactFinalCTA />
    </div>
  );
}
