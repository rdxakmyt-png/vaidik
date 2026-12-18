import {
  Flame,
  Scale,
  Heart,
  BookOpenText,
  Sun,
  Infinity as InfinityIcon,
} from 'lucide-react';
import { TEACHINGS, TeachingItem } from '../data/gitaData';
import { SacredDivider } from './SacredOrnament';

function TeachingIcon({ icon }: { icon: TeachingItem['icon'] }) {
  const iconClass = 'w-5 h-5 text-[#B84A14]';
  switch (icon) {
    case 'karma':
      return <Flame className={iconClass} aria-hidden="true" />;
    case 'dharma':
      return <Scale className={iconClass} aria-hidden="true" />;
    case 'bhakti':
      return <Heart className={iconClass} aria-hidden="true" />;
    case 'jnana':
      return <BookOpenText className={iconClass} aria-hidden="true" />;
    case 'yoga':
      return <Sun className={iconClass} aria-hidden="true" />;
    case 'atma':
      return <InfinityIcon className={iconClass} aria-hidden="true" />;
  }
}

export function TeachingsSection() {
  return (
    <section
      id="teachings"
      aria-labelledby="teachings-heading"
      className="py-20 sm:py-28 bg-[#FAF5EB] border-b border-[#D7C39F]/50"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="max-w-3xl mx-auto text-center">
          <p className="font-body text-[12px] tracking-[0.2em] text-[#B84A14] mb-3">
            Six Eternal Pillars
          </p>
          <h2
            id="teachings-heading"
            className="font-display font-semibold text-[#2A1A10] text-[clamp(2rem,3.6vw,3rem)] leading-[1.15]"
          >
            Timeless Teachings of Lord Krishna
          </h2>
          <p className="font-body text-[16px] leading-[1.7] text-[#462D1D] mt-3 max-w-2xl mx-auto">
            At the heart of the Bhagavad Gita lie six foundational principles
            that harmonize daily responsibility with serene spiritual awareness.
          </p>
          <SacredDivider className="mt-6" />
        </div>

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {TEACHINGS.map((teaching, idx) => (
            <div
              key={teaching.id}
              className="group bg-[#F6EFE2] border border-[#D7C39F]/85 hover:border-[#B88A3B] rounded-sm p-7 sm:p-8 transition-all duration-200 hover:-translate-y-0.5"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="w-11 h-11 rounded-sm bg-[#FAF5EB] border border-[#C9A255]/50 flex items-center justify-center transition-colors duration-200 group-hover:bg-[#B84A14]/10">
                  <TeachingIcon icon={teaching.icon} />
                </div>
                <span className="font-display text-[14px] text-[#7A5D45] tabular-nums">
                  {String(idx + 1).padStart(2, '0')} · {teaching.reference}
                </span>
              </div>

              <h3 className="flex items-baseline gap-2.5 text-[#2A1A10]">
                <span className="font-sanskrit text-[25px] font-medium text-[#96390C]">
                  {teaching.sanskrit}
                </span>
                <span className="font-display text-[23px] font-semibold">
                  ({teaching.title})
                </span>
              </h3>

              <p className="font-body text-[14.5px] sm:text-[15px] leading-[1.75] text-[#462D1D]/90 mt-3.5">
                {teaching.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
