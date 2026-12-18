import { useState } from 'react';
import { ABOUT_POINTS, ASSETS } from '../data/gitaData';
import { CornerMotif, LotusMark, SacredDivider } from './SacredOrnament';

export function AboutSection() {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="py-20 sm:py-28 bg-[#FAF5EB] border-b border-[#D7C39F]/50"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-14 sm:mb-16">
          <p className="font-body text-[12px] tracking-[0.2em] text-[#B84A14] mb-3">
            Introduction · Sacred Heritage
          </p>
          <h2
            id="about-heading"
            className="font-display font-semibold text-[#2A1A10] text-[clamp(2rem,3.6vw,3rem)] leading-[1.15]"
          >
            The Divine Knowledge of Bhagavad Gita
          </h2>
          <SacredDivider className="mt-6" />
        </div>

        {/* Balanced Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Classical Painting Frame */}
          <div className="lg:col-span-6 flex flex-col">
            <div className="relative p-3 sm:p-4 bg-[#F2E9D8] border border-[#C9A255]/55 flex-1 flex flex-col">
              <CornerMotif className="absolute top-1.5 left-1.5" />
              <CornerMotif className="absolute top-1.5 right-1.5 rotate-90" />
              <CornerMotif className="absolute bottom-1.5 left-1.5 -rotate-90" />
              <CornerMotif className="absolute bottom-1.5 right-1.5 rotate-180" />

              <div className="relative w-full aspect-[4/3] lg:h-full overflow-hidden bg-[#2A1A10]">
                {!imgFailed ? (
                  <img
                    src={ASSETS.aboutDialogue}
                    alt="Lord Krishna imparting divine wisdom to Arjuna inside the gilded chariot"
                    referrerPolicy="no-referrer"
                    onError={() => setImgFailed(true)}
                    className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#2A1A10] to-[#4A250E] text-[#DFBA74]">
                    <LotusMark className="w-12 h-12 mb-3" />
                    <span className="font-sanskrit text-xl text-[#FAF5EB]">
                      गीता सुगीता कर्तव्या
                    </span>
                  </div>
                )}
              </div>
            </div>
            <p className="font-display italic text-[14px] text-[#6B4E37] mt-3.5 text-center sm:text-left">
              Lord Krishna counseling Arjuna at the dawn of Kurukshetra · Bhishma
              Parva of the Mahabharata
            </p>
          </div>

          {/* 4 Essential Questions */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="font-body text-[16px] leading-[1.8] text-[#462D1D] mb-8">
              Spoken as an intimate conversation amidst the silence before
              battle, Shrimad Bhagavad Gita transcends time, culture, and
              circumstance. Its verses illumine the enduring harmony between
              thoughtful action, loving devotion, and spiritual truth.
            </p>

            <div className="divide-y divide-[#D7C39F]/70 border-t border-b border-[#D7C39F]/70">
              {ABOUT_POINTS.map((item) => (
                <div key={item.number} className="py-5 sm:py-6 flex gap-5">
                  <span className="font-display text-[22px] font-semibold text-[#B88A3B] tabular-nums leading-none pt-1 shrink-0">
                    {item.number}
                  </span>
                  <div>
                    <h3 className="font-display text-[22px] font-semibold text-[#2A1A10] leading-[1.25]">
                      {item.question}
                    </h3>
                    <p className="font-body text-[14.5px] sm:text-[15px] leading-[1.7] text-[#462D1D]/90 mt-1.5">
                      {item.answer}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-2 text-[13px] font-body text-[#6B4E37]">
              <span className="tabular-nums">18 Adhyayas (Chapters)</span>
              <span aria-hidden="true" className="text-[#B88A3B]">·</span>
              <span className="tabular-nums">700 Sacred Shlokas</span>
              <span aria-hidden="true" className="text-[#B88A3B]">·</span>
              <span>Bhishma Parva, Mahabharata</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
