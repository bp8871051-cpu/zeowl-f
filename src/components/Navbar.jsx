"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Services', href: '/services' },
  { name: 'Portfolio', href: '/portfolio' },
  { name: 'Testimonials', href: '/testimonials' },
  { name: 'Our Process', href: '/process' },
  { name: 'Blog', href: '/blog' },
  { name: 'Contact', href: '/contact' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ease-in-out ${
          scrolled
            ? 'py-2 px-3 sm:px-4 md:py-3 md:px-[max(1rem,calc((100%-1360px)/2))] bg-transparent'
            : 'py-4 px-6 md:px-12 lg:px-16 bg-white/95 backdrop-blur-md border-b border-[#071A2F]/5'
        }`}
      >
        <nav
          className={`relative w-full flex items-center justify-between transition-all duration-500 ease-in-out ${
            scrolled
              ? 'px-4 sm:px-6 md:px-8 py-2.5 sm:py-3 bg-white/70 backdrop-blur-2xl rounded-full shadow-[0_16px_45px_rgba(7,26,47,0.10)] border border-white/60 ring-1 ring-black/[0.04]'
              : 'px-0 py-0 bg-transparent shadow-none border-none ring-0'
          }`}
        >
          {/* Left: Logo with proper scale */}
          <Link href="/" className="flex items-center shrink-0 group z-10">
            <img
              src="/logo/ryviom-logo.png"
              alt="Ryviom IT Solutions Logo"
              className="h-10 sm:h-11 md:h-12 lg:h-[48px] xl:h-[50px] w-auto object-contain transition-transform duration-300 group-hover:scale-[1.02]"
            />
          </Link>

          {/* Center: Desktop Links (Exactly Centered in the Navbar) */}
          <div className="hidden lg:flex items-center justify-center absolute left-1/2 -translate-x-1/2 gap-6 xl:gap-8 text-[15px] xl:text-[16px] font-semibold text-[#071A2F]/85 whitespace-nowrap">
            {navLinks.map((link) => {
              const isActive =
                pathname === link.href ||
                (link.href !== '/' && pathname.startsWith(link.href));

              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => {
                    if (window.lenis) {
                      window.lenis.scrollTo(0, { immediate: true });
                    }
                  }}
                  className={`transition-all duration-300 relative py-1 group tracking-[-0.01em] hover:-translate-y-0.5 ${
                    isActive ? 'text-[#0066FF]' : 'hover:text-[#0066FF]'
                  }`}
                >
                  <span>{link.name}</span>
                  <span
                    className={`absolute bottom-0 left-0 h-[2.5px] bg-[#0066FF] transition-all duration-300 rounded-full ${
                      isActive ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
                  />
                </Link>
              );
            })}
          </div>

          {/* Right side spacer to balance layout on desktop, and hamburger on mobile */}
          <div className="flex items-center shrink-0 z-10">
            {/* Mobile Hamburger / Cross Toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden relative flex items-center justify-center w-11 h-11 rounded-full text-[#071A2F] bg-white/50 backdrop-blur-md border border-white/60 hover:bg-white/80 active:scale-95 transition-all duration-200 focus:outline-none cursor-pointer shadow-xs"
            >
              <AnimatePresence mode="wait" initial={false}>
                {mobileMenuOpen ? (
                  <motion.div
                    key="close-icon"
                    initial={{ rotate: -90, opacity: 0, scale: 0.8 }}
                    animate={{ rotate: 0, opacity: 1, scale: 1 }}
                    exit={{ rotate: 90, opacity: 0, scale: 0.8 }}
                    transition={{ duration: 0.2 }}
                    className="flex items-center justify-center"
                  >
                    <X className="w-6 h-6 text-[#071A2F] stroke-[2.5]" />
                  </motion.div>
                ) : (
                  <motion.div
                    key="menu-icon"
                    initial={{ rotate: 90, opacity: 0, scale: 0.8 }}
                    animate={{ rotate: 0, opacity: 1, scale: 1 }}
                    exit={{ rotate: -90, opacity: 0, scale: 0.8 }}
                    transition={{ duration: 0.2 }}
                    className="flex items-center justify-center"
                  >
                    <Menu className="w-6 h-6 text-[#071A2F] stroke-[2.2]" />
                  </motion.div>
                )}
              </AnimatePresence>
            </button>
          </div>
        </nav>

        {/* Backdrop overlay for mobile drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 lg:hidden"
              aria-hidden="true"
            />
          )}
        </AnimatePresence>

        {/* Mobile Drawer Navigation with Glassy look */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-50 lg:hidden mt-2 mx-3 p-4 sm:p-5 bg-white/80 backdrop-blur-2xl border border-white/70 rounded-2xl shadow-[0_20px_50px_rgba(7,26,47,0.14)] flex flex-col gap-1.5"
            >
              {navLinks.map((link, idx) => {
                const isActive =
                  pathname === link.href ||
                  (link.href !== '/' && pathname.startsWith(link.href));

                return (
                  <motion.div
                    key={link.name}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.03, duration: 0.2 }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => {
                        setMobileMenuOpen(false);
                        if (window.lenis) {
                          window.lenis.scrollTo(0, { immediate: true });
                        }
                      }}
                      className={`px-4 py-2.5 text-base font-semibold rounded-xl transition-all flex items-center justify-between ${
                        isActive
                          ? 'text-[#0066FF] bg-[#0066FF]/10 font-bold'
                          : 'text-[#071A2F]/85 hover:text-[#0066FF] hover:bg-white/60'
                      }`}
                    >
                      <span>{link.name}</span>
                      <span className="text-xs text-[#0066FF] font-bold">→</span>
                    </Link>
                  </motion.div>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
    </>
  );
}
