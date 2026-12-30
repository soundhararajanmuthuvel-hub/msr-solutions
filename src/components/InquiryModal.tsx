import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, X } from 'lucide-react';
import { GitHubIcon } from './GitHubIcon';
import { BRAND_INFO } from '../data/portfolio';

interface InquiryModalProps {
  open: boolean;
  initialTopic?: string;
  onClose: () => void;
}

const PROJECT_TYPES = [
  'Web & Full-Stack Application',
  'SaaS / ERP / Business System',
  'E-commerce & Automation',
  'Architecture Consultation',
];

export function InquiryModal({
  open,
  initialTopic = '',
  onClose,
}: InquiryModalProps) {
  const [selectedType, setSelectedType] = useState(PROJECT_TYPES[0]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [brief, setBrief] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (initialTopic) {
      setBrief(`Interested in discussing a build similar to ${initialTopic}.`);
    }
  }, [initialTopic]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleCopyBrief = async () => {
    const summary = `MSR SOLUTIONS — Project Inquiry\nName: ${name || 'N/A'}\nEmail: ${email || 'N/A'}\nScope: ${selectedType}\nBrief: ${brief || 'N/A'}`;
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard fallback ignored if blocked
    }
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setName('');
    setEmail('');
    setBrief('');
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="inquiry-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={handleResetAndClose}
          className="fixed inset-0 z-50 bg-[#101114]/88 backdrop-blur-xl flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-xl bg-[#17181B] border border-[#C7A96B]/30 shadow-2xl my-auto"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 sm:px-8 py-5 border-b border-[#C7A96B]/15 bg-[#101114]/70">
              <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#C7A96B]">
                MSR SOLUTIONS // START A PROJECT
              </span>
              <button
                id="inquiry-modal-close"
                type="button"
                aria-label="Close inquiry dialog"
                onClick={handleResetAndClose}
                className="p-2 text-[#A7A7A5] hover:text-[#F4F2ED] border border-[#C7A96B]/20 hover:border-[#C7A96B]/60 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {!submitted ? (
              <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-6">
                <div className="space-y-2">
                  <h3
                    id="inquiry-modal-title"
                    className="font-display text-2xl sm:text-3xl font-bold text-[#F4F2ED]"
                  >
                    Tell me about your system.
                  </h3>
                  <p className="text-sm text-[#A7A7A5]">
                    Share the scope and goals — let’s structure the right
                    solution together.
                  </p>
                </div>

                {/* Scope selector */}
                <div className="space-y-2.5">
                  <label className="block font-mono text-[11px] uppercase tracking-[0.2em] text-[#C7A96B]">
                    Engagement Area
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {PROJECT_TYPES.map((type) => {
                      const active = selectedType === type;
                      return (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setSelectedType(type)}
                          className={`text-left px-3.5 py-2.5 text-xs font-mono border transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#C7A96B]/15 border-[#C7A96B] text-[#E6D5A7]'
                              : 'bg-[#202226] border-[#C7A96B]/15 text-[#A7A7A5] hover:border-[#C7A96B]/40 hover:text-[#F4F2ED]'
                          }`}
                        >
                          {type}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label
                      htmlFor="inquiry-name"
                      className="block font-mono text-[11px] uppercase tracking-[0.2em] text-[#A7A7A5]"
                    >
                      Your Name
                    </label>
                    <input
                      id="inquiry-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex Rivera"
                      className="w-full px-4 py-3 bg-[#101114] border border-[#C7A96B]/20 text-sm text-[#F4F2ED] placeholder:text-[#A7A7A5]/45 focus:outline-none focus:border-[#C7A96B]"
                    />
                  </div>
                  <div className="space-y-2">
                    <label
                      htmlFor="inquiry-email"
                      className="block font-mono text-[11px] uppercase tracking-[0.2em] text-[#A7A7A5]"
                    >
                      Email Address
                    </label>
                    <input
                      id="inquiry-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="alex@company.com"
                      className="w-full px-4 py-3 bg-[#101114] border border-[#C7A96B]/20 text-sm text-[#F4F2ED] placeholder:text-[#A7A7A5]/45 focus:outline-none focus:border-[#C7A96B]"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="inquiry-brief"
                    className="block font-mono text-[11px] uppercase tracking-[0.2em] text-[#A7A7A5]"
                  >
                    Project Brief
                  </label>
                  <textarea
                    id="inquiry-brief"
                    rows={4}
                    required
                    value={brief}
                    onChange={(e) => setBrief(e.target.value)}
                    placeholder="Outline your workflows, goals, or technical requirements..."
                    className="w-full px-4 py-3 bg-[#101114] border border-[#C7A96B]/20 text-sm text-[#F4F2ED] placeholder:text-[#A7A7A5]/45 focus:outline-none focus:border-[#C7A96B] resize-none"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <a
                    href={BRAND_INFO.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-mono text-xs text-[#A7A7A5] hover:text-[#E6D5A7] transition-colors"
                  >
                    <GitHubIcon className="w-4 h-4 text-[#C7A96B]" />
                    <span>GitHub Profile</span>
                  </a>

                  <button
                    id="inquiry-submit-btn"
                    type="submit"
                    className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#C7A96B] text-[#101114] font-mono text-xs uppercase tracking-[0.18em] font-medium hover:bg-[#E6D5A7] transition-colors cursor-pointer"
                  >
                    <span>Prepare Brief</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </form>
            ) : (
              <div className="p-6 sm:p-8 space-y-6">
                <div className="w-11 h-11 border border-[#C7A96B]/50 bg-[#C7A96B]/10 flex items-center justify-center">
                  <Check className="w-5 h-5 text-[#E6D5A7]" />
                </div>

                <div className="space-y-2">
                  <h3 className="font-display text-2xl font-bold text-[#F4F2ED]">
                    Brief Ready, {name}.
                  </h3>
                  <p className="text-sm text-[#A7A7A5] leading-relaxed">
                    Your structured project brief has been prepared. Copy it
                    below or connect directly on GitHub to continue the
                    conversation.
                  </p>
                </div>

                <div className="p-4 bg-[#101114] border border-[#C7A96B]/20 font-mono text-xs text-[#A7A7A5] space-y-1.5">
                  <p className="text-[#E6D5A7]">Scope: {selectedType}</p>
                  <p>From: {name} ({email})</p>
                  <p className="text-[#F4F2ED]/80 pt-1">{brief}</p>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={handleCopyBrief}
                    className="inline-flex items-center gap-2 px-5 py-3 bg-[#C7A96B] text-[#101114] font-mono text-xs uppercase tracking-[0.16em] font-medium hover:bg-[#E6D5A7] transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy Brief</span>
                      </>
                    )}
                  </button>

                  <a
                    href={BRAND_INFO.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 border border-[#C7A96B]/30 text-[#F4F2ED] font-mono text-xs uppercase tracking-[0.16em] hover:border-[#C7A96B] transition-colors"
                  >
                    <GitHubIcon className="w-4 h-4 text-[#C7A96B]" />
                    <span>Open GitHub</span>
                  </a>
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
