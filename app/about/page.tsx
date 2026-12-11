import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import { ROLE_SELECTION_URL } from '../../lib/routes';

export const metadata: Metadata = {
  title: 'About Us | Pincef TalentBridge',
  description:
    'Meet Pincef TalentBridge: an AI-powered recruitment platform built to make hiring simpler, faster, and more human.',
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
        <section className="relative overflow-hidden bg-grid-light bg-[#f8f9fd] px-4 pb-16 pt-16 text-center sm:px-6 sm:pb-24 sm:pt-24 lg:px-8">
          <div className="mx-auto max-w-5xl">
            <p className="text-xs font-bold uppercase tracking-widest text-[#fd7122]">
              About Pincef TalentBridge
            </p>
            <h1
              className="mx-auto mt-4 max-w-4xl text-4xl font-extrabold leading-tight tracking-tight text-gray-950 sm:text-5xl lg:text-6xl"
              style={{ fontFamily: 'var(--font-manrope)' }}
            >
              Smarter Recruitment. Better Workflows. <span className="text-[#fd7122]">Human-led Hiring.</span>
            </h1>
            <p className="mx-auto mt-6 max-w-3xl text-base leading-7 text-[#4b4f60] sm:text-lg">
              We are an AI-powered recruitment platform designed to make hiring simpler, faster,
              and more effective. We bring practical recruitment workflows together so teams can
              spend less time on repetitive tasks and more time making thoughtful decisions.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link href={ROLE_SELECTION_URL} className="rounded-lg bg-[#fd7122] px-6 py-3 text-sm font-semibold text-white hover:bg-[#e65e12]">
                Get Started
              </Link>
              <Link href="/#contact" className="rounded-lg border border-[#77767f] bg-transparent px-6 py-3 text-sm font-semibold text-gray-900 hover:bg-white">
                Talk to Our Team
              </Link>
            </div>
            <div className="relative mx-auto mt-12 max-w-5xl overflow-hidden rounded-xl shadow-xl">
              <Image
                src="/recruiters1.png"
                alt="Recruitment team reviewing candidate information together"
                width={590}
                height={590}
                className="aspect-[16/9] w-full object-cover"
                priority
              />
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
                AI is a support tool, not a replacement for human judgment. Hiring decisions should remain accountable, thoughtful, and informed by relevant evidence.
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
