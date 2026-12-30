import { ArrowUp } from 'lucide-react';
import { GitHubIcon } from './GitHubIcon';
import { BRAND_INFO } from '../data/portfolio';
import { BrandLogo } from './BrandLogo';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#101114] border-t border-[#C7A96B]/18 py-12">
      <div className="max-w-7xl mx-auto px-6 md:px-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div className="space-y-3">
          <BrandLogo />
          <p className="font-mono text-[11px] tracking-[0.14em] text-[#A7A7A5]">
            © {BRAND_INFO.year} {BRAND_INFO.brand}. {BRAND_INFO.founder}.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6">
          <a
            id="footer-github-link"
            href={BRAND_INFO.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[#A7A7A5] hover:text-[#E6D5A7] transition-colors"
          >
            <GitHubIcon className="w-4 h-4 text-[#C7A96B]" />
            <span>GitHub</span>
          </a>

          <button
            id="footer-back-to-top"
            type="button"
            onClick={scrollToTop}
            className="group inline-flex items-center gap-2 px-4 py-2 border border-[#C7A96B]/25 bg-[#17181B] font-mono text-xs uppercase tracking-[0.16em] text-[#E6D5A7] hover:border-[#C7A96B] hover:bg-[#202226] transition-colors cursor-pointer"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
