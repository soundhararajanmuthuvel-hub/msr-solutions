import { m } from 'framer-motion';
import { ArrowUpRight, Mail, MessageCircle } from 'lucide-react';
import { GitHubIcon } from './GitHubIcon';
import { BRAND_INFO } from '../data/portfolio';

interface ContactSectionProps {
  onOpenInquiry: () => void;
}

export function ContactSection({ onOpenInquiry }: ContactSectionProps) {
  return (
    <section
      id="contact"
      className="relative bg-[#101114] py-28 md:py-40 border-t border-[#C7A96B]/12 overflow-hidden"
    >
      {/* Subtle gold ambient lighting (radial gradient, no blur filter) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(580px 360px at 50% 50%, rgba(199, 169, 107, 0.09), transparent 70%)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10">
        <m.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl space-y-8"
        >
          <span className="font-mono text-xs uppercase tracking-[0.26em] text-[#C7A96B] block">
            05 / YOUR NEXT MOVE
          </span>

          <h2 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-[5.25rem] font-bold leading-[0.98] tracking-[-0.03em] text-[#F4F2ED]">
            Have something
            <br />
            <span className="text-[#E6D5A7]">good in mind?</span>
          </h2>

          <p className="max-w-xl text-lg md:text-xl leading-relaxed text-[#A7A7A5]">
            Let’s turn the idea into something useful, thoughtful and built to
            last.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-4">
            <button
              id="contact-start-project-btn"
              type="button"
              onClick={onOpenInquiry}
              className="group min-h-[48px] inline-flex items-center gap-3 px-8 py-3.5 bg-[#C7A96B] text-[#101114] text-sm font-medium tracking-wide hover:bg-[#E6D5A7] transition-colors duration-300 cursor-pointer"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>

            <a
              id="contact-github-btn"
              href={BRAND_INFO.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group min-h-[48px] inline-flex items-center gap-3 px-8 py-3.5 border border-[#C7A96B]/35 bg-[#17181B]/80 text-[#F4F2ED] text-sm font-medium tracking-wide hover:border-[#C7A96B] hover:text-[#E6D5A7] transition-colors duration-300"
            >
              <GitHubIcon className="w-4 h-4 text-[#C7A96B]" />
              <span>Connect on GitHub</span>
              <ArrowUpRight className="w-4 h-4 text-[#A7A7A5] group-hover:text-[#E6D5A7] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

          {/* Direct Email & WhatsApp channels */}
          <div className="pt-6 border-t border-[#C7A96B]/15 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-8 text-sm">
            <a
              id="contact-email-link"
              href={`mailto:${BRAND_INFO.email}`}
              className="min-h-[44px] inline-flex items-center gap-2.5 text-[#A7A7A5] hover:text-[#E6D5A7] transition-colors break-all"
            >
              <Mail className="w-4 h-4 text-[#C7A96B] shrink-0" />
              <span>{BRAND_INFO.email}</span>
            </a>

            <a
              id="contact-whatsapp-link"
              href={`https://wa.me/${BRAND_INFO.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] inline-flex items-center gap-2.5 text-[#A7A7A5] hover:text-[#E6D5A7] transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-[#C7A96B] shrink-0" />
              <span>WhatsApp: {BRAND_INFO.whatsappDisplay}</span>
            </a>
          </div>
        </m.div>
      </div>
    </section>
  );
}
