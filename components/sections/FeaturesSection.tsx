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

      </div>
    </div>
  );
}

