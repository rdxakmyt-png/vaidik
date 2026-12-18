import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { CHAPTERS, ChapterInfo, YogaDivision } from '../data/gitaData';
import { SacredDivider } from './SacredOrnament';

interface ChaptersSectionProps {
  onSelectChapter: (chapter: ChapterInfo) => void;
}

type FilterValue = 'All' | YogaDivision;

const FILTERS: { value: FilterValue; label: string; hint: string }[] = [
  { value: 'All', label: 'All 18 Chapters', hint: '700 Verses' },
  { value: 'Karma Yoga', label: 'Karma Yoga', hint: 'Ch. 1–6' },
  { value: 'Bhakti Yoga', label: 'Bhakti Yoga', hint: 'Ch. 7–12' },
  { value: 'Jnana Yoga', label: 'Jnana Yoga', hint: 'Ch. 13–18' },
];

export function ChaptersSection({ onSelectChapter }: ChaptersSectionProps) {
  const [activeFilter, setActiveFilter] = useState<FilterValue>('All');

  const visibleChapters =
    activeFilter === 'All'
      ? CHAPTERS
      : CHAPTERS.filter((ch) => ch.division === activeFilter);

  return (
    <section
      id="chapters"
      aria-labelledby="chapters-heading"
      className="py-20 sm:py-28 bg-[#F2E9D8] border-b border-[#D7C39F]/60"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* Heading */}
        <div className="max-w-3xl mx-auto text-center">
          <p className="font-body text-[12px] tracking-[0.2em] text-[#B84A14] mb-3">
            अष्टादश अध्यायाः · Eighteen Adhyayas
          </p>
          <h2
            id="chapters-heading"
            className="font-display font-semibold text-[#2A1A10] text-[clamp(2rem,3.6vw,3rem)] leading-[1.15]"
          >
            Explore the 18 Chapters
          </h2>
          <p className="font-body text-[16px] leading-[1.7] text-[#462D1D] mt-3 max-w-xl mx-auto">
            Discover the divine knowledge of every chapter of the Bhagavad Gita.
          </p>
          <SacredDivider className="mt-6" />
        </div>

        {/* Traditional Three-Fold Shatka Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter chapters by Yoga path"
          className="mt-10 flex flex-wrap items-center justify-center gap-2 sm:gap-3"
        >
          {FILTERS.map((filter) => {
            const isActive = activeFilter === filter.value;
            return (
              <button
                key={filter.value}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(filter.value)}
                className={`px-4 py-2 text-[13.5px] font-body transition-all duration-200 border rounded-sm cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B84A14] ${
                  isActive
                    ? 'bg-[#2A1A10] text-[#FAF5EB] border-[#2A1A10]'
                    : 'bg-[#FAF5EB]/70 text-[#462D1D] border-[#C9A255]/45 hover:border-[#B88A3B] hover:text-[#2A1A10]'
                }`}
              >
                <span>{filter.label}</span>
                <span
                  className={`ml-2 text-[11.5px] tabular-nums ${
                    isActive ? 'text-[#DFBA74]' : 'text-[#7A5D45]'
                  }`}
                >
                  {filter.hint}
                </span>
              </button>
            );
          })}
        </div>

        {/* 18 Chapters Grid */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleChapters.map((chapter) => {
            const paddedNumber = String(chapter.number).padStart(2, '0');
            return (
              <article
                key={chapter.number}
                className="group relative flex flex-col justify-between bg-[#FAF5EB] border border-[#C9A255]/50 hover:border-[#B88A3B] rounded-sm p-6 sm:p-7 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:shadow-[#2A1A10]/8"
              >
                <div>
                  {/* Quiet unboxed metadata line */}
                  <div className="flex items-center justify-between gap-2 text-[12px] font-body text-[#7A5D45] pb-4 border-b border-[#D7C39F]/55">
                    <span className="tracking-[0.12em] font-medium text-[#B84A14] tabular-nums">
                      Chapter {paddedNumber}
                    </span>
                    <span className="tabular-nums">
                      {chapter.verses} Verses
                    </span>
                  </div>

                  {/* Sanskrit Chapter Name */}
                  <h3 className="font-sanskrit text-[22px] sm:text-[23px] font-medium text-[#2A1A10] mt-5 leading-[1.35] group-hover:text-[#96390C] transition-colors">
                    {chapter.sanskritName}
                  </h3>

                  <p className="font-display italic text-[17px] text-[#7A5D45] mt-1 leading-[1.3]">
                    {chapter.transliteration}
                  </p>

                  <p className="font-body text-[14px] leading-[1.7] text-[#462D1D]/90 mt-3.5">
                    {chapter.shortDescription}
                  </p>
                </div>

                {/* Footer Action */}
                <div className="mt-6 pt-4 border-t border-[#D7C39F]/40 flex items-center justify-between">
                  <span className="text-[12px] font-body text-[#7A5D45]">
                    {chapter.division}
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectChapter(chapter)}
                    className="inline-flex items-center gap-1.5 font-body text-[13.5px] font-medium text-[#96390C] hover:text-[#2A1A10] transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B84A14] rounded-sm"
                  >
                    Read Chapter
                    <ArrowRight
                      className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
