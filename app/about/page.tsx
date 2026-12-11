import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import { ROLE_SELECTION_URL } from '../../lib/routes';

export const metadata: Metadata = {
  title: 'About Us | Pincef TalentBridge',
  description:
    'Meet Pincef TalentBridge: an intelligent recruitment platform built to make hiring simpler, faster, and more human.',
};

const values = [
  {
    letter: 'B',
    name: 'Bold innovation',
    description:
      'We embrace technology and innovation to simplify recruitment and create smarter hiring experiences.',
  },
  {
    letter: 'D',
    name: 'Development',
    description:
      'We help organizations identify growth-oriented talent with the potential to develop alongside their business.',
  },
  {
    letter: 'E',
    name: 'Excellence',
    description:
      'We pursue exceptional quality and continuous improvement in every hire.',
  },
  {
    letter: 'R',
    name: 'Reliability',
    description:
      'We aim to deliver trusted, efficient, and transparent solutions employers and job seekers can depend on.',
  },
  {
    letter: 'G',
    name: 'Growth',
    description:
      'We support organizational growth by connecting businesses with talent through technology-powered recruitment.',
  },
  {
    letter: 'I',
    name: 'Integrity',
    description:
      'We uphold honesty, fairness, and professionalism in every connection we make.',
  },
];

