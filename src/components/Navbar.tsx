import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { lockBackgroundScroll, unlockBackgroundScroll } from '../utils/scrollLock';
import { useFocusTrap } from '../utils/useFocusTrap';

interface NavbarProps {
  onOpenInquiry: () => void;
}

const NAV_LINKS = [
  { label: 'Work', href: '#work' },
  { label: 'Capabilities', href: '#capabilities' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({ onOpenInquiry }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const mobileDrawerRef = useRef<HTMLDivElement | null>(null);

  useFocusTrap(mobileOpen, mobileDrawerRef, () => setMobileOpen(false));

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    lockBackgroundScroll();
    const mq = window.matchMedia('(min-width: 768px)');
    const onMediaChange = (e: MediaQueryListEvent) => {
      if (e.matches) setMobileOpen(false);
    };
    mq.addEventListener('change', onMediaChange);
    return () => {
      unlockBackgroundScroll();
      mq.removeEventListener('change', onMediaChange);
    };
  }, [mobileOpen]);

  const handleLinkClick = (href: string) => {
    setMobileOpen(false);
    window.setTimeout(() => {
      const el = document.querySelector(href);
      if (el) {
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
      }
    }, 60);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          scrolled
            ? 'bg-[#101114]/88 backdrop-blur-xl border-b border-[#C7A96B]/15 py-4'
            : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-10 flex items-center justify-between">
          <a
            href="#hero"
            aria-label="MSR SOLUTIONS Home"
            className="min-h-[44px] inline-flex items-center"
          >
            <BrandLogo />
          </a>

          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-9"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[13px] tracking-[0.08em] uppercase text-[#A7A7A5] hover:text-[#F4F2ED] transition-colors duration-300 relative group"
              >
                {link.label}
                <span className="absolute -bottom-1.5 left-0 w-0 h-[1px] bg-[#C7A96B] transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center">
            <button
              id="nav-lets-talk-btn"
              type="button"
              onClick={onOpenInquiry}
              className="group min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 text-xs font-mono uppercase tracking-[0.14em] text-[#E6D5A7] border border-[#C7A96B]/40 bg-[#17181B]/70 hover:bg-[#C7A96B] hover:text-[#101114] hover:border-[#C7A96B] transition-all duration-300 cursor-pointer"
            >
              <span>Let’s Talk</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>

          <button
            id="mobile-menu-toggle"
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden min-w-[44px] min-h-[44px] flex items-center justify-center text-[#F4F2ED] border border-[#C7A96B]/25 bg-[#17181B]/80"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            ref={mobileDrawerRef}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            tabIndex={-1}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-30 bg-[#101114]/98 backdrop-blur-2xl md:hidden flex flex-col justify-between px-6 pt-28 pb-10"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-4">
              {NAV_LINKS.map((link, idx) => (
                <motion.button
                  key={link.href}
                  type="button"
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * idx, duration: 0.3 }}
                  onClick={() => handleLinkClick(link.href)}
                  className="text-left font-display text-3xl font-medium tracking-tight text-[#F4F2ED] hover:text-[#E6D5A7] py-3 min-h-[48px] border-b border-[#C7A96B]/12 flex items-center justify-between"
                >
                  <span>{link.label}</span>
                  <span className="font-mono text-xs text-[#C7A96B]">0{idx + 1}</span>
                </motion.button>
              ))}
            </nav>

            <div className="space-y-6">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenInquiry();
                }}
                className="w-full min-h-[48px] py-4 px-6 bg-[#C7A96B] text-[#101114] font-mono text-xs uppercase tracking-[0.16em] font-medium flex items-center justify-center gap-2"
              >
                <span>Let’s Talk</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#A7A7A5] text-center">
                MSR SOLUTIONS — Soundhararajan Muthuvel
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
