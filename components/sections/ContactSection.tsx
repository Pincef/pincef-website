import React from 'react';

const CONTACT_EMAIL = 'customerservice@pinceftalentbridge.com';
const WHATSAPP_NUMBER = '2347033466787';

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
          <a
            href={`mailto:${CONTACT_EMAIL}?subject=Pincef%20TalentBridge%20enquiry`}
            className="mt-8 inline-block rounded-lg bg-[#f2622a] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#d94f1c] active:scale-[0.98]"
          >
            {CONTACT_EMAIL}
          </a>
          <div>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block rounded-lg bg-[#25D366] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#1fb957] active:scale-[0.98]"
            >
              Chat with us on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