const outcomes = [
  'Reduce the manual effort involved in reviewing CVs.',
  'Help recruiters identify candidates whose qualifications align with job requirements.',
  'Make candidate information easier to compare and evaluate.',
  'Support more structured recruitment workflows.',
  'Improve visibility into candidate progress and hiring activities.',
  'Give recruitment teams more time to focus on people, not just paperwork.',
];

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#14141f]">
      <Header />
      <main className="flex-1">
        <section className="relative overflow-hidden bg-grid-light bg-[#f8f9fd] px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1fr_.95fr]">
            <div className="about-reveal">
              <p className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[#fd7122]">
                <span className="h-2 w-2 rounded-full bg-[#fd7122]" aria-hidden="true" />
                Who we are
              </p>
              <h1
                className="mt-6 max-w-2xl text-4xl font-extrabold leading-tight tracking-tight text-gray-950 sm:text-5xl lg:text-6xl"
                style={{ fontFamily: 'var(--font-manrope)' }}
              >
                Great hiring starts with <span className="text-[#fd7122]">people.</span>
              </h1>
              <p className="mt-6 max-w-xl text-base leading-7 text-[#4b4f60] sm:text-lg">
                Pincef TalentBridge brings employers and exceptional talent together with practical recruitment technology. We make the process clearer and easier to manage, while keeping people at the centre of every hiring decision.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link href={ROLE_SELECTION_URL} className="rounded-lg bg-[#fd7122] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#e65e12]">
                  Get Started
                </Link>
                <Link href="/#contact" className="rounded-lg border border-[#77767f] bg-transparent px-6 py-3 text-sm font-semibold text-gray-900 transition hover:bg-white">
                  Talk to Our Team
                </Link>
              </div>
              <p className="mt-10 border-l-2 border-[#fd7122] pl-4 text-sm font-medium leading-6 text-gray-600">
                Technology can make recruitment more efficient. People make it meaningful.
              </p>
            </div>
            <div className="about-reveal about-reveal-late relative mx-auto w-full max-w-xl lg:justify-self-end">
              <div className="absolute -right-3 -top-3 h-24 w-24 rounded-full bg-[#fd7122] sm:-right-5 sm:-top-5" aria-hidden="true" />
              <div className="absolute -bottom-4 -left-4 h-28 w-28 rounded-full border-[14px] border-[#f7b924] sm:-bottom-6 sm:-left-6" aria-hidden="true" />
              <div className="relative overflow-hidden rounded-2xl border border-white bg-white p-2 shadow-xl">
                <Image
                  src="/recruiters1.png"
                  alt="Recruitment team reviewing candidate information together"
                  width={590}
                  height={590}
                  className="aspect-[1.08/1] w-full rounded-xl object-cover"
                  priority
                />
              </div>
              <div className="absolute -bottom-5 right-4 rounded-xl border border-gray-100 bg-white px-5 py-3 shadow-lg sm:right-8">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#fd7122]">People first</p>
                <p className="mt-1 text-sm font-bold text-[#14183d]">Human judgment, always.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-2">
            <article className="rounded-xl border border-gray-200 bg-[#f8f9fd] p-7 sm:p-9">
              <p className="text-xs font-bold uppercase tracking-widest text-[#fd7122]">Our vision</p>
              <h2 className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl" style={{ fontFamily: 'var(--font-manrope)' }}>
                A better way to find the right talent
              </h2>
              <p className="mt-4 text-base leading-7 text-gray-600">
                To become the leading tech recruitment platform where businesses effortlessly discover the right talent.
              </p>
            </article>
            <article className="rounded-xl bg-[#14183d] p-7 text-white sm:p-9">
              <p className="text-xs font-bold uppercase tracking-widest text-[#fd7122]">Our mission</p>
              <h2 className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl" style={{ fontFamily: 'var(--font-manrope)' }}>
                Make recruitment work better for everyone
              </h2>
              <p className="mt-4 text-base leading-7 text-white/75">
                To transform the future of recruitment by seamlessly connecting employers with exceptional talent through innovative technology.
              </p>
            </article>
          </div>
        </section>

        <section className="border-y border-gray-100 bg-[#edeef2]">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[.8fr_1.2fr] lg:px-8">
            <div className="max-w-md">
              <p className="text-xs font-bold uppercase tracking-widest text-[#fd7122]">How we think about impact</p>
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl" style={{ fontFamily: 'var(--font-manrope)' }}>
                More time for people, less time on paperwork.
              </h2>
              <p className="mt-5 leading-7 text-[#4b4f60]">
                We believe recruitment technology should help organizations make better use of their time and resources while creating a clearer, more consistent experience for candidates.
              </p>
              <p className="mt-4 leading-7 text-[#4b4f60]">
                Intelligent technology is a support tool, not a replacement for human judgment. Hiring decisions should remain accountable, thoughtful, and informed by relevant evidence.
              </p>
            </div>
            <ul className="grid gap-3 sm:grid-cols-2">
              {outcomes.map((outcome) => (
                <li key={outcome} className="flex gap-3 rounded-xl border border-gray-200 bg-white p-4 text-sm leading-6 text-gray-700">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-orange-50 text-sm font-bold text-[#fd7122]" aria-hidden="true">✓</span>
                  {outcome}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-[#fd7122]">What guides us</p>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl" style={{ fontFamily: 'var(--font-manrope)' }}>
              Our core values
            </h2>
            <p className="mt-4 leading-7 text-gray-600">
              They shape how we build our platform and how we connect employers and job seekers.
            </p>
          </div>
          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((value) => (
              <article key={value.letter} className="rounded-xl border border-gray-200/90 bg-white p-6 shadow-xs transition hover:border-gray-300 hover:shadow-md">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-orange-100 bg-orange-50 text-lg font-extrabold text-[#fd7122]">
                  {value.letter}
                </div>
                <h3 className="mt-5 text-lg font-bold capitalize text-[#14141f]">{value.name}</h3>
                <p className="mt-2 text-sm leading-6 text-gray-600">{value.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="border-y border-white/10 bg-[#14183d] px-4 py-16 text-center text-white sm:px-6 sm:py-20">
          <p className="text-xs font-bold uppercase tracking-widest text-[#fd7122]">Build a better hiring workflow</p>
          <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-extrabold tracking-tight sm:text-4xl" style={{ fontFamily: 'var(--font-manrope)' }}>
            Find the people who help your organization grow.
          </h2>
          <Link
            href={ROLE_SELECTION_URL}
            className="mt-7 inline-flex rounded-lg bg-[#fd7122] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#e65e12]"
          >
            Start with Pincef
          </Link>
        </section>
      </main>
      <Footer />
    </div>
  );
}
