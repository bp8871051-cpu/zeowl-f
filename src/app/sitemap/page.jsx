import React from 'react';
import Link from 'next/link';
import { Map, ArrowLeft, ExternalLink } from 'lucide-react';

export const metadata = {
  title: 'Sitemap | Zeowl Infotech',
  description: 'Complete directory of all pages, services, and resources on Zeowl Infotech.',
};

const pagesList = [
  { name: 'Home', href: '/' },
  { name: 'About Us', href: '/about' },
  { name: 'Services Overview', href: '/services' },
  { name: 'Portfolio / Projects', href: '/portfolio' },
  { name: 'Client Testimonials', href: '/testimonials' },
  { name: 'Our Process', href: '/process' },
  { name: 'Tech Insights & Blog', href: '/blog' },
  { name: 'Contact Us', href: '/contact' },
  { name: 'Privacy Policy', href: '/privacy' },
  { name: 'Terms & Conditions', href: '/terms' },
];

const servicePages = [
  { name: 'Web Development', href: '/services/web-development' },
  { name: 'UI/UX & Graphic Design', href: '/services/ui-ux-design' },
  { name: 'Software Development', href: '/services/software-development' },
  { name: 'Digital Marketing', href: '/services/digital-marketing' },
  { name: 'Mobile App Development', href: '/services/app-development' },
  { name: 'Social Media Marketing', href: '/services/social-media-marketing' },
  { name: 'Video Editing & Production', href: '/services/video-editing' },
  { name: 'AI Automation & Agents', href: '/services/ai-automation' },
  { name: 'Brand Identity & Strategy', href: '/services/branding' },
  { name: 'Influencer Marketing', href: '/services/influencer-marketing' },
];

export default function SitemapPage() {
  return (
    <main className="min-h-screen bg-[#F8FAFC] text-[#071A35] pt-32 pb-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto bg-white rounded-3xl p-8 sm:p-12 md:p-16 shadow-xl border border-gray-100">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#FF7A18] hover:text-[#e06912] mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Home
        </Link>

        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-[#FF7A18]/10 text-[#FF7A18] flex items-center justify-center">
            <Map className="w-6 h-6" />
          </div>
          <span className="text-xs uppercase tracking-widest font-bold text-[#FF7A18]">
            Directory
          </span>
        </div>

        <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight mb-4 text-[#071A35]">
          Website <span className="text-[#FF7A18]">Sitemap</span>
        </h1>
        <p className="text-gray-500 mb-10">
          Browse all sections and available dedicated service pages on the Zeowl platform.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Main Pages */}
          <div className="p-6 rounded-2xl bg-gray-50 border border-gray-100">
            <h2 className="text-lg font-bold text-[#071A35] mb-4 pb-2 border-b border-gray-200">
              Core Pages
            </h2>
            <ul className="space-y-3">
              {pagesList.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="flex items-center justify-between text-sm text-gray-700 hover:text-[#FF7A18] font-medium transition-colors group"
                  >
                    <span>{item.name}</span>
                    <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity text-[#FF7A18]" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Service Pages */}
          <div className="p-6 rounded-2xl bg-gray-50 border border-gray-100">
            <h2 className="text-lg font-bold text-[#071A35] mb-4 pb-2 border-b border-gray-200">
              Specialized Services
            </h2>
            <ul className="space-y-3">
              {servicePages.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="flex items-center justify-between text-sm text-gray-700 hover:text-[#FF7A18] font-medium transition-colors group"
                  >
                    <span>{item.name}</span>
                    <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity text-[#FF7A18]" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </main>
  );
}

