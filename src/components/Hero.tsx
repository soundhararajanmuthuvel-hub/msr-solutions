import { useRef } from 'react';
import { motion } from 'framer-motion';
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
      {/* Subtle architectural ambient lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -top-40 right-[-10%] w-[620px] h-[620px] rounded-full bg-[#C7A96B]/[0.06] blur-[140px]" />
        <div className="absolute bottom-[-20%] left-[-10%] w-[480px] h-[480px] rounded-full bg-[#292A2D]/40 blur-[130px]" />
      </div>

      {/* Main Hero Grid */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-6 md:px-10 my-auto grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
        {/* Left Editorial Typography */}
        <div className="lg:col-span-7 space-y-6 md:space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center gap-3"
          >
            <span className="h-[1px] w-8 bg-[#C7A96B]" />
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#C7A96B]">
              MSR SOLUTIONS — DIGITAL ENGINEERING STUDIO
            </span>
          </motion.div>

          <h1 className="font-display text-[clamp(2.75rem,7.2vw,6.15rem)] font-bold leading-[0.94] tracking-[-0.03em] text-[#F4F2ED]">
            {HEADLINE_LINES.map((line, index) => (
              <span key={line} className="block overflow-hidden pb-1">
                <motion.span
                  className={`block ${
                    index === 2 ? 'text-[#E6D5A7]' : 'text-[#F4F2ED]'
                  }`}
                  initial={{ y: '105%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{
                    duration: 0.75,
                    delay: 0.14 + index * 0.11,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-xl text-base md:text-lg leading-relaxed text-[#A7A7A5] font-normal"
          >
            I’m MSR — a full-stack developer building thoughtful websites,
            practical software and connected business systems.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.62, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col min-[480px]:flex-row min-[480px]:flex-wrap items-stretch min-[480px]:items-center gap-3.5 pt-2"
          >
            <a
              id="hero-explore-work-btn"
              href="#work"
              className="group w-full min-[480px]:w-auto min-h-[48px] inline-flex items-center justify-center gap-3 px-7 py-3.5 bg-[#C7A96B] text-[#101114] font-mono text-xs uppercase tracking-[0.14em] font-medium hover:bg-[#E6D5A7] transition-colors duration-300"
            >
              <span>Explore Work</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <button
              id="hero-start-project-btn"
              type="button"
              onClick={onOpenInquiry}
              className="w-full min-[480px]:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 px-7 py-3.5 border border-[#C7A96B]/30 bg-[#17181B]/70 text-[#F4F2ED] font-mono text-xs uppercase tracking-[0.14em] hover:border-[#C7A96B] hover:text-[#E6D5A7] transition-colors duration-300 cursor-pointer"
            >
              <span>Start a Conversation</span>
            </button>
          </motion.div>
        </div>

        {/* Right 3D Black-Glass Object */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 relative h-[220px] sm:h-[360px] lg:h-[500px] w-full flex items-center justify-center"
        >
          <div className="relative w-full h-full">
            <BlackGlassSculpture triggerRef={heroRef} />
            {/* Subtle architectural frame markers */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-4 right-4 font-mono text-xs tracking-[0.2em] text-[#A7A7A5]/70 uppercase"
            >
              SYS // 001
            </div>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-4 left-4 font-mono text-xs tracking-[0.2em] text-[#C7A96B]/70 uppercase"
            >
              BLACK-GLASS MONOLITH
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom Hero Bar & Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.85 }}
        className="relative z-10 max-w-7xl w-full mx-auto px-6 md:px-10 pt-6 md:pt-8 flex items-center justify-between gap-4 border-t border-[#C7A96B]/12"
      >
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#A7A7A5]">
          Full-Stack · SaaS &amp; ERP · Digital Systems
        </p>

        <a
          href="#studio"
          aria-label="Scroll to studio introduction"
          className="group inline-flex items-center gap-3 min-h-[44px] font-mono text-xs uppercase tracking-[0.16em] text-[#A7A7A5] hover:text-[#E6D5A7] transition-colors shrink-0"
        >
          <span>Scroll</span>
          <span className="w-9 h-9 border border-[#C7A96B]/30 flex items-center justify-center group-hover:border-[#C7A96B] transition-colors">
            <ArrowDown className="w-3.5 h-3.5 text-[#C7A96B] animate-bounce" />
          </span>
        </a>
      </motion.div>
    </section>
  );
}
