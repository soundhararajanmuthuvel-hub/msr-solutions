import { useRef } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { BlackGlassSculpture } from './BlackGlassSculpture';

interface HeroProps {
  onOpenInquiry: () => void;
}

const HEADLINE_LINES = ['DIGITAL,', 'BUILT WITH', 'INTENT.'];

export function Hero({ onOpenInquiry }: HeroProps) {
  const heroRef = useRef<HTMLElement | null>(null);

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative min-h-screen w-full flex flex-col justify-between overflow-hidden bg-[#101114] pt-24 pb-8 md:pt-32 md:pb-12"
    >
      {/* Subtle architectural ambient lighting (radial gradients, no blur filter) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
        style={{
          backgroundImage:
            'radial-gradient(620px circle at 92% 8%, rgba(199, 169, 107, 0.08), transparent 65%), radial-gradient(520px circle at 6% 96%, rgba(41, 42, 45, 0.42), transparent 65%)',
        }}
      />

      {/* Main Hero Grid */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-6 md:px-10 my-auto grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
        {/* Left Editorial Typography — painted immediately for fast LCP */}
        <div className="lg:col-span-7 space-y-6 md:space-y-8">
          <div className="flex items-center gap-3">
            <span className="h-[1px] w-8 bg-[#C7A96B]" />
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#C7A96B]">
              MSR SOLUTIONS — DIGITAL ENGINEERING STUDIO
            </span>
          </div>

          <h1 className="font-display text-[clamp(2.75rem,7.2vw,6.15rem)] font-bold leading-[0.94] tracking-[-0.03em] text-[#F4F2ED]">
            {HEADLINE_LINES.map((line, index) => (
              <span
                key={line}
                className={`block ${
                  index === 2 ? 'text-[#E6D5A7]' : 'text-[#F4F2ED]'
                }`}
              >
                {line}
              </span>
            ))}
          </h1>

          <p className="max-w-xl text-base md:text-lg leading-relaxed text-[#A7A7A5] font-normal">
            I’m MSR — a full-stack developer building thoughtful websites,
            practical software and connected business systems.
          </p>

          <div className="flex flex-col min-[480px]:flex-row min-[480px]:flex-wrap items-stretch min-[480px]:items-center gap-3.5 pt-2">
            <a
              id="hero-explore-work-btn"
              href="#work"
              className="group w-full min-[480px]:w-auto min-h-[48px] inline-flex items-center justify-center gap-3 px-7 py-3.5 bg-[#C7A96B] text-[#101114] text-sm font-medium tracking-wide hover:bg-[#E6D5A7] transition-colors duration-300"
            >
              <span>Explore Work</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <button
              id="hero-start-project-btn"
              type="button"
              onClick={onOpenInquiry}
              className="w-full min-[480px]:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 px-7 py-3.5 border border-[#C7A96B]/30 bg-[#17181B]/70 text-[#F4F2ED] text-sm font-medium tracking-wide hover:border-[#C7A96B] hover:text-[#E6D5A7] transition-colors duration-300 cursor-pointer"
            >
              <span>Start a Conversation</span>
            </button>
          </div>
        </div>

        {/* Right 3D Black-Glass Object */}
        <div className="lg:col-span-5 relative h-[220px] sm:h-[360px] lg:h-[500px] w-full flex items-center justify-center">
          <BlackGlassSculpture triggerRef={heroRef} />
        </div>
      </div>

      {/* Bottom Hero Bar & Scroll Indicator */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-6 md:px-10 pt-6 md:pt-8 flex items-center justify-between gap-4 border-t border-[#C7A96B]/12">
        <p className="text-xs sm:text-sm text-[#A7A7A5]">
          Full-Stack · SaaS &amp; ERP · Digital Systems
        </p>

        <a
          href="#studio"
          aria-label="Scroll to studio introduction"
          className="group inline-flex items-center gap-3 min-h-[44px] text-xs font-medium tracking-wider uppercase text-[#A7A7A5] hover:text-[#E6D5A7] transition-colors shrink-0"
        >
          <span>Scroll</span>
          <span className="w-9 h-9 border border-[#C7A96B]/30 flex items-center justify-center group-hover:border-[#C7A96B] transition-colors">
            <ArrowDown className="w-3.5 h-3.5 text-[#C7A96B]" />
          </span>
        </a>
      </div>
    </section>
  );
}
