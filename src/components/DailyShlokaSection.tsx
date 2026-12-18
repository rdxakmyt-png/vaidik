import { useState } from 'react';
import { ChevronLeft, ChevronRight, Copy, Check } from 'lucide-react';
import { ASSETS, DAILY_SHLOKAS } from '../data/gitaData';
import { CornerMotif, LotusMark, SacredDivider } from './SacredOrnament';

export function DailyShlokaSection() {
  const [index, setIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);

  const shloka = DAILY_SHLOKAS[index];

  const handlePrev = () => {
    setIndex((prev) => (prev - 1 + DAILY_SHLOKAS.length) % DAILY_SHLOKAS.length);
  };

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % DAILY_SHLOKAS.length);
  };

  const handleCopy = async () => {
    const text = `${shloka.sanskrit}\n\nहिन्दी अर्थ: ${shloka.hindi}\n\nEnglish Meaning: ${shloka.english}\n— ${shloka.reference}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="daily-shloka"
      aria-labelledby="shloka-heading"
      className="py-20 sm:py-28 bg-[#F2E9D8]"
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="text-center mb-12">
          <p className="font-body text-[12px] tracking-[0.2em] text-[#B84A14] mb-3">
            आज का श्लोक · Daily Contemplation
          </p>
          <h2
            id="shloka-heading"
            className="font-display font-semibold text-[#2A1A10] text-[clamp(2rem,3.6vw,3rem)] leading-[1.15]"
          >
            Shloka of the Day
          </h2>
          <SacredDivider className="mt-6" />
        </div>

        {/* Parchment Reading Card */}
        <article className="relative overflow-hidden border border-[#C9A255]/70 rounded-sm bg-[#FAF5EB] shadow-lg shadow-[#2A1A10]/8">
          {!imgFailed && (
            <img
              src={ASSETS.shlokaBackdrop}
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="absolute inset-0 w-full h-full object-cover opacity-55 pointer-events-none"
            />
          )}

          {/* Subtle warm wash for crisp reading contrast */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[#FAF5EB]/62 pointer-events-none"
          />

          <CornerMotif className="absolute top-3 left-3 w-7 h-7" />
          <CornerMotif className="absolute top-3 right-3 w-7 h-7 rotate-90" />
          <CornerMotif className="absolute bottom-3 left-3 w-7 h-7 -rotate-90" />
          <CornerMotif className="absolute bottom-3 right-3 w-7 h-7 rotate-180" />

          <div className="relative z-10 px-6 sm:px-12 lg:px-16 py-12 sm:py-14">
            {/* Reference Header */}
            <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[13px] font-body text-[#7A5D45] mb-7">
              <LotusMark className="w-4 h-4 text-[#B88A3B] shrink-0" />
              <span className="font-medium text-[#96390C]">
                {shloka.reference}
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-sanskrit text-[13px]">
                {shloka.chapterTitle}
              </span>
            </div>

            {/* Sanskrit Shloka */}
            <blockquote
              key={shloka.reference}
              className="text-center animate-gentle-fade"
            >
              <p className="font-sanskrit text-[22px] sm:text-[27px] lg:text-[30px] leading-[1.78] text-[#2A1A10] whitespace-pre-line font-medium">
                {shloka.sanskrit}
              </p>
            </blockquote>

            <div className="h-px w-24 bg-[#C9A255]/60 mx-auto my-8" aria-hidden="true" />

            {/* Hindi & English Meanings */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
              <div>
                <h3 className="font-body text-[12px] tracking-[0.16em] text-[#96390C] font-medium mb-2.5">
                  हिन्दी अर्थ
                </h3>
                <p className="font-sanskrit text-[16px] sm:text-[17px] leading-[1.85] text-[#2A1A10]">
                  {shloka.hindi}
                </p>
              </div>
              <div>
                <h3 className="font-body text-[12px] tracking-[0.16em] text-[#96390C] font-medium mb-2.5">
                  English Meaning
                </h3>
                <p className="font-body italic text-[15.5px] leading-[1.8] text-[#2A1A10]">
                  “{shloka.english}”
                </p>
              </div>
            </div>

            {/* Simple Explanation */}
            <div className="max-w-3xl mx-auto mt-8 pt-6 border-t border-[#D7C39F]/70 text-center">
              <h3 className="font-body text-[12px] tracking-[0.16em] text-[#7A5D45] font-medium mb-2">
                Simple Explanation
              </h3>
              <p className="font-body text-[15px] leading-[1.8] text-[#462D1D]">
                {shloka.explanation}
              </p>
            </div>

            {/* Controls */}
            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 max-w-3xl mx-auto pt-6 border-t border-[#D7C39F]/60">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous shloka"
                  className="inline-flex items-center justify-center w-10 h-10 border border-[#C9A255]/70 bg-[#FAF5EB] hover:bg-[#2A1A10] hover:text-[#FAF5EB] hover:border-[#2A1A10] text-[#2A1A10] rounded-sm transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B84A14]"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="px-2.5 font-body text-[13px] text-[#7A5D45] tabular-nums">
                  {index + 1} / {DAILY_SHLOKAS.length}
                </span>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next shloka"
                  className="inline-flex items-center justify-center w-10 h-10 border border-[#C9A255]/70 bg-[#FAF5EB] hover:bg-[#2A1A10] hover:text-[#FAF5EB] hover:border-[#2A1A10] text-[#2A1A10] rounded-sm transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B84A14]"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-2 px-4 py-2 border border-[#C9A255]/70 bg-[#FAF5EB] hover:border-[#96390C] text-[#462D1D] hover:text-[#96390C] rounded-sm font-body text-[13px] transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B84A14]"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#96390C]" aria-hidden="true" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    Copy Shloka
                  </>
                )}
              </button>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
