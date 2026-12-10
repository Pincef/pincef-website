'use client';

import React, { useState, useEffect } from 'react';
import Header from '../../components/Header';
import Footer from '../../components/Footer';

/* -------------------------------------------------------------------------- */
/*  Constants                                                                 */
/* -------------------------------------------------------------------------- */

// TODO: confirm with client. The hero tags were too small to read in the screenshot.
const EFFECTIVE_DATE = '10 December 2026';
const LAST_UPDATED = '10 December 2026';

// Confirm this contact address with the product owner before publication.
const CONTACT_EMAIL = 'customerservice2@pinceftalentbridge.com';
const CONTACT_PHONE = '+2347033366787';
const CONTACT_ADDRESS = 'Olodi Apapa, Lagos, Nigeria.';

/* -------------------------------------------------------------------------- */
/*  Content model                                                             */
/* -------------------------------------------------------------------------- */

type Marker = 'dot' | 'check' | 'shield' | 'scale';

type Block =
  | { type: 'p'; text: string; muted?: boolean; strong?: boolean }
  | { type: 'note'; text: string }
  | { type: 'callout'; text: string; bold?: boolean }
  | { type: 'rows'; items: { label: string; text: string; bold?: boolean }[] }
  | { type: 'grid'; items: string[]; marker: Marker }
  | { type: 'list'; items: string[]; marker: Marker }
  | { type: 'cards'; items: { title: string; text: string }[] }
  | { type: 'governance'; title: string; lead: string; paragraphs: string[] }
  | { type: 'hotline'; label: string; text: string }
  | { type: 'h3'; text: string };

interface Section {
  id: string;
  num: string;
  title: string;
  tocLabel?: string;
  badge?: string;
  blocks: Block[];
}

