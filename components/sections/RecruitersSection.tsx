import React from 'react';
import Link from 'next/link';
import ImagePlaceholder from '../ImagePlaceholder';
import { ROLE_SELECTION_URL } from '../../lib/routes';

const ICON_BOX =
  'flex h-11 w-11 items-center justify-center rounded-xl bg-purple-50 text-purple-700 border border-purple-100';
const CARD =
  'flex flex-col justify-between rounded-2xl border border-gray-200/90 bg-white p-6 sm:p-8 shadow-xs hover:shadow-md transition';
const H3 = 'mt-5 text-xl font-bold text-gray-900';
const P = 'mt-2 text-xs sm:text-sm leading-relaxed text-gray-600';
const manrope = { fontFamily: 'var(--font-manrope)' };

export default function RecruitersSection() {
  return (
    <div id="recruiters" className="scroll-mt-20 bg-white text-[#14141f]">
      <div>
        {/* HERO */}
        <section className="relative overflow-hidden bg-grid-light pt-12 pb-16 sm:pt-20 sm:pb-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
              <div>
                <h2
                  className="text-4xl font-extrabold tracking-tight text-gray-950 sm:text-5xl lg:text-6xl leading-[1.15]"
                  style={manrope}
                >
                  Scale Your Team with <span className="text-[#f2622a]">Precision</span>.
                </h2>
                <p className="mt-6 text-sm sm:text-base leading-relaxed text-gray-600 max-w-lg">
                  Hire smarter with automation. Screen CVs, identify qualified candidates, and build diverse teams faster than ever.
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <Link
                    href={ROLE_SELECTION_URL}
                    className="rounded-lg bg-[#f2622a] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#d94f1c] active:scale-[0.98]"
                  >
                    Start Hiring Now
                  </Link>
                  <Link
                    href="#contact"
                    className="rounded-lg border border-gray-200 bg-white px-6 py-3 text-sm font-semibold text-gray-800 shadow-xs transition hover:bg-gray-50 hover:border-gray-300 active:scale-[0.98]"
                  >
                    Book a Demo
                  </Link>
                </div>
              </div>

              <div className="relative">
                <div className="relative rounded-2xl p-1 bg-gradient-to-b from-gray-200 to-gray-300/40 shadow-xl">
                  <ImagePlaceholder
                    label="Recruiting Team Collaboration"
                    description="Hiring leaders and HR professionals reviewing candidate shortlist data together"
                    aspectRatio="aspect-[4/3]"
                    className="rounded-xl shadow-inner min-h-[280px] sm:min-h-[360px]"
                    imageUrl="/recruiters1.png"
                  >
                    <div className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 flex items-center gap-3 rounded-xl border border-gray-100 bg-white/95 px-4 py-2.5 shadow-lg backdrop-blur-sm sm:px-5 sm:py-3">
                      <div className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-purple-50 text-purple-600 border border-purple-200">
                        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <circle cx="12" cy="12" r="10" />
                          <polyline points="12 6 12 12 16 14" />
                        </svg>
                      </div>
                      <div className="text-left">
                        <p className="text-xs font-medium text-gray-500">Time to Hire</p>
                        <p className="text-base sm:text-lg font-bold text-[#f2622a] leading-none mt-0.5">Example: −40%</p>
                      </div>
                    </div>
                  </ImagePlaceholder>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* INTELLIGENT SOURCING */}
        <section id="sourcing" className="scroll-mt-20 py-16 sm:py-24 bg-white border-t border-gray-100">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
            <h3 className="text-3xl font-extrabold tracking-tight sm:text-4xl text-gray-950" style={manrope}>
              Intelligent Sourcing
            </h3>
            <p className="mx-auto mt-4 max-w-xl text-sm sm:text-base leading-relaxed text-gray-600">
              Automate the heavy lifting and focus on what matters most: connecting with top talent.
            </p>

            <div className="mt-12 grid gap-8 md:grid-cols-2 text-left">
              {/* Job description generation */}
              <div className={CARD}>
                <div>
                  <div className={ICON_BOX}>
                    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                      <polyline points="14 2 14 8 20 8" />
                      <line x1="16" y1="13" x2="8" y2="13" />
                      <line x1="16" y1="17" x2="8" y2="17" />
                      <polyline points="10 9 9 9 8 9" />
                    </svg>
                  </div>
                  <h4 className={H3} style={manrope}>Job description generation</h4>
                  <p className={P}>
                    Generate a polished job description tailored to your role, then edit and publish in seconds.
                  </p>
                </div>
                <div className="mt-6 overflow-hidden rounded-xl border border-gray-200">
                  <ImagePlaceholder
                    label="Job Description Studio"
                    description="Recruiter managing dynamic talent attributes in holographic studio"
                    aspectRatio="aspect-[16/7]"
                    className="min-h-[140px]"
                    imageUrl="/recruiters2.png"
                  />
                </div>
              </div>

              {/* Hiring pipeline */}
              <div className={CARD}>
                <div>
                  <div className={ICON_BOX}>
                    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polygon points="12 2 2 7 12 12 22 7 12 2" />
                      <polyline points="2 17 12 22 22 17" />
                      <polyline points="2 12 12 17 22 12" />
                    </svg>
                  </div>
                  <h4 className={H3} style={manrope}>Hiring pipeline</h4>
                  <p className={P}>Choose a hiring flow that works for your organisation and define every stage.</p>
                </div>
                <div className="mt-6 space-y-3.5 rounded-xl bg-gray-50/80 p-5 border border-gray-100">
                  {[
                    ['1', 'bg-orange-100 text-[#f2622a]', 'Standard:', 'Skip interviews and hire from the top five ranked candidates.'],
                    ['2', 'bg-purple-100 text-purple-700', 'Premium:', 'Send assessments to the top ten, then interview candidates who score above 90%.'],
                    ['3', 'bg-blue-100 text-blue-700', 'Custom:', 'Build your own process with two or three assessments and interviews.'],
                  ].map(([n, cls, label, text]) => (
                    <div key={n} className="flex items-start gap-3">
                      <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${cls}`}>
                        {n}
                      </span>
                      <p className="text-xs sm:text-sm text-gray-700 leading-snug">
                        <span className="font-bold text-gray-900">{label}</span> {text}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Interviews scheduling */}
              <div className={CARD}>
                <div>
                  <div className={ICON_BOX}>
                    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
                      <line x1="16" y1="2" x2="16" y2="6" />
                      <line x1="8" y1="2" x2="8" y2="6" />
                      <line x1="3" y1="10" x2="21" y2="10" />
                    </svg>
                  </div>
                  <h4 className={H3} style={manrope}>Interview Scheduling</h4>
                  <p className={P}>
                    Coordinate and book interviews through the in-app interview platform, send invitations by email, then sync interview details with Google Calendar, Outlook, or Zoom.
                  </p>
                </div>
                <div className="mt-6 flex items-center gap-2 rounded-lg bg-emerald-50 px-3.5 py-2.5 text-xs text-emerald-800 border border-emerald-100">
                  <svg className="h-4 w-4 shrink-0 text-emerald-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span>In-app interview platform, then Google Calendar, Outlook &amp; Zoom sync</span>
                </div>
              </div>

              {/* Team collaboration */}
              <div className={CARD}>
                <div>
                  <div className={ICON_BOX}>
                    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                      <circle cx="9" cy="7" r="4" />
                      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                    </svg>
                  </div>
                  <h4 className={H3} style={manrope}>Seamless team collaboration</h4>
                  <p className={P}>
                    Share candidate profiles, leave synchronized notes, and manage interview stages with granular access controls designed for enterprise HR teams.
                  </p>
                </div>
                <div className="mt-6 flex items-center gap-2 rounded-lg bg-purple-50 px-3.5 py-2.5 text-xs text-purple-800 border border-purple-100">
                  <svg className="h-4 w-4 shrink-0 text-purple-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                  <span>Role-based permissions for hiring teams</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
