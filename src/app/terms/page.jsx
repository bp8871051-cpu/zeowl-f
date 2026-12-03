import React from 'react';
import Link from 'next/link';
import { FileText, ArrowLeft } from 'lucide-react';

export const metadata = {
  title: 'Terms & Conditions | Ryviom IT Solutions',
  description: 'Review the terms and conditions for engaging services with Ryviom IT Solutions.',
};

export default function TermsPage() {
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
            <FileText className="w-6 h-6" />
          </div>
          <span className="text-xs uppercase tracking-widest font-bold text-[#0066FF]">
            Legal Agreement
          </span>
        </div>

        <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight mb-4 text-[#071A35]">
          Terms & <span className="text-[#0066FF]">Conditions</span>
        </h1>
        <p className="text-sm text-gray-400 mb-10">Last updated: November 2026</p>

        <div className="space-y-8 text-gray-600 leading-relaxed text-base">
          <section>
            <h2 className="text-xl font-bold text-[#071A35] mb-3">1. Agreement to Terms</h2>
            <p>
              By accessing our website or engaging Ryviom IT Solutions for web, software, design, or marketing solutions, you agree to be bound by these Terms and Conditions and all applicable laws and regulations.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-[#071A35] mb-3">2. Service Engagements & Deliverables</h2>
            <p>
              Project scopes, timelines, milestones, and deliverables are formally outlined in individual service level agreements or contracts executed prior to project kickoff. Ryviom IT Solutions commits to engineering deliverables aligned with industry best practices and mutually approved specifications.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-[#071A35] mb-3">3. Intellectual Property Ownership</h2>
            <p>
              Unless otherwise specified in a custom agreement, upon final payment receipt, all custom codebase assets, UI/UX designs, and bespoke deliverables created specifically for the client become the exclusive intellectual property of the client.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-[#071A35] mb-3">4. Limitation of Liability</h2>
            <p>
              Ryviom IT Solutions shall not be held liable for indirect, incidental, or consequential damages resulting from downtime, third-party hosting interruptions, or unauthorized modifications made by third parties outside our managed systems.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-[#071A35] mb-3">5. Inquiries & Legal Governance</h2>
            <p>
              For legal questions concerning these terms, write to{' '}
              <a href="mailto:info.ryviom@gmail.com" className="text-[#0066FF] font-semibold underline">
                info.ryviom@gmail.com
              </a>.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}

