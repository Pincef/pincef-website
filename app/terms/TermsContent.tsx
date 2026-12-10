'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Header from '../../components/Header';
import Footer from '../../components/Footer';

const EFFECTIVE_DATE = '10 December 2026';
const LAST_UPDATED = '10 December 2026';
const CONTACT_EMAIL = 'customerservice2@pinceftalentbridge.com';
const CONTACT_PHONE = '+234 703 336 6787';
const CONTACT_ADDRESS = 'Olodi Apapa, Lagos, Nigeria.';

const SECTIONS = [
  { id: 'about', title: 'About Pincef TalentBridge', paragraphs: [
    'These Terms of Service (“Terms”) govern your access to and use of the Pincef TalentBridge website, products and related services (“Services”). By accessing, registering for or using the Services, you confirm that you have read and understood these Terms and our Privacy Policy. If you do not agree, do not use the Services.',
    'The Services are intended to assist recruiters, human-resources teams, hiring managers and candidates with recruitment activities. Depending on the features available to you, they may support job postings, applications, CV processing, summaries, matching, ranking, assessments, interviews, candidate comparison, reports and hiring pipelines. They do not replace professional judgement or make final hiring decisions.',
    'Features may vary by plan, location and usage limits. We may introduce, modify, suspend or discontinue features from time to time.'
  ]},
  { id: 'eligibility', title: 'Eligibility and Registration', paragraphs: [
    'You must be at least 18 years old and legally able to enter into a binding agreement to register for an account. Provide accurate and complete information and keep it reasonably up to date.',
    'You are responsible for keeping your login credentials confidential and for activity carried out through your account. Notify us promptly if you believe your account or credentials have been compromised.',
    'If you use the Services for a company or other legal entity, you confirm that you are authorised to accept these Terms on its behalf. We may refuse registration or restrict or suspend access where we reasonably believe an account is being used fraudulently, unlawfully or in breach of these Terms.'
  ]},
  { id: 'responsibilities', title: 'Your Responsibilities', paragraphs: [
    'Use the Services only for lawful purposes and in the way each feature is intended to be used. You are responsible for ensuring submitted information is accurate and that you have the permissions, notices, consents and other legal authority needed to process it.',
    'You must comply with applicable privacy, employment, equality and anti-discrimination laws when using the Services. Do not engage in discriminatory or fraudulent hiring, impersonation, harassment, or use candidate information for unrelated purposes.',
    'Do not attempt unauthorised access, interfere with security, introduce malicious code, scrape platform data, reverse engineer the Services, or use them to create a competing product.'
  ]},
  { id: 'candidate-data', title: 'Candidate and Recruitment Data', paragraphs: [
    'Information submitted through the Services may include job descriptions, CVs and resumes, applications, assessment and interview information, recruiter notes, candidate scores and other recruitment-related information (“User Data”).',
    'You retain ownership of User Data you submit. You grant Pincef a limited licence to host, process, display and secure that information only as needed to provide the Services. You must have the rights and permissions needed to submit candidate information.',
    'You remain responsible for recruitment decisions. The Services do not guarantee a candidate’s suitability, qualifications or legal eligibility.'
  ]},
  { id: 'intelligent-features', title: 'Automated Processing and Intelligent Features', paragraphs: [
    '“Intelligent Features” means the automated analysis tools in the Services that use algorithms and machine-learning techniques to parse CVs, summarise profiles, match and rank candidates, assess competencies, compare candidates and generate reports.',
    'Outputs from the Intelligent Features may contain errors, omissions or bias. Review and verify recommendations before relying on them. Do not use automated outputs as the sole basis for a hiring decision. Hiring teams remain responsible for final employment decisions.',
    'The Services do not guarantee that the Intelligent Features will identify the best candidate or achieve a particular hiring outcome. Models may reflect limitations or bias in their data; complete accuracy or fairness is not guaranteed. You are responsible for using outputs in compliance with applicable employment and anti-discrimination laws.'
  ]},
  { id: 'fees', title: 'Subscriptions, Fees and Credits', paragraphs: [
    'Paid features are charged according to the plan and usage limits shown before purchase. Charges may relate to subscriptions, credits, CVs, candidates or jobs and are processed through the payment method provided.',
    'Plan features and credit allocations may change. We will give reasonable notice of material changes that affect active subscriptions where required. Fees and credits are non-refundable once made available or used, except where required by law or stated in an applicable policy. Credits may have expiry dates, reset cycles or other usage limits.',
    'Paid features may be suspended if applicable fees are not paid when due. Renewal, cancellation and billing-period terms will be shown at checkout or in the applicable subscription settings.'
  ]},
  { id: 'intellectual-property', title: 'Intellectual Property', paragraphs: [
    'Pincef and its licensors own the Services, including their software, branding, designs and underlying systems. Subject to these Terms, we grant you a limited, revocable, non-transferable licence to use the Services for your permitted recruitment or job-search purposes.',
    'You may not copy, modify, resell or reverse engineer the Services except where applicable law does not allow that restriction.'
  ]},
  { id: 'generated-content', title: 'Automatically Generated Content', paragraphs: [
    'Summaries, reports and recommendations are generated from the information available to the Services. We do not guarantee that generated content is original, accurate, complete or suitable for a particular purpose.',
    'You are responsible for reviewing and validating generated content before making decisions or sharing it externally.'
  ]},
  { id: 'privacy', title: 'Privacy and Data Protection', paragraphs: [
    'Our collection and use of personal information is described in our Privacy Policy. Depending on how the Services are used, we may rely on service providers for hosting, analytics, payments, processing and security, subject to appropriate arrangements.',
    'Where you determine why and how candidate information is processed, you are responsible for providing required privacy notices, establishing a lawful basis and meeting your obligations under applicable data-protection and employment laws.',
    'We use technical and organisational measures intended to protect information. No internet-based service can guarantee complete security.'
  ]},
  { id: 'third-party', title: 'Third-Party Services and Integrations', paragraphs: [
    'The Services may connect with third-party software where an integration is made available. Your use of those services may be governed by their own terms and privacy practices.',
    'Third-party services are outside our control. Their availability or performance may affect related features.'
  ]},
  { id: 'security', title: 'Security, Acceptable Use and Warranty Disclaimers', paragraphs: [
    'Do not disrupt the Services, attempt unauthorised access to another account, upload malicious code, or use the Services for unlawful recruitment, harassment, fraud, discrimination or other unlawful activity. We may investigate suspected violations and restrict access to protect the Services, users and others.',
    'To the maximum extent permitted by law, the Services are provided on an “as is” and “as available” basis. We do not warrant that they will meet every requirement, produce a particular recruitment outcome, operate without interruption or be free of errors.',
    'We do not guarantee the accuracy, completeness, reliability or availability of candidate information, automated outputs, rankings, recommendations, assessments or reports. You are responsible for deciding whether the Services suit your recruitment process and for independently verifying information important to your decisions.'
  ]},
  { id: 'availability', title: 'Service Availability', paragraphs: [
    'The Services may be unavailable from time to time because of maintenance, upgrades, technical failures or third-party outages. We may carry out scheduled or emergency maintenance when needed to maintain or improve the Services.'
  ]},
  { id: 'liability', title: 'Limitations of Liability', paragraphs: [
    'To the maximum extent permitted by applicable law, Pincef will not be liable for indirect, incidental, special, consequential, exemplary or punitive damages, including loss of profits, revenue, business opportunities, data, goodwill or anticipated savings arising from use of or inability to use the Services.',
    'We are not responsible for employment decisions, candidate conduct, inaccurate information provided by users, errors in automated outputs, third-party service failures or actions taken based on information provided through the Services.',
    'To the maximum extent permitted by law, our total aggregate liability relating to the Services or these Terms will not exceed the amount you paid us for the Services during the twelve months before the event giving rise to the claim. Nothing in these Terms excludes or limits liability that cannot lawfully be excluded or limited.'
  ]},
  { id: 'indemnification', title: 'Indemnification', paragraphs: [
    'To the extent permitted by law, you agree to indemnify Pincef, its officers, employees, contractors and service providers against claims, losses, liabilities, damages, costs and reasonable expenses arising from your misuse of the Services, breach of these Terms or applicable law, or failure to obtain the rights, permissions, notices or lawful basis needed to process information you submit.'
  ]},
  { id: 'termination', title: 'Suspension and Termination', paragraphs: [
    'You may stop using the Services and cancel a subscription through the available cancellation process. We may suspend or terminate access if you breach these Terms, fail to pay fees, misuse the Services, or create legal or security risks. We may modify or discontinue parts of the Services for business, technical or legal reasons.',
    'When your account ends, your right to use the Services ceases unless continued access is legally required or expressly granted. Terms that by their nature should continue after termination remain in effect, including provisions about intellectual property, disclaimers, liability, indemnification, disputes and unpaid fees.'
  ]},
  { id: 'data-after-termination', title: 'Data Following Termination', paragraphs: [
    'After account termination, we handle information under our Privacy Policy and applicable data-protection requirements. Export information you need before ending your account where export functionality is available.',
    'You may request deletion of information associated with your account where legally and technically appropriate. Some information may need to be retained for legal, regulatory, security, fraud-prevention, dispute-resolution or legitimate business purposes.'
  ]},
  { id: 'updates', title: 'Updates to These Terms', paragraphs: [
    'We may update these Terms to reflect changes to the Services, technology, business practices or legal requirements. Updated Terms take effect on the date stated in the notice.',
    'Where required, we will give reasonable notice of material changes through the Services, by email or another appropriate method. Continued use after the effective date constitutes acceptance to the extent permitted by law.'
  ]},
  { id: 'feedback', title: 'Feedback', paragraphs: [
    'We welcome feedback, suggestions and ideas about the Services. By submitting feedback, you grant Pincef a worldwide, royalty-free right to use, reproduce, modify and incorporate it into the Services without compensation, provided we do not disclose confidential information identifying you or your organisation without appropriate permission.'
  ]},
  { id: 'governing-law', title: 'Governing Law and Dispute Resolution', paragraphs: [
    'These Terms are governed by the laws of the Federal Republic of Nigeria. The parties should first try to resolve disputes through good-faith discussions and may attempt mediation if those discussions do not resolve the matter.',
    'Any unresolved dispute may be referred to arbitration in Nigeria under the Arbitration and Mediation Act 2023. These steps do not prevent either party from seeking urgent court relief where necessary.'
  ]},
  { id: 'international-accessibility', title: 'International Users and Accessibility', paragraphs: [
    'The Services may be accessed outside Nigeria. You are responsible for complying with laws that apply to your use of the Services and processing of personal information. Mandatory local rights that cannot legally be excluded remain unaffected.',
    'We aim to make the Services reasonably accessible across commonly supported devices and browsers and may continue to improve accessibility and compatibility. We cannot guarantee compatibility with every device, browser, assistive technology or operating environment.'
  ]},
  { id: 'general-contact', title: 'General Provisions and Contact Us', paragraphs: [
    'These Terms, our Privacy Policy and applicable payment terms form the agreement between you and Pincef about your use of the Services. If a provision is unenforceable, it will be limited to the minimum extent necessary and the remaining provisions will continue. A delay in enforcing a provision is not a waiver. You may not transfer your rights or obligations without our written consent. We may assign our rights as part of a merger, restructuring or sale of assets.',
    'Questions about these Terms, the Services, your account or a legal matter? Contact us using the details below.'
  ]},
];

