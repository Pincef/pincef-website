import React from 'react';
import Link from 'next/link';
import ImagePlaceholder from '../ImagePlaceholder';
import { ROLE_SELECTION_URL } from '../../lib/routes';

const manrope = { fontFamily: 'var(--font-manrope)' };

const journeys = [
  {
    title: 'For Recruiters',
    tone: 'border-orange-200 bg-orange-50 text-[#a14000]',
    steps: [
      ['Post a Job', 'Draft high-impact job descriptions that our intelligence engine uses to understand your exact requirements.'],
      ['Smart Screening', 'Our engine parses applications to identify relevant experience and skills for your role.'],
      ['Better Decisions', 'Review automated summaries and ranking reports to hire the best fit for your team.'],
    ],
  },
  {
    title: 'For Candidates',
    tone: 'border-indigo-200 bg-indigo-50 text-indigo-800',
    steps: [
      ['Create Profile', 'Upload your CV and let our intelligence engine highlight your true potential to recruiters.'],
      ['Find Jobs', 'Get matched with roles where you actually fit. No more sending applications into the void.'],
      ['Track Applications', 'Stay updated with transparent status indicators throughout the entire hiring journey.'],
    ],
  },
];

const engines = [
  ['Smart CV Parsing', 'Extract structured data from resume formats to reduce manual entry.'],
  ['Smart Resume Summaries', 'Get a concise summary of career highlights and experience.'],
  ['Intelligent CV-to-Job Matching', 'Match relevant skills and experience beyond keywords.'],
  ['Automated Candidate Ranking', 'Compare candidate profiles against role requirements.'],
  ['Competency Assessment', 'Generate technical and soft-skill assessments from declared expertise.'],
  ['Candidate Comparison', 'Review structured information side by side to support hiring decisions.'],
];

