import React from 'react';

const CONTACT_EMAIL = 'customerservice@pinceftalentbridge.com';
const INQUIRY_FORM_URL = 'https://form.jotform.com/263537127429058';

export default function ContactSection() {
  return (
    <div id="contact" className="scroll-mt-20 border-t border-gray-100 bg-white">
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
          <h2
            className="text-3xl font-extrabold tracking-tight text-gray-950 sm:text-4xl"
            style={{ fontFamily: 'var(--font-manrope)' }}
          >
            Talk to our team
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm sm:text-base leading-relaxed text-gray-600">
            Book a demo, ask about Enterprise pricing, or get help with your account.
          </p>
          <iframe
            src={INQUIRY_FORM_URL}
            title="Pincef TalentBridge inquiry form"
            className="mt-8 h-[850px] w-full rounded-xl border border-gray-200 bg-white sm:h-[750px]"
          />
          <p className="mt-6 text-sm text-gray-600">Or email our team</p>
          <a
            href={`mailto:${CONTACT_EMAIL}?subject=Pincef%20TalentBridge%20enquiry`}
            className="mt-2 inline-block rounded-lg bg-[#f2622a] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#d94f1c] active:scale-[0.98]"
          >
            {CONTACT_EMAIL}
          </a>
        </div>
      </section>
    </div>
  );
}
