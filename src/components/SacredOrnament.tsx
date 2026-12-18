interface SacredDividerProps {
  tone?: 'light' | 'dark';
  className?: string;
}

export function LotusMark({
  className = 'w-6 h-6',
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M18 4C15.5 9.5 14 14 14 18.5C14 21.5 15.8 24 18 25C20.2 24 22 21.5 22 18.5C22 14 20.5 9.5 18 4Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M18 25C13.5 24 9.5 21 7 15.5C11.2 16 14 18 15.2 21.5"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M18 25C22.5 24 26.5 21 29 15.5C24.8 16 22 18 20.8 21.5"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M11 27.5C14.5 29.2 21.5 29.2 25 27.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <circle cx="18" cy="31" r="1.2" fill="currentColor" />
    </svg>
  );
}

export function SacredDivider({
  tone = 'dark',
  className = '',
}: SacredDividerProps) {
  const lineColor =
    tone === 'light' ? 'bg-[#DFBA74]/45' : 'bg-[#B88A3B]/45';
  const iconColor =
    tone === 'light' ? 'text-[#DFBA74]' : 'text-[#B88A3B]';

  return (
    <div
      className={`flex items-center justify-center gap-4 ${className}`}
      aria-hidden="true"
    >
      <span className={`h-px w-16 sm:w-24 ${lineColor}`} />
      <LotusMark className={`w-6 h-6 shrink-0 ${iconColor}`} />
      <span className={`h-px w-16 sm:w-24 ${lineColor}`} />
    </div>
  );
}

export function CornerMotif({
  className = '',
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`w-6 h-6 text-[#B88A3B]/65 pointer-events-none ${className}`}
      aria-hidden="true"
    >
      <path
        d="M2 26V6C2 3.79086 3.79086 2 6 2H26"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path
        d="M6 12C6 8.68629 8.68629 6 12 6"
        stroke="currentColor"
        strokeWidth="1"
      />
      <circle cx="6.5" cy="6.5" r="1.2" fill="currentColor" />
    </svg>
  );
}