const SECTIONS: Section[] = [
  {
    id: 'who-we-are',
    num: '01',
    title: 'Who We Are',
    blocks: [
      {
        type: 'p',
        text: 'Pincef TalentBridge (“we”, “us”, “our”), an intelligent recruitment platform connecting recruiters, employers and candidates. We are committed to protecting your personal information and respecting your privacy.',
      },
      {
        type: 'p',
        muted: true,
        text: 'This Privacy Policy explains what information we collect, why we collect it, how we use it, who we share it with, how we protect it, how long we keep it, your rights, and how you can contact us.',
      },
      {
        type: 'callout',
        text: 'Our processing of personal data will be carried out in accordance with applicable data-protection laws, including the Nigeria Data Protection Act 2023, where applicable.',
      },
    ],
  },
  {
    id: 'information-we-collect',
    num: '02',
    title: 'Information We Collect',
    blocks: [
      { type: 'p', text: 'Depending on how you use the Platform, we may collect:', muted: true },
      {
        type: 'rows',
        items: [
          {
            label: 'Account Information',
            text: 'Name, Email address, Phone number, Password, and Account type.',
          },
          {
            label: 'Candidate Information',
            text: 'CV/resume, Education, Employment history, Skills, Qualifications, Certifications, Professional experience, Candidate profile information, and Job applications.',
          },
          {
            label: 'Recruiter Information',
            text: 'Name, Organisation, Job title, Contact details, Job postings, and Recruitment activity.',
          },
          {
            label: 'Technical Information',
            text: 'IP address, Device information, Browser type, Operating system, Login information, Usage/activity information, Cookies, and similar technologies.',
          },
          {
            label: 'Integration information',
            text: 'Information shared with connected tools such as cloud drives, messaging tools and calendars.',
          },
          {
            label: 'Communication Information',
            text: 'Support requests, feedback, and other communications.',
          },
          {
            label: 'Payment Information',
            text: 'Where you purchase a subscription, payment information may be processed by our authorised payment provider.',
          },
        ],
      },
      { type: 'callout', bold: true, text: 'We do not intend to store your complete payment-card details on our servers.' },
    ],
  },
  {
    id: 'how-we-use-your-information',
    num: '03',
    title: 'How We Use Your Information',
    blocks: [
      { type: 'p', text: 'We may use personal information to:', muted: true },
      {
        type: 'grid',
        marker: 'check',
        items: [
          'Create and manage accounts.',
          'Provide recruitment services.',
          'Allow candidates and recruiters to create profiles.',
          'Allow recruiters to create job postings.',
          'Allow candidates to apply for job postings.',
          'Process and store CVs.',
          'Automated processing: parse, match, summarise, and rank candidate profiles.',
          'Perform competency assessments.',
          'Generate recruitment reports.',
          'Facilitate applications.',
          'Facilitate interviews.',
          'Process subscriptions and payments.',
          'Communicate with users.',
          'Provide customer support.',
          'Detect fraud and security threats.',
          'Improve the Platform.',
          'Monitor performance.',
          'Comply with legal obligations.',
          'Integrate with platforms for recruitment purposes.',
        ],
      },
      {
        type: 'p',
        muted: true,
        text: 'We will not use personal information for unrelated purposes without an appropriate legal basis or notice.',
      },
    ],
  },
  {
    id: 'automated-processing',
    num: '04',
    title: 'Automated and Intelligent Processing',
    badge: 'Intelligent Platform Ecosystem',
    blocks: [
      { type: 'p', strong: true, text: 'Our Platform uses automated analysis tools, including algorithms and machine-learning techniques (our “Intelligent Features”), to assist with recruitment activities.' },
      { type: 'p', muted: true, text: 'Our Intelligent Features may process candidate information to:' },
      {
        type: 'grid',
        marker: 'dot',
        items: [
          'Extract information from CVs.',
          'Summarise qualifications and experience.',
          'Compare candidate information against job requirements.',
          'Generate matching scores.',
          'Rank candidates.',
          'Assess specified competencies.',
          'Generate recruitment reports.',
          'Send assessment, interview, offer letter email.',
          'Choose or customise hiring pipelines.',
          'Integrate platforms like calendar, google drive etc.',
        ],
      },
      {
        type: 'governance',
        title: 'Critical Automated-Processing Notice',
        lead: 'Automatically generated information may be incomplete, inaccurate, or reflect bias. Recruiters must review these outputs and make their own hiring decisions.',
        paragraphs: [
          'Our Intelligent Features support human review and do not make final hiring decisions. Recruiters remain responsible for their decisions.',
          'We will not represent Intelligence-generated results as guaranteed facts or guaranteed employment outcomes.',
          'Where applicable, we will explain the existence, significance, and likely consequences of profiling or automated decision-making. Under the Nigeria Data Protection Act 2023, you may have rights to object to or challenge certain solely automated decisions and to request human intervention, express your view, or contest a decision, subject to the law and its exceptions.',
        ],
      },
    ],
  },
  {
    id: 'legal-basis-for-processing',
    num: '05',
    title: 'Legal Basis for Processing',
    blocks: [
      { type: 'p', muted: true, text: 'Depending on the circumstances, we may process information based on:' },
      {
        type: 'list',
        marker: 'scale',
        items: [
          'Your consent.',
          'Performance of a contract or provision of requested services.',
          'Compliance with legal obligations.',
          'Legitimate interests where permitted by law.',
          'Other lawful bases recognised by applicable data-protection legislation.',
        ],
      },
      {
        type: 'note',
        text: 'Where consent is relied upon, you may withdraw it where legally applicable. Withdrawal of consent does not necessarily affect processing that occurred before withdrawal.',
      },
    ],
  },
  {
    id: 'candidate-privacy',
    num: '06',
    title: 'Candidate Privacy',
    blocks: [
      {
        type: 'p',
        text: 'Candidates should understand that information submitted through the Platform may be made available to recruiters or employers for legitimate recruitment purposes.',
      },
      {
        type: 'callout',
        bold: true,
        text: 'We will not intentionally make candidate information publicly available simply because a candidate has created an account.',
      },
    ],
  },
  {
    id: 'recruiter-responsibilities',
    num: '07',
    title: 'Recruiter Responsibilities',
    blocks: [
      { type: 'p', muted: true, text: 'Recruiters are responsible for ensuring that:' },
      {
        type: 'list',
        marker: 'shield',
        items: [
          'They have a lawful basis for uploading candidate information.',
          'They only use candidate information for legitimate recruitment purposes.',
          'They do not misuse candidate information.',
          'They do not discriminate unlawfully.',
          'They do not make decisions solely on potentially inaccurate automated outputs.',
          'They protect information accessed through the Platform.',
          'They comply with applicable employment and data-protection laws.',
        ],
      },
      {
        type: 'note',
        text: 'Our Platform provides recruitment tools; it does not guarantee that a recruiter’s hiring practices are legally compliant.',
      },
    ],
  },
  {
    id: 'sharing-your-information',
    num: '08',
    title: 'Sharing Your Information',
    blocks: [
      { type: 'p', muted: true, text: 'We may share information with:' },
      {
        type: 'cards',
        items: [
          {
            title: 'Service Providers',
            text: 'Trusted providers that help us operate the Platform, including providers for— Cloud hosting, File storage, Intelligent Features processing, Email, Payments, Security, Analytics, and Technical support. These providers only process information as necessary to provide their services and subject to appropriate contractual and security controls.',
          },
          // TODO: verify the next three cards. They were reconstructed from a low-resolution screenshot.
          {
            title: 'Recruiters and Employers',
            text: 'Candidate information may be shared with recruiters and employers where necessary for recruitment activities.',
          },
          {
            title: 'Legal Authorities',
            text: 'We may disclose information where required by law, court order, regulatory requirement or to protect our legal rights.',
          },
          {
            title: 'Business Transfers',
            text: 'If the company is involved in a merger, reorganisation, acquisition or sale of assets, personal information may be transferred as part of that transaction, subject to applicable law and appropriate safeguards.',
          },
        ],
      },
    ],
  },
  {
    id: 'international-data-transfers',
    num: '09',
    title: 'International Data Transfers',
    blocks: [
      {
        type: 'p',
        text: 'Some service providers may process information outside Nigeria. Where personal information is transferred internationally, we will take reasonable steps to ensure that the transfer is carried out in accordance with applicable data-protection laws and appropriate safeguards.',
      },
      { type: 'callout', text: 'We will disclose relevant information about significant international transfers where required.' },
    ],
  },
  {
    id: 'data-security',
    num: '10',
    title: 'Data Security',
    blocks: [
      {
        type: 'p',
        text: 'We take reasonable technical and organisational measures to protect personal information against— Unauthorised access, Loss, Theft, Misuse, Alteration, Unauthorised disclosure, and Destruction.',
      },
      {
        type: 'p',
        muted: true,
        text: 'Measures may include— Encryption where appropriate, Secure authentication, Access controls, Password protection, Role-based permissions, Secure cloud infrastructure, Monitoring and logging, Security testing, and Staff confidentiality requirements.',
      },
    ],
  },
  {
    id: 'data-breaches',
    num: '11',
    title: 'Data Breaches',
    blocks: [
      {
        type: 'p',
        text: 'If we become aware of a personal-data breach, we will investigate and take appropriate steps to contain, mitigate and remediate it. Where notification is legally required, we will notify the relevant regulator and/or affected individuals within the applicable timeframe.',
      },
      {
        type: 'hotline',
        label: 'Security hotline & incident reporting',
        text: 'Users should immediately report suspected security incidents to:',
      },
    ],
  },
  {
    id: 'data-retention',
    num: '12',
    title: 'Data Retention',
    blocks: [
      {
        type: 'p',
        text: 'We retain information only for as long as reasonably necessary for the purposes for which it was collected, unless a longer period is required or permitted by law.',
      },
      {
        type: 'p',
        muted: true,
        text: 'Retention periods may depend on— Whether your account remains active, Recruitment activity, Legal obligations, Dispute resolution, Security requirements, and Legitimate business purposes.',
      },
      {
        type: 'callout',
        text: 'When information is no longer required, we will securely delete, anonymise or otherwise dispose of it in accordance with applicable requirements.',
      },
    ],
  },
  {
    id: 'your-rights',
    num: '13',
    title: 'Your Rights',
    blocks: [
      { type: 'p', muted: true, text: 'Subject to applicable law and relevant conditions, you may have the right to:' },
      {
        type: 'grid',
        marker: 'dot',
        items: [
          'Know how your information is being processed.',
          'Request access to your personal information.',
          'Request correction of inaccurate information.',
          'Request deletion/erasure.',
          'Request restriction of processing.',
          'Object to certain processing.',
          'Request data portability.',
          'Withdraw consent where processing relies on consent.',
          'Raise concerns about automated decision-making.',
          'Request human intervention or review where applicable.',
          'Express your view and challenge a decision based solely on automated processing where the law provides these rights.',
          'Lodge a complaint with the appropriate data-protection authority.',
        ],
      },
    ],
  },
  {
    id: 'cookies',
    num: '14',
    title: 'Cookies',
    blocks: [
      {
        type: 'p',
        text: 'We may use cookies and similar technologies to— Keep users signed in, Remember preferences, Understand website usage, Improve performance, and Measure marketing effectiveness.',
      },
      { type: 'callout', text: 'Where required, users will be given appropriate choices regarding non-essential cookies.' },
    ],
  },
  {
    id: 'marketing-communication',
    num: '15',
    title: 'Marketing Communication',
    blocks: [
      {
        type: 'p',
        text: 'We may send service-related communications such as— Account notifications, Application updates, Security alerts, and Subscription information.',
      },
      {
        type: 'callout',
        text: 'Marketing communications will be sent in accordance with applicable law. You may unsubscribe using the link in a marketing message or by contacting us using the details below.',
      },
    ],
  },
  {
    id: 'childrens-privacy',
    num: '16',
    title: 'Children’s Privacy',
    blocks: [
      {
        type: 'p',
        text: 'The Platform is intended for users who are legally able to participate in recruitment activities. We do not knowingly collect children’s personal information for recruitment purposes. If we discover that information belonging to a child has been collected improperly, we will take appropriate steps to delete it.',
      },
    ],
  },
  {
    id: 'third-party-links-and-changes',
    num: '17',
    title: 'Third-Party Links',
    tocLabel: 'Third-Party Links & Changes',
    blocks: [
      {
        type: 'p',
        text: 'Our Platform may contain links to third-party websites or services. We are not responsible for the privacy practices or content of third-party websites. Users should review the privacy policies of those services before providing information.',
      },
      { type: 'h3', text: 'Changes to This Policy' },
      {
        type: 'p',
        text: 'We may update this Privacy Policy when— Our services change, Laws or regulations change, Our data-processing practices change, and Security or operational requirements change.',
      },
      { type: 'callout', bold: true, text: 'We will update the Last Updated date and provide additional notice where required.' },
    ],
  },
];

