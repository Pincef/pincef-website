'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ROLE_SELECTION_URL } from '../../lib/routes';

const plans = [
  {
    name: 'Trial',
    description: 'One-time trial of all features for one recruitment process.',
    price: 'Free',
    unit: '',
    caption: 'FREE · NO CARD REQUIRED',
    features: ['One recruitment process from job post through hiring', 'Trial access to all features'],
    cta: 'Start Trial',
  },
  {
    name: 'Free Plan',
    description: 'Basic access for occasional hiring needs.',
    price: '₦0',
    unit: '/Job',
    caption: 'For regular recruiters and SMEs',
    features: ['20–30 credits', 'Job posts only', 'No intelligent features', 'Download applicant CVs for personal review'],
    cta: 'Get Started',
  },
  {
    name: 'Starter',
    description: 'For small teams scaling their hiring process.',
    price: '₦15k',
    unit: '/Job',
    caption: 'For agencies and companies hiring at volume',
    features: ['Smart CV parsing', 'Resume summaries', 'Basic candidate matching', 'Basic candidate ranking'],
    cta: 'Subscribe',
  },
  {
    name: 'Professional',
    description: 'For growing agencies.',
    price: '₦35k',
    unit: '/Job',
    caption: 'Billed monthly',
    features: ['Everything in Starter', 'Intelligent CV-to-job matching', 'Candidate ranking', 'Competency assessment', 'Candidate comparison', 'Recruitment reports'],
    cta: 'Subscribe',
    highlighted: true,
  },
  {
    name: 'Premium',
    description: 'Enterprise-grade power and support.',
    price: '₦75k',
    unit: '/Job',
    caption: 'Billed monthly',
    features: ['1,500+ CVs per job', 'Starter and Professional features', 'Advanced intelligent features: job description generation, interview scheduling and customisable hiring pipelines', 'Recruitment reports', 'Team access', 'Calendar and cloud-drive integrations', 'Priority support'],
    cta: 'Subscribe',
  },
];

const faqs = [
  {
    question: 'Who is the platform for?',
    answer: 'Pincef TalentBridge is built for recruiters, HR professionals, hiring managers, and candidates. It is most useful to businesses looking to streamline hiring workflows.',
  },
  {
    question: 'How does the platform work?',
    answer: 'The platform analyses candidate information against job requirements to generate summaries, matches, rankings and competency insights.',
  },
  {
    question: 'Is candidate information safe?',
    answer: 'Information is handled under our Privacy Policy and retained only as described there. You can request deletion; some information may need to be retained where required or permitted by law.',
  },
  {
    question: 'How do recruiters find candidates?',
    answer: 'The platform reads a job description and compares it with candidate profiles and uploaded CVs to help surface relevant candidates.',
  },
  {
    question: 'Is there a commitment or cancellation penalty?',
    answer: 'Plan renewal and cancellation terms are shown at checkout or in the applicable subscription settings. Review those terms before subscribing.',
  },
  {
    question: 'Does Pincef TalentBridge integrate with existing systems?',
    answer: 'Available integrations depend on the plan and current product configuration. Contact us to confirm whether a specific HR platform or calendar is supported.',
  },
  {
    question: 'Does the platform make hiring decisions?',
    answer: 'No. The platform provides insights to support human decision-making. Hiring teams make the final employment decisions.',
  },
  {
    question: 'Can candidates apply for jobs?',
    answer: 'Yes. Candidates can apply to roles made available through the platform.',
  },
  {
    question: 'Can recruiters compare candidates?',
    answer: 'Yes. Recruiters can compare shortlisted candidates using structured information.',
  },
  {
    question: 'Can recruiters generate reports?',
    answer: 'Yes. Recruiters can generate reports about recruitment activity for a job.',
  },
];

