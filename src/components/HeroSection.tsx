import { useState } from 'react';
import { ArrowRight, Compass } from 'lucide-react';
import { ASSETS } from '../data/gitaData';
import { LotusMark } from './SacredOrnament';

interface HeroSectionProps {
  onExplore: () => void;
  onDiscover: () => void;
}

export function HeroSection({ onExplore, onDiscover }: HeroSectionProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section
      id="home"
      aria-label="Shrimad Bhagavad Gita Hero"
      className="relative min-h-[100svh] flex items-center bg-[#1F120A] overflow-hidden pt-[72px]"
    >
      {/* Background Traditional Artwork */}
      {!imgFailed ? (
        <img
          src={ASSETS.heroKrishna}
          alt="Lord Krishna guiding Arjuna on the golden chariot at Kurukshetra at dawn"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="absolute inset-0 w-full h-full object-cover object-[72%_center] sm:object-[68%_center] lg:object-center scale-[1.01]"
        />
      ) : (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-br from-[#2B170B] via-[#1F120A] to-[#4A250E]"
        />
      )}

      {/* Measured Contrast Scrim keeping Krishna & Arjuna luminous on the right */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#190E07]/95 via-[#1F120A]/78 to-[#1F120A]/22"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#1F120A]/90 via-transparent to-[#1F120A]/35"
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-14 sm:py-20 lg:py-24 w-full">
        <div className="max-w-2xl">
          <div className="flex items-center gap-3 mb-5 animate-fade-rise">
            <span className="h-px w-8 bg-[#DFBA74]/75" aria-hidden="true" />
            <span className="font-body text-[12px] sm:text-[13px] tracking-[0.18em] text-[#DFBA74]">
              Sacred Dialogue of Kurukshetra
            </span>
          </div>

          <h1 className="font-sanskrit font-semibold text-[#FAF5EB] text-[clamp(2.5rem,5.2vw,4.35rem)] leading-[1.18] tracking-[0.01em] animate-fade-rise drop-shadow-sm">
            श्रीमद्भगवद्गीता
          </h1>

          <p className="font-display italic font-medium text-[#DFBA74] text-[clamp(1.65rem,3vw,2.45rem)] leading-[1.2] mt-2 animate-fade-rise-delay-1">
            The Eternal Wisdom of Life
          </p>

          <p className="font-body text-[15.5px] sm:text-[17px] leading-[1.75] text-[#F2E9D8]/90 mt-5 max-w-[56ch] animate-fade-rise-delay-1">
            Discover the divine teachings of Lord Krishna and explore the
            timeless wisdom that guides humanity towards truth, peace and a
            meaningful life.
          </p>

          {/* Primary Actions */}
          <div className="mt-8 flex flex-wrap items-center gap-4 animate-fade-rise-delay-2">
            <button
              type="button"
              onClick={onExplore}
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-[#B84A14] hover:bg-[#9E3D0F] text-[#FAF5EB] border border-[#DFBA74]/45 rounded-sm font-body text-[14px] font-medium tracking-[0.03em] transition-all duration-200 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFBA74]"
            >
              Explore Bhagavad Gita
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onDiscover}
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-[#1F120A]/45 hover:bg-[#FAF5EB]/10 text-[#FAF5EB] border border-[#DFBA74]/55 rounded-sm font-body text-[14px] font-medium tracking-[0.03em] backdrop-blur-xs transition-all duration-200 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFBA74]"
            >
              <Compass className="w-4 h-4 text-[#DFBA74]" aria-hidden="true" />
              Discover Its Wisdom
            </button>
          </div>

          {/* Authentic Hero Sanskrit Shloka */}
          <div className="mt-12 pt-7 border-t border-[#DFBA74]/25 max-w-xl animate-fade-rise-delay-2">
            <div className="flex items-center gap-2.5 text-[#DFBA74]/90 text-[12px] tracking-[0.12em] font-body mb-3">
              <LotusMark className="w-4 h-4 shrink-0" />
              <span>Shrimad Bhagavad Gita</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">Chapter 2, Verse 47</span>
            </div>
            <p className="font-sanskrit text-[19px] sm:text-[21px] leading-[1.7] text-[#FAF5EB]">
              कर्मण्येवाधिकारस्ते मा फलेषु कदाचन ।
              <br />
              मा कर्मफलहेतुर्भूर्मा ते सङ्गोऽस्त्वकर्मणि ॥
            </p>
            <p className="font-display italic text-[16px] sm:text-[17px] leading-[1.6] text-[#F2E9D8]/85 mt-3">
              “You have a right to perform your duty alone, never to the fruits
              of action. Never consider yourself the cause of results, nor grow
              attached to inaction.”
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