// Contact Us (18) is rendered separately as the dark card at the bottom.
const CONTACT_ID = 'contact-us';

const TOC = [
  ...SECTIONS.map((s) => ({ id: s.id, num: s.num, label: s.tocLabel ?? s.title })),
  { id: CONTACT_ID, num: '18', label: 'Contact Us' },
];

/* -------------------------------------------------------------------------- */
/*  Small presentational pieces                                               */
/* -------------------------------------------------------------------------- */

function MarkerIcon({ marker }: { marker: Marker }) {
  if (marker === 'dot') {
    return <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#f2622a]" aria-hidden="true" />;
  }
  if (marker === 'scale') {
    return (
      <span className="shrink-0 text-[#f2622a]" aria-hidden="true">
        ⚖
      </span>
    );
  }
  if (marker === 'shield') {
    return (
      <svg className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#f2622a]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    );
  }
  return (
    <svg className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#f2622a]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <polyline points="8 12 11 15 16 9" />
    </svg>
  );
}

function CopyLinkIcon() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
    </svg>
  );
}

function ShieldCheckIcon() {
  return (
    <svg className="mt-0.5 h-4 w-4 shrink-0 text-[#f2622a]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <polyline points="9 12 11 14 15 10" />
    </svg>
  );
}

function BlockView({ block }: { block: Block }) {
  switch (block.type) {
    case 'p':
      return (
        <p
          className={`text-xs sm:text-sm leading-relaxed ${
            block.strong ? 'font-bold text-gray-900' : block.muted ? 'text-gray-500' : 'text-gray-800'
          }`}
        >
          {block.text}
        </p>
      );

    case 'note':
      return (
        <div className="rounded-xl bg-[#f3f3f5] px-4 py-3 text-xs sm:text-sm leading-relaxed text-gray-600">
          {block.text}
        </div>
      );

    case 'callout':
      return (
        <div className="flex items-start gap-2.5 rounded-xl bg-[#f3f3f5] px-4 py-3 text-xs sm:text-sm leading-relaxed text-gray-700">
          <ShieldCheckIcon />
          <span className={block.bold ? 'font-semibold text-gray-900' : ''}>{block.text}</span>
        </div>
      );

    case 'rows':
      return (
        <ul className="space-y-2.5">
          {block.items.map((item) => (
            <li key={item.label} className="flex items-start gap-2.5 rounded-xl bg-[#f3f3f5] px-4 py-3 text-xs sm:text-sm leading-relaxed text-gray-900">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#f2622a]" aria-hidden="true" />
              <span>
                <strong className="font-semibold">{item.label}</strong>
                {' — '}
                <strong className="font-semibold">{item.text}</strong>
              </span>
            </li>
          ))}
        </ul>
      );

    case 'grid':
      return (
        <ul className="grid gap-2.5 sm:grid-cols-2">
          {block.items.map((item) => (
            <li key={item} className="flex items-start gap-2.5 rounded-xl bg-[#f3f3f5] px-4 py-3 text-xs sm:text-sm leading-relaxed text-gray-700">
              <MarkerIcon marker={block.marker} />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      );

    case 'list':
      return (
        <ul className="space-y-2.5">
          {block.items.map((item) => (
            <li key={item} className="flex items-start gap-2.5 rounded-xl bg-[#f3f3f5] px-4 py-3 text-xs sm:text-sm leading-relaxed text-gray-700">
              <MarkerIcon marker={block.marker} />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      );

    case 'cards':
      return (
        <div className="space-y-2.5">
          {block.items.map((item) => (
            <div key={item.title} className="rounded-xl bg-[#f3f3f5] px-4 py-3.5">
              <p className="text-xs font-bold text-gray-900">{item.title}</p>
              <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-gray-600">{item.text}</p>
            </div>
          ))}
        </div>
      );

    case 'governance':
      return (
        <div className="rounded-2xl border border-orange-200 bg-[#fff0ea] p-4 sm:p-5">
          <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#f2622a]">
            <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="8" x2="12" y2="12" />
              <line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
            {block.title}
          </p>
          <p className="mt-3 text-xs sm:text-sm font-bold leading-relaxed text-gray-900">{block.lead}</p>
          <div className="mt-3 space-y-2.5 text-xs sm:text-sm leading-relaxed text-gray-700">
            {block.paragraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
        </div>
      );

    case 'hotline':
      return (
        <div className="flex flex-col gap-3 rounded-xl bg-[#f3f3f5] px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#f2622a]">{block.label}</p>
            <p className="mt-1 text-xs sm:text-sm text-gray-800">{block.text}</p>
          </div>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="self-start break-all rounded-lg bg-gray-950 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#f2622a] sm:self-center"
          >
            {CONTACT_EMAIL}
          </a>
        </div>
      );

    case 'h3':
      return (
        <h3 className="pt-3 text-xl font-extrabold uppercase text-gray-950 sm:text-2xl" style={{ fontFamily: 'var(--font-manrope)' }}>
          {block.text}
        </h3>
      );
  }
}

/* -------------------------------------------------------------------------- */
/*  Page                                                                      */
/* -------------------------------------------------------------------------- */

export default function PrivacyContent() {
  const [activeSection, setActiveSection] = useState(TOC[0].id);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Scrollspy: highlight the TOC entry for the section currently in view.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: '-100px 0px -60% 0px', threshold: 0.1 }
    );

    TOC.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleCopyLink = async (id: string) => {
    if (typeof window === 'undefined') return;
    try {
      await navigator.clipboard.writeText(`${window.location.origin}/privacy#${id}`);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // Clipboard can be unavailable (insecure context / denied permission); fail silently.
    }
  };

  const scrollToTop = () => {
    if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#14141f]">
      <Header />

      <main className="flex-1">
        {/* HERO */}
        <section className="border-b border-[#e7e5e1]/80 bg-gradient-to-b from-[#fff7f2] via-[#fffbf9] to-white py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold">
                <span className="text-gray-500">Home › Legal &amp; Privacy</span>
                <span className="rounded-full border border-orange-200 bg-orange-50 px-3 py-1 uppercase tracking-wider text-[#f2622a]">
                  Legal document
                </span>
                <span className="rounded-full border border-gray-200 bg-white px-3 py-1 text-gray-600">
                  Effective: {EFFECTIVE_DATE}
                </span>
                <span className="rounded-full border border-gray-200 bg-white px-3 py-1 text-gray-600">
                  Last updated: {LAST_UPDATED}
                </span>
                <button type="button" onClick={() => window.print()} className="rounded-full border border-gray-200 bg-white px-3 py-1 text-gray-700 hover:border-[#f2622a] hover:text-[#f2622a]">Print Policy</button>
              </div>

              <h1
                className="mt-4 text-3xl font-extrabold uppercase tracking-tight text-gray-950 sm:text-5xl lg:text-6xl"
                style={{ fontFamily: 'var(--font-manrope)' }}
              >
                Privacy Policy
              </h1>

              <p className="mt-4 text-sm leading-relaxed text-gray-600 sm:text-base">
                The intelligent recruitment platform committed to data protection, transparency, and the rights of employers, recruiters, and candidates.
              </p>
            </div>
          </div>
        </section>

        {/* BODY */}
        <section className="py-10 sm:py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-start gap-8 lg:grid-cols-[280px_1fr]">
              {/* Table of contents */}
              <aside className="sticky top-24 hidden rounded-2xl bg-[#f3f3f5] p-5 lg:block">
                <div className="flex items-center justify-between pb-3">
                  <h2 className="flex items-center gap-2 text-sm font-bold text-gray-900">
                    <svg className="h-4 w-4 text-[#f2622a]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                      <line x1="8" y1="6" x2="21" y2="6" />
                      <line x1="8" y1="12" x2="21" y2="12" />
                      <line x1="8" y1="18" x2="21" y2="18" />
                      <line x1="3" y1="6" x2="3.01" y2="6" />
                      <line x1="3" y1="12" x2="3.01" y2="12" />
                      <line x1="3" y1="18" x2="3.01" y2="18" />
                    </svg>
                    Table of Contents
                  </h2>
                  <span className="text-[11px] font-semibold text-gray-500">{TOC.length} Sections</span>
                </div>

                <nav aria-label="Privacy policy sections" className="max-h-[calc(100vh-200px)] space-y-0.5 overflow-y-auto pr-1">
                  {TOC.map((item) => {
                    const isActive = activeSection === item.id;
                    return (
                      <a
                        key={item.id}
                        href={`#${item.id}`}
                        aria-current={isActive ? 'true' : undefined}
                        className={`flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[11px] font-semibold uppercase tracking-wide transition ${
                          isActive ? 'bg-white text-[#f2622a] shadow-xs' : 'text-gray-700 hover:bg-white/70 hover:text-gray-950'
                        }`}
                      >
                        <span className="text-[#f2622a]">{item.num}</span>
                        <span>{item.label}</span>
                      </a>
                    );
                  })}
                </nav>
              </aside>

              {/* Sections */}
              <div className="space-y-6">
                {SECTIONS.map((section) => (
                  <section
                    key={section.id}
                    id={section.id}
                    className="scroll-mt-28 rounded-2xl border border-gray-200/80 bg-white p-5 shadow-xs sm:p-8"
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex min-w-0 flex-wrap items-center gap-3">
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-orange-50 text-[11px] font-bold text-[#f2622a]">
                          {section.num}
                        </span>
                        <h2
                          className="text-xl font-extrabold uppercase text-gray-950 sm:text-2xl"
                          style={{ fontFamily: 'var(--font-manrope)' }}
                        >
                          {section.title}
                        </h2>
                        {section.badge && (
                          <span className="rounded-full bg-orange-50 px-2.5 py-1 text-[10px] font-semibold text-[#f2622a]">
                            {section.badge}
                          </span>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCopyLink(section.id)}
                        title="Copy link to this section"
                        aria-label={`Copy link to ${section.title}`}
                        className="shrink-0 text-xs text-gray-400 transition hover:text-[#f2622a]"
                      >
                        {copiedId === section.id ? (
                          <span className="font-semibold text-[#f2622a]">Copied!</span>
                        ) : (
                          <CopyLinkIcon />
                        )}
                      </button>
                    </div>

                    <div className="mt-5 space-y-4">
                      {section.blocks.map((block, i) => (
                        <BlockView key={i} block={block} />
                      ))}
                    </div>
                  </section>
                ))}

                {/* 18. CONTACT US */}
                <section id={CONTACT_ID} className="scroll-mt-28 rounded-2xl bg-[#14193a] p-6 text-white sm:p-8">
                  <p className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#f2622a]">
                    <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                      <circle cx="12" cy="12" r="10" />
                      <polyline points="8 12 11 15 16 9" />
                    </svg>
                    Official communications
                  </p>
                  <h2 className="mt-2 text-2xl font-extrabold uppercase sm:text-3xl" style={{ fontFamily: 'var(--font-manrope)' }}>
                    Contact Us
                  </h2>
                  <p className="mt-2 text-xs text-slate-300 sm:text-sm">For questions, complaints or requests:</p>

                  <div className="mt-6 grid gap-3 sm:grid-cols-2">
                    <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Company</p>
                      <p className="mt-1 text-sm font-bold">Pincef TalentBridge</p>
                    </div>
                    <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Email</p>
                      <a href={`mailto:${CONTACT_EMAIL}`} className="mt-1 block break-all text-sm font-bold transition hover:text-[#f2622a]">
                        {CONTACT_EMAIL}
                      </a>
                    </div>
                    <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Phone</p>
                      <a href={`tel:${CONTACT_PHONE}`} className="mt-1 block text-sm font-bold transition hover:text-[#f2622a]">
                        +234 703 336 6787
                      </a>
                    </div>
                    <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Address</p>
                      <p className="mt-1 text-sm font-bold">{CONTACT_ADDRESS}</p>
                    </div>
                  </div>
                </section>

                <div className="flex justify-center pt-2">
                  <button
                    type="button"
                    onClick={scrollToTop}
                    className="rounded-full border border-gray-200 bg-white px-5 py-2 text-xs font-semibold text-gray-700 shadow-xs transition hover:border-[#f2622a] hover:text-[#f2622a]"
                  >
                    Back to Top of Privacy Policy
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
