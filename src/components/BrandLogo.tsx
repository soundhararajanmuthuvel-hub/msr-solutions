interface BrandLogoProps {
  className?: string;
}

export function BrandLogo({ className = '' }: BrandLogoProps) {
  return (
    <img
      src="/images/msr-logo.webp"
      alt="MSR SOLUTIONS"
      width={1015}
      height={333}
      className={`h-8 sm:h-9 w-auto object-contain select-none ${className}`}
    />
  );
}