export default function HomeSection() {
  return (
    <div id="home" className="scroll-mt-20 text-[#191c1f]">
      <section className="relative overflow-hidden bg-grid-light bg-[#f8f9fd] px-4 pb-16 pt-16 text-center sm:px-6 sm:pb-24 sm:pt-24 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-gray-950 sm:text-5xl lg:text-6xl" style={manrope}>
            Smarter Recruitment. Better Talent.<br className="hidden sm:block" /> <span className="text-[#fd7122]">Faster Hiring.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-base leading-7 text-[#4b4f60] sm:text-lg">
            More than a job board. An intelligent recruitment workspace that helps recruiters screen, match, rank, and evaluate candidates at scale and hire with human decision-making.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link href={ROLE_SELECTION_URL} className="rounded-lg bg-[#fd7122] px-6 py-3 text-sm font-semibold text-white hover:bg-[#e65e12]">Start Hiring</Link>
            <Link href={ROLE_SELECTION_URL} className="rounded-lg border border-[#77767f] bg-transparent px-6 py-3 text-sm font-semibold text-gray-900 hover:bg-white">Find Jobs</Link>
          </div>
          <div className="relative mx-auto mt-12 max-w-5xl overflow-hidden rounded-xl shadow-xl">
            <ImagePlaceholder label="Recruiters reviewing candidate profiles together" description="Recruitment team discussing candidate information around a laptop" aspectRatio="aspect-[16/9]" imageUrl="/recruiters1.png" />
          </div>
        </div>
      </section>

      <section className="border-y border-white/10 bg-[#14183d] px-4 py-16 text-white sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-bold sm:text-4xl" style={manrope}>Too Many <span className="text-[#fd7122]">CVs</span>. Too Little Time.</h2>
            <p className="mt-5 text-base leading-7 text-[#a0a4b8]">Modern recruiting is broken. You&apos;re drowning in unqualified applications, spending hours manually reviewing resumes, and losing top talent to slower processes. It&apos;s time for an intelligent upgrade.</p>
            <ul className="mt-6 space-y-3 text-sm leading-6 text-white">
              <li>✕ &nbsp; Manual screening takes hours per role.</li><li>✕ &nbsp; Inconsistent evaluation criteria can lead to bias.</li><li>✕ &nbsp; Top candidates drop off due to slow feedback loops.</li>
            </ul>
          </div>
          <div className="rounded-xl border border-white/20 bg-[#edeef2] p-6 text-gray-900 shadow-2xl">
            <div className="flex items-center justify-between text-sm font-semibold tracking-wide">CANDIDATE RANKING <span aria-hidden="true">•••</span></div>
            {[['JD','Jane Doe','Senior UX Designer','98%'],['MS','Mark Smith','Product Manager','92%']].map(([initials,name,role,score], index) => <div key={name} className="mt-4 flex items-center gap-3 rounded-lg bg-[#f8f9fd] p-4"><span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1e0060] text-sm font-bold text-white">{initials}</span><span className="min-w-0 flex-1"><b className="block text-sm">{name}</b><small className="text-xs text-gray-500">{role}</small></span><span className="text-right"><b className={index === 0 ? 'text-[#a14000]' : 'text-black'}>{score}</b><small className="block text-xs text-gray-500">Match Score</small></span></div>)}
          </div>
        </div>
      </section>

      <section className="bg-[#f8f9fd] px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="text-center"><h2 className="text-3xl font-bold sm:text-4xl" style={manrope}><span className="text-[#fd7122]">Precision</span> Engineering for Every Role</h2><p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-[#4b4f60]">Two distinct journeys, one unified objective: making recruitment effortless and highly effective.</p></div>
          <div className="mt-10 grid gap-6 lg:grid-cols-2">{journeys.map((journey) => <article key={journey.title} className="rounded-xl border border-gray-200 bg-white p-6 sm:p-8"><h3 className="text-2xl font-bold" style={manrope}>{journey.title}</h3><ol className="mt-6 space-y-6 border-l-2 border-gray-200 pl-5">{journey.steps.map(([title, body], index) => <li key={title} className="relative"><span className={`absolute -left-[2.1rem] flex h-8 w-8 items-center justify-center rounded-full border text-xs font-bold ${index === 0 ? journey.tone : 'border-gray-300 bg-[#edeef2] text-gray-500'}`}>0{index + 1}</span><h4 className="text-sm font-semibold">{title}</h4><p className="mt-1 text-sm leading-6 text-[#4b4f60]">{body}</p></li>)}</ol></article>)}</div>
        </div>
      </section>

      <section className="bg-[#edeef2] px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-7xl"><div className="text-center"><h2 className="text-3xl font-bold sm:text-4xl" style={manrope}>Core <span className="text-[#fd7122]">Intelligence</span> Engines</h2><p className="mx-auto mt-4 max-w-2xl text-base text-[#191c1f]">Advanced algorithms designed to reduce friction and help limit bias in the hiring process.</p></div><div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{engines.map(([title, body]) => <article key={title} className="min-h-48 rounded-xl border border-white/10 bg-[#14183d] p-6 text-white"><div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#fd7122]/10 text-xl text-[#fd7122]" aria-hidden="true">✦</div><h3 className="mt-5 text-base font-semibold">{title}</h3><p className="mt-2 text-sm leading-6 text-[#a0a4b8]">{body}</p></article>)}</div></div>
      </section>

      <section className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8"><div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-2"><article className="relative min-h-80 overflow-hidden rounded-2xl bg-[#f8f9fd] bg-cover bg-center p-8 shadow-lg" style={{ backgroundImage: 'url(/lady.png)' }}><div className="absolute inset-0 bg-gradient-to-t from-[#f8f9fd] via-[#f8f9fd]/90 to-transparent"/><div className="relative mt-36"><h2 className="text-2xl font-bold">Hire Smarter with Automation.</h2><p className="mt-2 text-sm leading-6 text-[#46464e]">Screen CVs, identify qualified candidates, and build diverse teams faster than ever.</p><Link className="mt-5 inline-block rounded-lg bg-[#191c1f] px-5 py-3 text-sm text-white" href={ROLE_SELECTION_URL}>Get Started as a Recruiter</Link></div></article><article className="relative min-h-80 overflow-hidden rounded-2xl bg-[#fd7122] bg-cover bg-center p-8 text-white shadow-lg" style={{ backgroundImage: 'url(/recruiters1.png)' }}><div className="absolute inset-0 bg-gradient-to-t from-[#fd7122] via-[#fd7122]/75 to-transparent"/><div className="relative mt-36"><h2 className="text-2xl font-bold">Find Opportunities That Match Your Skills.</h2><p className="mt-2 text-sm leading-6 text-white/90">Get noticed by the right employers through intelligence-enhanced profiles.</p><Link className="mt-5 inline-block rounded-lg bg-[#f8f9fd] px-5 py-3 text-sm font-semibold text-gray-900" href={ROLE_SELECTION_URL}>Join as a Candidate</Link></div></article></div></section>
    </div>
  );
}
