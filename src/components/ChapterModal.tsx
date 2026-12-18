import { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { CHAPTERS, ChapterInfo } from '../data/gitaData';
import { CornerMotif, LotusMark } from './SacredOrnament';

interface ChapterModalProps {
  chapter: ChapterInfo | null;
  onClose: () => void;
  onSelectChapter: (chapter: ChapterInfo) => void;
}

export function ChapterModal({
  chapter,
  onClose,
  onSelectChapter,
}: ChapterModalProps) {
  useEffect(() => {
    if (!chapter) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [chapter, onClose]);

  if (!chapter) return null;

  const currentIdx = CHAPTERS.findIndex((c) => c.number === chapter.number);
  const prevChapter = currentIdx > 0 ? CHAPTERS[currentIdx - 1] : null;
  const nextChapter =
    currentIdx < CHAPTERS.length - 1 ? CHAPTERS[currentIdx + 1] : null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="chapter-modal-title"
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-[#190E07]/75 backdrop-blur-sm animate-gentle-fade"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl max-h-[90svh] overflow-y-auto bg-[#FAF5EB] border border-[#C9A255]/75 rounded-sm shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <CornerMotif className="absolute top-2.5 left-2.5" />
        <CornerMotif className="absolute bottom-2.5 right-2.5 rotate-180" />

        {/* Sticky Modal Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 sm:px-8 py-4 bg-[#FAF5EB]/95 backdrop-blur-sm border-b border-[#D7C39F]/70">
          <div className="flex items-center gap-2.5 text-[12.5px] font-body text-[#7A5D45]">
            <LotusMark className="w-4 h-4 text-[#B88A3B] shrink-0" />
            <span className="font-medium text-[#B84A14] tabular-nums">
              Chapter {String(chapter.number).padStart(2, '0')}
            </span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{chapter.verses} Verses</span>
            <span aria-hidden="true" className="hidden sm:inline">·</span>
            <span className="hidden sm:inline">{chapter.division}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close chapter preview"
            className="w-9 h-9 inline-flex items-center justify-center rounded-sm border border-[#D7C39F] text-[#2A1A10] hover:bg-[#2A1A10] hover:text-[#FAF5EB] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B84A14]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="px-6 sm:px-10 py-8 sm:py-10">
          <h2
            id="chapter-modal-title"
            className="font-sanskrit text-[28px] sm:text-[32px] font-semibold text-[#2A1A10] leading-[1.3]"
          >
            {chapter.sanskritName}
          </h2>
          <p className="font-display italic text-[20px] text-[#96390C] mt-1">
            {chapter.transliteration} — {chapter.englishName}
          </p>

          <p className="font-body text-[15.5px] leading-[1.8] text-[#462D1D] mt-5">
            {chapter.summary}
          </p>

          {/* Featured Authentic Shloka */}
          <div className="mt-8 p-6 sm:p-7 bg-[#F2E9D8] border border-[#C9A255]/55 rounded-sm">
            <p className="font-body text-[12px] tracking-[0.16em] text-[#96390C] font-medium mb-3">
              Selected Verse · Bhagavad Gita {chapter.keyShloka.reference}
            </p>
            <p className="font-sanskrit text-[20px] sm:text-[22px] leading-[1.78] text-[#2A1A10] whitespace-pre-line font-medium">
              {chapter.keyShloka.sanskrit}
            </p>

            <div className="h-px bg-[#C9A255]/45 my-5" aria-hidden="true" />

            <div className="space-y-4">
              <div>
                <p className="font-body text-[11.5px] tracking-[0.14em] text-[#7A5D45] mb-1">
                  हिन्दी अर्थ
                </p>
                <p className="font-sanskrit text-[15.5px] leading-[1.8] text-[#2A1A10]">
                  {chapter.keyShloka.hindi}
                </p>
              </div>
              <div>
                <p className="font-body text-[11.5px] tracking-[0.14em] text-[#7A5D45] mb-1">
                  English Meaning
                </p>
                <p className="font-body italic text-[14.5px] leading-[1.75] text-[#2A1A10]">
                  “{chapter.keyShloka.english}”
                </p>
              </div>
            </div>
          </div>

          {/* Chapter Navigation Footer */}
          <div className="mt-8 pt-6 border-t border-[#D7C39F]/70 flex flex-wrap items-center justify-between gap-4">
            {prevChapter ? (
              <button
                type="button"
                onClick={() => onSelectChapter(prevChapter)}
                className="inline-flex items-center gap-1.5 font-body text-[13.5px] text-[#462D1D] hover:text-[#96390C] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                Ch. {prevChapter.number}: {prevChapter.transliteration}
              </button>
            ) : (
              <span />
            )}

            {nextChapter && (
              <button
                type="button"
                onClick={() => onSelectChapter(nextChapter)}
                className="inline-flex items-center gap-1.5 font-body text-[13.5px] font-medium text-[#96390C] hover:text-[#2A1A10] transition-colors cursor-pointer ml-auto"
              >
                Ch. {nextChapter.number}: {nextChapter.transliteration}
                <ChevronRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
