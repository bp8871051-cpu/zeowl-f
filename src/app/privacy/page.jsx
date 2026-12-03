import React from 'react';
import Link from 'next/link';
import { ShieldCheck, ArrowLeft } from 'lucide-react';

export const metadata = {
  title: 'Privacy Policy | Ryviom IT Solutions',
  description: 'Learn how Ryviom IT Solutions collects, protects, and handles your personal information.',
};

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-[#F8FAFC] text-[#071A35] pt-32 pb-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto bg-white rounded-3xl p-8 sm:p-12 md:p-16 shadow-xl border border-gray-100">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#0066FF] hover:text-[#0052CC] mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Home
        </Link>

        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-[#0066FF]/10 text-[#0066FF] flex items-center justify-center">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <span className="text-xs uppercase tracking-widest font-bold text-[#0066FF]">
            Legal Document
          </span>
        </div>

        <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight mb-4 text-[#071A35]">
          Privacy <span className="text-[#0066FF]">Policy</span>
        </h1>
        <p className="text-sm text-gray-400 mb-10">Last updated: November 2026</p>

        <div className="space-y-8 text-gray-600 leading-relaxed text-base">
          <section>
            <h2 className="text-xl font-bold text-[#071A35] mb-3">1. Information We Collect</h2>
            <p>
              At Ryviom IT Solutions, we respect your privacy. We collect information you provide directly to us when contacting us, requesting a consultation, submitting inquiry forms, or interacting with our digital services. This may include your name, email address, phone number, company name, and project specifications.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-[#071A35] mb-3">2. How We Use Your Information</h2>
            <p>
              We utilize the collected information to deliver our web, mobile, AI, and software engineering services, respond to project inquiries, provide technical support, send updates, and improve overall user experience across our digital touchpoints.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-[#071A35] mb-3">3. Data Security & Confidentiality</h2>
            <p>
              We prioritize the protection of your intellectual property and confidential business records. Industry-standard encryption, strict access controls, and non-disclosure practices safeguard your personal and enterprise data against unauthorized access or breaches.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-[#071A35] mb-3">4. Third-Party Sharing</h2>
            <p>
              Ryviom IT Solutions does not sell, rent, or trade your personal information to third parties. Data is shared exclusively with authorized service providers and cloud partners strictly required to deliver contracted software services under strict confidentiality agreements.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-[#071A35] mb-3">5. Contact Us</h2>
            <p>
              If you have any questions or concerns regarding this Privacy Policy, please reach out to our team at{' '}
              <a href="mailto:info.ryviom@gmail.com" className="text-[#0066FF] font-semibold underline">
                info.ryviom@gmail.com
              </a>{' '}
              or call{' '}
              <a href="tel:+916352524266" className="text-[#0066FF] font-semibold">
                +91 63525 24266
              </a>.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}

