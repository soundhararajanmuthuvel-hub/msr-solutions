interface BrandLogoProps {
  className?: string;
  compact?: boolean;
}

export function BrandLogo({ className = '', compact = false }: BrandLogoProps) {
  return (
    <span className={`inline-flex items-center gap-3 select-none ${className}`}>
      <svg
        width="30"
        height="30"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="1"
          y="1"
          width="34"
          height="34"
          stroke="rgba(199, 169, 107, 0.35)"
          strokeWidth="1"
        />
        <path
          d="M8 25V11L14.5 19.5L21 11V25"
          stroke="#E6D5A7"
          strokeWidth="1.6"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
        <path
          d="M24.5 11H28V25H24.5"
          stroke="#C7A96B"
          strokeWidth="1.4"
        />
        <line
          x1="8"
          y1="28.5"
          x2="28"
          y2="28.5"
          stroke="#C7A96B"
          strokeOpacity="0.65"
          strokeWidth="1"
        />
      </svg>
      {!compact && (
        <span className="flex flex-col leading-none">
          <span className="font-display text-sm font-bold tracking-[0.22em] text-[#F4F2ED]">
            MSR
          </span>
          <span className="font-mono text-[9px] tracking-[0.34em] text-[#C7A96B] mt-1">
            SOLUTIONS
          </span>
        </span>
      )}
    </span>
  );
}
