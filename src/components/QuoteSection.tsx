import { useState } from 'react';
import { ASSETS } from '../data/gitaData';
import { SacredDivider } from './SacredOrnament';

export function QuoteSection() {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section
      aria-label="Sacred Bhagavad Gita Verse"
      className="relative py-24 sm:py-32 bg-[#1F120A] overflow-hidden"
    >
      {!imgFailed ? (
        <img
          src={ASSETS.quoteBackdrop}
          alt="Sacred bansuri flute, peacock feather, lotus petals, and lit brass diya lamp on carved sandalwood"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
      ) : (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-br from-[#2B170B] via-[#1F120A] to-[#3E1F0F]"
        />
      )}

      {/* Measured Atmospheric Scrim */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[#190E07]/72"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#1F120A]/80 via-transparent to-[#1F120A]/85"
      />

      <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-8 text-center">
        <p className="font-body text-[12px] tracking-[0.2em] text-[#DFBA74] mb-5">
          Shrimad Bhagavad Gita · Chapter 4, Verses 7–8
        </p>

        <blockquote className="space-y-6">
          <p className="font-sanskrit text-[23px] sm:text-[30px] lg:text-[34px] leading-[1.82] text-[#FAF5EB] font-medium">
            यदा यदा हि धर्मस्य ग्लानिर्भवति भारत ।
            <br />
            अभ्युत्थानमधर्मस्य तदात्मानं सृजाम्यहम् ॥
            <br />
            <span className="block h-3" aria-hidden="true" />
            परित्राणाय साधूनां विनाशाय च दुष्कृताम् ।
            <br />
            धर्मसंस्थापनार्थाय सम्भवामि युगे युगे ॥
          </p>

          <SacredDivider tone="light" className="py-1" />

          <p className="font-sanskrit text-[17px] sm:text-[19.5px] leading-[1.9] text-[#F2E9D8]/95 max-w-2xl mx-auto">
            “हे भारत! जब-जब धर्म की हानि और अधर्म की वृद्धि होती है, तब-तब मैं
            स्वयं को प्रकट करता हूँ। साधुओं के उद्धार, दुष्कर्मियों के विनाश और
            धर्म की पुनर्स्थापना के लिए मैं प्रत्येक युग में प्रकट होता हूँ।”
          </p>
        </blockquote>
      </div>
    </section>
  );
}
