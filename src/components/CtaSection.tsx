import { useState } from 'react';
import { BookOpen } from 'lucide-react';
import { ASSETS } from '../data/gitaData';
import { SacredDivider } from './SacredOrnament';

interface CtaSectionProps {
  onStartReading: () => void;
}

export function CtaSection({ onStartReading }: CtaSectionProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section
      aria-labelledby="cta-heading"
      className="relative py-24 sm:py-32 bg-[#1F120A] overflow-hidden border-t border-[#DFBA74]/20"
    >
      {!imgFailed ? (
        <img
          src={ASSETS.ctaTempleDawn}
          alt="Ancient Indian sandstone temple colonnades along a tranquil river at golden dawn with floating diya lamps"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
      ) : (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-br from-[#2B170B] via-[#1F120A] to-[#4A250E]"
        />
      )}

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#1A0E07]/72 via-[#1F120A]/62 to-[#1A0E07]/82"
      />

      <div className="relative z-10 max-w-3xl mx-auto px-5 sm:px-8 text-center">
        <SacredDivider tone="light" className="mb-7" />

        <h2
          id="cta-heading"
          className="font-display font-semibold text-[#FAF5EB] text-[clamp(2.1rem,4vw,3.3rem)] leading-[1.15]"
        >
          Begin Your Journey Towards Wisdom
        </h2>

        <p className="font-body text-[16px] sm:text-[17.5px] leading-[1.75] text-[#F2E9D8]/92 mt-5 max-w-xl mx-auto">
          Explore the eternal knowledge of Shrimad Bhagavad Gita and discover
          the true meaning of life.
        </p>

        <div className="mt-9">
          <button
            type="button"
            onClick={onStartReading}
            className="inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-[#B84A14] hover:bg-[#9E3D0F] text-[#FAF5EB] border border-[#DFBA74]/55 rounded-sm font-body text-[15px] font-medium tracking-[0.04em] transition-all duration-200 cursor-pointer shadow-lg shadow-[#1F120A]/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFBA74]"
          >
            <BookOpen className="w-4 h-4" aria-hidden="true" />
            Read Bhagavad Gita
          </button>
        </div>
      </div>
    </section>
  );
}
