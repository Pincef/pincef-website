'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { ROLE_SELECTION_URL } from '../lib/routes';

// Each nav item points at a section id on the long landing page ("/").
const NAV_ITEMS = [
  { label: 'Platform', id: 'home' },
  { label: 'Features', id: 'features' },
  { label: 'Recruiters', id: 'recruiters' },
  { label: 'Candidates', id: 'candidates' },
  { label: 'Pricing', id: 'pricing' },
];

export default function Header() {
  const pathname = usePathname();
  const isHome = pathname === '/';
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState('home');

  // Scroll-spy: highlight the nav item for the section currently in view (home page only)
  useEffect(() => {
    if (!isHome) return;
    const elements = NAV_ITEMS.map((i) => document.getElementById(i.id)).filter(
      (el): el is HTMLElement => !!el
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isHome]);

  // On /privacy and /terms nothing in the nav is "active"
  const currentId = isHome ? activeId : '';
  const hrefFor = (id: string) => (id === 'home' ? '/' : `/#${id}`);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#e7e5e1] bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3 group">
          <Image src="/pincef-logo.png" height={40} width={50} alt="Pincef logo" />
          <span
            className="text-lg font-bold tracking-tight text-[#14141f]"
            style={{ fontFamily: 'var(--font-manrope)' }}
          >
            Pincef TalentBridge
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {NAV_ITEMS.map((item) => {
            const isActive = currentId === item.id;
            return (
              <Link
                key={item.id}
                href={hrefFor(item.id)}
                className={`relative py-2 text-sm font-medium transition-colors ${
                  isActive ? 'text-[#f2622a] font-semibold' : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute -bottom-[22px] left-0 right-0 h-[2.5px] rounded-full bg-[#f2622a]" />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Link
            href={ROLE_SELECTION_URL}
            className="rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-800 transition hover:bg-gray-50 hover:border-gray-300 shadow-xs"
          >
            Find Jobs
          </Link>
          <Link
            href={ROLE_SELECTION_URL}
            className="rounded-lg bg-[#f2622a] px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-[#d94f1c] active:scale-[0.98]"
          >
            Start Hiring
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-gray-200 text-gray-700 md:hidden hover:bg-gray-50"
          aria-expanded={mobileMenuOpen}
          aria-label="Toggle Navigation Menu"
        >
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d={mobileMenuOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'}
            />
          </svg>
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="border-b border-gray-200 bg-white px-4 py-5 shadow-lg md:hidden">
          <nav className="flex flex-col space-y-3" aria-label="Mobile">
            {NAV_ITEMS.map((item) => {
              const isActive = currentId === item.id;
              return (
                <Link
                  key={item.id}
                  href={hrefFor(item.id)}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-base font-medium transition ${
                    isActive
                      ? 'bg-orange-50 text-[#f2622a] font-semibold'
                      : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && <span className="h-2 w-2 rounded-full bg-[#f2622a]" />}
                </Link>
              );
            })}
          </nav>
          <div className="mt-5 flex flex-col gap-2.5 pt-4 border-t border-gray-100">
            <Link
              href={ROLE_SELECTION_URL}
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center rounded-lg border border-gray-200 bg-white py-2.5 text-sm font-medium text-gray-800 shadow-xs hover:bg-gray-50"
            >
              Find Jobs
            </Link>
            <Link
              href={ROLE_SELECTION_URL}
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center rounded-lg bg-[#f2622a] py-2.5 text-sm font-medium text-white shadow-sm hover:bg-[#d94f1c]"
            >
              Start Hiring
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
