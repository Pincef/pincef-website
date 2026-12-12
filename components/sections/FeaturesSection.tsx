import React from 'react';
import ImagePlaceholder from '../ImagePlaceholder';

export default function FeaturesSection() {
  return (
    <div id="features" className="scroll-mt-20 bg-white text-[#14141f]">
      <div>
        {/* HERO */}
        <section className="relative overflow-hidden bg-grid-light pt-14 pb-16 sm:pt-20 sm:pb-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
            <h2
              className="text-4xl font-extrabold tracking-tight text-gray-950 sm:text-5xl lg:text-6xl leading-[1.15]"
              style={{ fontFamily: 'var(--font-manrope)' }}
            >
              The <span className="text-[#f2622a]">Intelligence</span> Behind Every Match.
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-sm sm:text-base leading-relaxed text-gray-600">
              Advanced algorithms designed to reduce friction and help limit bias in your hiring process.
            </p>

            <div className="relative mx-auto mt-12 max-w-4xl sm:mt-16">
              <div className="relative rounded-2xl p-1 bg-gradient-to-b from-gray-200 to-gray-300/40 shadow-xl">
                <ImagePlaceholder
                  label="Recruitment engine matching diagram"
                  description="Illustration of candidate profiles connected to example role matches"
                  aspectRatio="aspect-[4/3] sm:aspect-[16/9]"
                  className="rounded-xl shadow-inner"
                  imageUrl="/recruitment-engine.svg"
                />
              </div>
            </div>
          </div>
        </section>

        {/* COMING NEXT */}
        <section className="py-16 sm:py-24 bg-white border-t border-gray-100">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-4 py-1 text-xs font-semibold uppercase tracking-wider text-[#f2622a]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#f2622a]" />
              Coming Next
            </div>

            <h3
              className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl text-gray-950"
              style={{ fontFamily: 'var(--font-manrope)' }}
            >
              We&apos;re Just Getting Started.
            </h3>
            <p className="mx-auto mt-3 max-w-xl text-sm sm:text-base leading-relaxed text-gray-600">
              Future enhancements will make the platform even more intelligent.
            </p>

            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 text-left">
              {ROADMAP.map((item) => (
                <div
                  key={item.title}
                  className="flex flex-col justify-between rounded-2xl border border-gray-200/90 bg-white p-6 shadow-xs transition hover:shadow-md hover:border-gray-300"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-50 text-[#f2622a] border border-orange-100">
                        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          {item.icon}
                        </svg>
                      </div>
                      <span className={`rounded-full border px-3 py-1 text-[11px] font-semibold ${item.badgeClass}`}>
                        {item.badge}
                      </span>
                    </div>
                    <h4
                      className="mt-5 text-base font-bold text-gray-900"
                      style={{ fontFamily: 'var(--font-manrope)' }}
                    >
                      {item.title}
                    </h4>
                    <p className="mt-2 text-xs sm:text-sm leading-relaxed text-gray-600">{item.body}</p>
                  </div>

                  <div className="mt-8 flex items-center gap-2 border-t border-gray-100 pt-4 text-xs text-gray-400">
                    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      {item.footIcon}
                    </svg>
                    <span>{item.footer}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

const ROADMAP = [
  {
    title: 'Team Invites',
    body: 'Invite teammates to collaborate on open roles, review candidate profiles, and keep hiring activity coordinated in one place.',
    badge: 'Planned',
    badgeClass: 'bg-blue-50 border-blue-200 text-blue-700',
    footer: 'Recruiter collaboration',
    icon: (
      <>
        <path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <circle cx="10" cy="7" r="4" />
        <path d="M20 8v6m3-3h-6" />
      </>
    ),
    footIcon: (
      <>
        <path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <circle cx="10" cy="7" r="4" />
        <path d="M20 8v6m3-3h-6" />
      </>
    ),
  },
  {
    title: 'Bias Detection',
    body: 'Identify potential bias in recruitment evaluations and encourage fairer decision-making.',
    badge: 'Planned',
    badgeClass: 'bg-blue-50 border-blue-200 text-blue-700',
    footer: 'Responsible Intelligence Standard',
    icon: (
      <>
        <path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z" />
        <path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z" />
        <path d="M7 21h10" />
        <path d="M12 3v18" />
        <path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2" />
      </>
    ),
    footIcon: <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />,
  },
  {
    title: 'Predictive Hiring Analytics',
    body: 'Use recruitment data to uncover trends and provide deeper hiring insights.',
    badge: 'In Research',
    badgeClass: 'bg-purple-50 border-purple-200 text-purple-700',
    footer: 'Retention & Velocity',
    icon: (
      <>
        <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
        <polyline points="17 6 23 6 23 12" />
      </>
    ),
    footIcon: (
      <>
        <line x1="18" y1="20" x2="18" y2="10" />
        <line x1="12" y1="20" x2="12" y2="4" />
        <line x1="6" y1="20" x2="6" y2="14" />
      </>
    ),
  },
  {
    title: 'More Integrations',
    body: 'Connect recruitment workflows with other HR and business systems (ATS, HRIS, Slack, calendars).',
    badge: 'Beta Soon',
    badgeClass: 'bg-amber-50 border-amber-200 text-amber-700',
    footer: 'ATS, HRIS and calendar tools',
    icon: (
      <>
        <circle cx="18" cy="5" r="3" />
        <circle cx="6" cy="12" r="3" />
        <circle cx="18" cy="19" r="3" />
        <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
        <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
      </>
    ),
    footIcon: (
      <>
        <polyline points="17 1 21 5 17 9" />
        <path d="M3 11V9a4 4 0 0 1 4-4h14" />
        <polyline points="7 23 3 19 7 15" />
        <path d="M21 13v2a4 4 0 0 1-4 4H3" />
      </>
    ),
  },
];