export default function TermsContent() {
  const [activeSection, setActiveSection] = useState(SECTIONS[0].id);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { if (entry.isIntersecting) setActiveSection(entry.target.id); });
    }, { rootMargin: '-100px 0px -60% 0px', threshold: 0.1 });
    SECTIONS.forEach(({ id }) => { const element = document.getElementById(id); if (element) observer.observe(element); });
    return () => observer.disconnect();
  }, []);

  const filteredSections = SECTIONS.filter((section) => section.title.toLowerCase().includes(searchQuery.toLowerCase()));
  const copySectionLink = async (id: string) => {
    try { await navigator.clipboard.writeText(`${window.location.origin}/terms#${id}`); setCopiedId(id); window.setTimeout(() => setCopiedId(null), 2000); } catch { setCopiedId(null); }
  };

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#14141f]">
      <Header />
      <main className="flex-1">
        <section className="border-b border-gray-200 bg-gradient-to-b from-orange-50 via-orange-50/40 to-white py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <p className="mb-4 text-xs font-semibold text-gray-500">Home › Legal &amp; Privacy</p>
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="rounded-full border border-orange-200 bg-orange-50 px-3 py-1 font-semibold uppercase tracking-wider text-[#f2622a]">Legal document</span>
              <span className="rounded-full border border-gray-200 bg-white px-3 py-1 text-gray-600">Effective: {EFFECTIVE_DATE}</span>
              <span className="rounded-full border border-gray-200 bg-white px-3 py-1 text-gray-600">Last updated: {LAST_UPDATED}</span>
              <button type="button" onClick={() => window.print()} className="rounded-full border border-gray-200 bg-white px-3 py-1 text-gray-700 hover:border-[#f2622a] hover:text-[#f2622a]">Print Policy</button>
            </div>
            <h1 className="mt-4 text-3xl font-extrabold uppercase tracking-tight text-gray-950 sm:text-5xl" style={{ fontFamily: 'var(--font-manrope)' }}>Terms of Service</h1>
            <p className="mt-4 max-w-3xl text-sm leading-7 text-gray-600 sm:text-base">These Terms explain the conditions for using Pincef TalentBridge, including recruitment tools, candidate information and automated decision-support features.</p>
            <Link href="/privacy" className="mt-5 inline-block text-sm font-semibold text-[#f2622a] hover:underline">Read our Privacy Policy</Link>
          </div>
        </section>

        <section className="py-10 sm:py-14">
          <div className="mx-auto grid max-w-7xl items-start gap-8 px-4 sm:px-6 lg:grid-cols-[280px_1fr] lg:px-8">
            <aside className="sticky top-24 hidden rounded-2xl border border-gray-200 bg-gray-50 p-5 shadow-sm lg:block">
              <div className="flex items-center justify-between border-b border-gray-200 pb-3"><h2 className="text-sm font-bold text-gray-900">Table of Contents</h2><span className="text-xs text-gray-500">{SECTIONS.length} Sections</span></div>
              <input type="search" placeholder="Search terms..." value={searchQuery} onChange={(event) => setSearchQuery(event.target.value)} className="mt-3 w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-xs text-gray-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#f2622a]" />
              <nav aria-label="Terms sections" className="mt-3 max-h-[calc(100vh-300px)] space-y-1 overflow-y-auto">
                {filteredSections.map((section) => <a key={section.id} href={`#${section.id}`} className={`block rounded-lg px-2.5 py-2 text-xs transition ${activeSection === section.id ? 'bg-orange-50 font-semibold text-[#f2622a]' : 'text-gray-600 hover:bg-gray-100'}`}>{String(SECTIONS.indexOf(section) + 1).padStart(2, '0')} &nbsp; {section.title}</a>)}
              </nav>
              <div className="mt-5 rounded-xl border border-orange-200 bg-orange-50 p-3 text-xs text-gray-700"><p className="font-bold text-[#f2622a]">Legal questions?</p><a href={`mailto:${CONTACT_EMAIL}`} className="mt-2 inline-block font-semibold underline">{CONTACT_EMAIL}</a></div>
            </aside>

            <div className="space-y-5">
              {SECTIONS.map((section, index) => <section key={section.id} id={section.id} className="scroll-mt-28 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
                <div className="flex items-start justify-between gap-4"><div className="flex items-start gap-3"><span className="flex h-8 w-10 shrink-0 items-center justify-center rounded-lg border border-orange-200 bg-orange-50 text-xs font-bold text-[#f2622a]">{String(index + 1).padStart(2, '0')}</span><h2 className="text-lg font-bold uppercase leading-snug text-gray-950 sm:text-xl" style={{ fontFamily: 'var(--font-manrope)' }}>{section.title}</h2></div><button type="button" onClick={() => copySectionLink(section.id)} aria-label={`Copy link to ${section.title}`} className="shrink-0 text-xs text-gray-500 hover:text-[#f2622a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#f2622a]">{copiedId === section.id ? 'Copied' : 'Copy link'}</button></div>
                <div className="mt-5 space-y-4 text-sm leading-7 text-gray-700">{section.paragraphs.map((paragraph, paragraphIndex) => <p key={paragraphIndex}>{paragraph}</p>)}{section.id === 'general-contact' && <address className="not-italic"><p><strong>Company:</strong> Pincef TalentBridge</p><p><strong>Email:</strong> <a className="text-[#f2622a] underline" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></p><p><strong>Phone:</strong> <a className="text-[#f2622a] underline" href={`tel:${CONTACT_PHONE.replaceAll(' ', '')}`}>{CONTACT_PHONE}</a></p><p><strong>Address:</strong> {CONTACT_ADDRESS}</p></address>}</div>
              </section>)}
              <Link href="#top" onClick={(event) => { event.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="block pt-2 text-center text-sm font-semibold text-[#f2622a] hover:underline">Back to Top of Terms</Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