export default function PricingSection() {
  const [activeFaq, setActiveFaq] = useState<number | null>(0);
  const [showAllFaqs, setShowAllFaqs] = useState(false);

  return (
    <div id="pricing" className="scroll-mt-20 bg-white text-[#14141f]">
      <section className="bg-[#f8f9fd] px-4 py-16 text-center sm:px-6 sm:py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <span className="inline-flex items-center rounded-full border border-orange-200 bg-orange-50 px-4 py-1 text-xs font-semibold uppercase tracking-wider text-[#f2622a]">Pricing plans</span>
          <h2 className="mt-4 text-4xl font-extrabold leading-tight tracking-tight text-gray-950 sm:text-5xl lg:text-6xl" style={{ fontFamily: 'var(--font-manrope)' }}>
            Recruit Smarter <span className="text-[#fd7122]">Without</span> the Complexity.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-gray-600 sm:text-lg">Flexible plans for recruiters, agencies, and enterprises.</p>

          <div className="mt-12 grid gap-6 text-left md:grid-cols-6">
            {plans.map((plan, index) => <article key={plan.name} className={`relative flex h-full flex-col rounded-xl border bg-[#f0f1f5] p-6 shadow-sm sm:p-7 ${plan.highlighted ? 'border-2 border-[#fd7122] md:scale-[1.02]' : 'border-gray-200'} ${index < 3 ? 'md:col-span-2' : index === 3 ? 'md:col-start-2 md:col-span-2' : 'md:col-start-4 md:col-span-2'}`}>
              {plan.highlighted && <span className="absolute -top-3 right-5 rounded-full bg-[#fd7122] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">Most Popular</span>}
              <div>
                <h3 className="text-2xl font-bold uppercase text-gray-950" style={{ fontFamily: 'var(--font-manrope)' }}>{plan.name}</h3>
                <p className="mt-2 min-h-12 text-sm leading-6 text-gray-600">{plan.description}</p>
                <div className="mt-5 flex items-baseline gap-2"><span className="text-4xl font-extrabold tracking-tight text-[#14183d] sm:text-5xl">{plan.price}</span>{plan.unit && <span className="text-base text-gray-600">{plan.unit}</span>}</div>
                <p className="mt-3 min-h-10 text-xs font-bold uppercase tracking-wide text-gray-600">{plan.caption}</p>
                <ul className="mt-4 space-y-3 border-t border-gray-300/70 pt-5">{plan.features.map((feature) => <li key={feature} className="flex items-start gap-3 text-sm leading-6 text-gray-700"><span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#14183d] text-xs font-bold text-white" aria-hidden="true">✓</span><span>{feature}</span></li>)}</ul>
              </div>
              <Link href={ROLE_SELECTION_URL} className={`mt-7 block rounded-lg px-4 py-3 text-center text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#fd7122] ${plan.highlighted ? 'bg-[#fd7122] text-white hover:bg-[#e65e12]' : 'border border-gray-300 bg-white text-gray-900 hover:bg-gray-50'}`}>{plan.cta}</Link>
            </article>)}
          </div>
        </div>
      </section>

      <section className="border-t border-gray-100 bg-white px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <div className="text-center">
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#f2622a]">Got Questions?</span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-gray-950 sm:text-4xl" style={{ fontFamily: 'var(--font-manrope)' }}>Frequently Asked Questions</h2>
            <p className="mt-3 text-base text-gray-600">Everything you need to know about Pincef TalentBridge pricing and platform capabilities.</p>
          </div>
          <div className="mt-10 space-y-4">
            {faqs.slice(0, showAllFaqs ? faqs.length : 5).map((faq, index) => {
              const isOpen = activeFaq === index;
              return <div key={faq.question} className="overflow-hidden rounded-xl border border-gray-200 bg-white">
                <button type="button" onClick={() => setActiveFaq(isOpen ? null : index)} aria-expanded={isOpen} className="flex w-full items-center justify-between p-5 text-left text-base font-bold text-gray-900 hover:text-[#f2622a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#fd7122]">
                  <span>{faq.question}</span><span className={`ml-4 shrink-0 transition-transform ${isOpen ? 'rotate-180 text-[#f2622a]' : 'text-gray-400'}`} aria-hidden="true">⌄</span>
                </button>
                {isOpen && <p className="border-t border-gray-100 px-5 pb-5 pt-3 text-sm leading-6 text-gray-600">{faq.answer}</p>}
              </div>;
            })}
          </div>
          <button type="button" onClick={() => setShowAllFaqs((shown) => !shown)} className="mt-5 text-sm font-semibold text-[#f2622a] hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#fd7122]">{showAllFaqs ? 'See less' : 'See more'}</button>
          <div className="mt-12 rounded-2xl border border-gray-200 bg-white p-8 text-center shadow-lg sm:p-12">
            <span className="inline-flex rounded-full bg-orange-50 px-3 py-1 text-xs font-bold uppercase tracking-wide text-[#f2622a]">Get started in minutes</span>
            <h3 className="mt-4 text-3xl font-bold text-gray-950" style={{ fontFamily: 'var(--font-manrope)' }}>Stop Searching Through CVs.<br /><span className="text-[#f2622a]">Start Finding Talent.</span></h3>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-gray-600">Whether you&apos;re building a team or looking for your next opportunity, make recruitment simpler with intelligent automation.</p>
            <div className="mt-7 flex flex-wrap justify-center gap-3"><Link href={ROLE_SELECTION_URL} className="rounded-lg bg-[#fd7122] px-5 py-3 text-sm font-semibold text-white">Start Hiring</Link><Link href={ROLE_SELECTION_URL} className="rounded-lg border border-gray-300 px-5 py-3 text-sm font-semibold text-gray-900">Find Your Next Opportunity</Link></div>
          </div>
        </div>
      </section>
    </div>
  );
}
