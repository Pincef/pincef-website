import React from 'react';
import Link from 'next/link';

/**
 * Stand-in for the existing "Platform" (/) page hero.
 * Replace the body with your current home page content if it differs.
 */
export default function HomeSection() {
  return (
    <div id="home" className="scroll-mt-20 bg-white text-[#14141f]">
      <section className="relative overflow-hidden bg-grid-light pt-14 pb-16 sm:pt-24 sm:pb-28">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h1
            className="text-4xl font-extrabold tracking-tight text-gray-950 sm:text-5xl lg:text-6xl leading-[1.15]"
            style={{ fontFamily: 'var(--font-manrope)' }}
          >
            Precision in <span className="text-[#f2622a]">Recruitment</span>.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-sm sm:text-base leading-relaxed text-gray-600">
            One platform that connects employers and candidates through intelligent automation, structured evaluation, and human-led decisions.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="#recruiters"
              className="rounded-lg bg-[#f2622a] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#d94f1c] active:scale-[0.98]"
            >
              Start Hiring
            </Link>
            <Link
              href="#candidates"
              className="rounded-lg border border-gray-200 bg-white px-6 py-3 text-sm font-semibold text-gray-800 shadow-xs transition hover:bg-gray-50 hover:border-gray-300 active:scale-[0.98]"
            >
              Find Jobs
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
