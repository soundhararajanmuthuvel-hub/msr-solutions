import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export function StudioIntro() {
  return (
    <section
      id="studio"
      className="relative bg-[#17181B] py-24 md:py-36 border-t border-[#C7A96B]/12"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start"
        >
          <div className="lg:col-span-4">
            <div className="inline-flex items-center gap-3">
              <span className="w-2 h-2 bg-[#C7A96B]" />
              <span className="font-mono text-xs uppercase tracking-[0.26em] text-[#C7A96B]">
                THE STUDIO
              </span>
            </div>
          </div>

          <div className="lg:col-span-8 space-y-8">
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-[3.5rem] font-semibold leading-[1.08] tracking-[-0.025em] text-[#F4F2ED]">
              Good technology should feel effortless.
            </h2>

            <p className="max-w-2xl text-lg md:text-xl leading-relaxed text-[#A7A7A5]">
              I turn complex requirements into clear digital experiences — from
              the first interface to the systems working behind it.
            </p>

            <div className="pt-2">
              <a
                id="studio-about-cta"
                href="#about"
                className="group min-h-[44px] inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-[#E6D5A7] hover:text-[#F4F2ED] transition-colors"
              >
                <span className="border-b border-[#C7A96B]/45 pb-1 group-hover:border-[#E6D5A7] transition-colors">
                  About Me
                </span>
                <ArrowRight className="w-4 h-4 text-[#C7A96B] transition-transform duration-300 group-hover:translate-x-1.5" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
