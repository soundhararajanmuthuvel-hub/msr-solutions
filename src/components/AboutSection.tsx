import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { GitHubIcon } from './GitHubIcon';
import { BRAND_INFO, TECHNICAL_INTERESTS } from '../data/portfolio';
import { PORTRAIT_DATA_URI } from '../assets/portraitData';

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative bg-[#101114] py-24 md:py-36 border-t border-[#C7A96B]/12"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Portrait Frame */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative p-3 bg-[#17181B] gold-border-subtle">
              {/* Architectural corner ticks */}
              <span
                aria-hidden="true"
                className="absolute -top-px -left-px w-4 h-4 border-t border-l border-[#E6D5A7]"
              />
              <span
                aria-hidden="true"
                className="absolute -bottom-px -right-px w-4 h-4 border-b border-r border-[#E6D5A7]"
              />

              <div className="relative aspect-square overflow-hidden bg-[#101114]">
                <img
                  src={PORTRAIT_DATA_URI}
                  alt="Soundhararajan Muthuvel — Founder of MSR SOLUTIONS"
                  className="w-full h-full object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#101114]/65 via-transparent to-transparent"
                />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#E6D5A7]">
                    {BRAND_INFO.founder}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#A7A7A5]">
                    FOUNDER // MSR
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Editorial Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 space-y-8"
          >
            <div className="space-y-4">
              <span className="font-mono text-xs uppercase tracking-[0.26em] text-[#C7A96B] block">
                03 / THE APPROACH
              </span>
              <h2 className="font-display text-4xl sm:text-5xl md:text-[3.4rem] font-bold leading-[1.06] tracking-[-0.03em] text-[#F4F2ED]">
                Curious by nature.
                <br />
                <span className="text-[#E6D5A7]">Precise by design.</span>
              </h2>
            </div>

            <div className="space-y-5 text-base md:text-lg leading-relaxed text-[#A7A7A5] max-w-2xl">
              <p>
                I’m Soundhararajan — a developer who enjoys bringing ideas to
                life through clean interfaces, thoughtful architecture and
                software that solves real problems.
              </p>
              <p>
                My approach is simple: understand the work, make the experience
                clear, and build the technology to support it. No unnecessary
                complexity. No decoration without a reason.
              </p>
            </div>

            {/* Technical Interests */}
            <div className="pt-2 space-y-3">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#C7A96B]">
                Technical Focus
              </p>
              <div className="flex flex-wrap gap-2.5">
                {TECHNICAL_INTERESTS.map((interest) => (
                  <span
                    key={interest}
                    className="px-3.5 py-1.5 bg-[#17181B] border border-[#C7A96B]/20 font-mono text-xs text-[#F4F2ED]/90"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>

            {/* GitHub Profile Link */}
            <div className="pt-4">
              <a
                id="about-github-link"
                href={BRAND_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex max-w-full items-center gap-3 px-5 sm:px-6 py-3.5 bg-[#17181B] border border-[#C7A96B]/30 hover:border-[#C7A96B] text-[#F4F2ED] transition-all duration-300"
              >
                <GitHubIcon className="w-4 h-4 text-[#C7A96B] shrink-0" />
                <span className="font-mono text-xs tracking-[0.08em] sm:tracking-[0.14em] break-all sm:break-normal">
                  <span className="sm:hidden">GitHub / {BRAND_INFO.shortIdentity}</span>
                  <span className="hidden sm:inline">
                    github.com/{BRAND_INFO.githubHandle}
                  </span>
                </span>
                <ArrowUpRight className="w-4 h-4 text-[#A7A7A5] shrink-0 group-hover:text-[#E6D5A7] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
