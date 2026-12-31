import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Copy, Mail, MessageCircle, X } from 'lucide-react';
import { GitHubIcon } from './GitHubIcon';
import { BRAND_INFO, PROJECT_TYPES, type InquiryDraft } from '../data/portfolio';
import { lockBackgroundScroll, unlockBackgroundScroll } from '../utils/scrollLock';
import { useFocusTrap } from '../utils/useFocusTrap';

interface InquiryModalProps {
  open: boolean;
  draft: InquiryDraft;
  onChangeDraft: React.Dispatch<React.SetStateAction<InquiryDraft>>;
  onClose: () => void;
}

export function InquiryModal({
  open,
  draft,
  onChangeDraft,
  onClose,
}: InquiryModalProps) {
  const [copied, setCopied] = useState(false);
  const modalRef = useRef<HTMLDivElement | null>(null);

  useFocusTrap(open, modalRef, onClose);

  useEffect(() => {
    if (!open) return;
    lockBackgroundScroll();
    return () => {
      unlockBackgroundScroll();
    };
  }, [open]);

  const { selectedType, name, email, brief } = draft;

  const buildMessageBody = () => {
    return [
      'MSR SOLUTIONS — Project Inquiry',
      `Name: ${name.trim() || 'Not provided'}`,
      `Email: ${email.trim() || 'Not provided'}`,
      `Scope: ${selectedType}`,
      `Brief: ${brief.trim() || 'Not provided'}`,
    ].join('\n');
  };

  const whatsappHref = `https://wa.me/${BRAND_INFO.whatsappNumber}?text=${encodeURIComponent(
    buildMessageBody()
  )}`;

  const mailtoSubject = `Project Inquiry (${selectedType}) — ${
    name.trim() || 'MSR SOLUTIONS'
  }`;
  const mailtoHref = `mailto:${BRAND_INFO.email}?subject=${encodeURIComponent(
    mailtoSubject
  )}&body=${encodeURIComponent(buildMessageBody())}`;

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(buildMessageBody());
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard fallback ignored if blocked
    }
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
          onClick={onClose}
          className="fixed inset-0 z-50 bg-[#101114]/88 backdrop-blur-xl flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
        >
          <motion.div
            ref={modalRef}
            tabIndex={-1}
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
                Start a Project
              </span>
              <button
                id="inquiry-modal-close"
                type="button"
                aria-label="Close inquiry dialog"
                onClick={onClose}
                className="min-w-[44px] min-h-[44px] flex items-center justify-center text-[#A7A7A5] hover:text-[#F4F2ED] border border-[#C7A96B]/20 hover:border-[#C7A96B]/60 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <div className="space-y-2">
                <h3
                  id="inquiry-modal-title"
                  className="font-display text-2xl sm:text-3xl font-bold text-[#F4F2ED]"
                >
                  Tell me about your system.
                </h3>
                <p className="text-sm text-[#A7A7A5]">
                  Fill in your details below — your message will be ready to send
                  directly via WhatsApp or email.
                </p>
              </div>

              {/* Scope selector */}
              <div className="space-y-2.5">
                <span
                  id="engagement-area-label"
                  className="block font-mono text-xs uppercase tracking-[0.16em] text-[#C7A96B]"
                >
                  Engagement Area
                </span>
                <div
                  role="group"
                  aria-labelledby="engagement-area-label"
                  className="grid grid-cols-1 sm:grid-cols-2 gap-2.5"
                >
                  {PROJECT_TYPES.map((type) => {
                    const active = selectedType === type;
                    return (
                      <button
                        key={type}
                        type="button"
                        aria-pressed={active}
                        onClick={() =>
                          onChangeDraft((prev) => ({ ...prev, selectedType: type }))
                        }
                        className={`text-left min-h-[44px] px-3.5 py-2.5 text-xs font-mono border transition-colors cursor-pointer ${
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
                    className="block font-mono text-xs uppercase tracking-[0.16em] text-[#A7A7A5]"
                  >
                    Your Name
                  </label>
                  <input
                    id="inquiry-name"
                    type="text"
                    value={name}
                    onChange={(e) =>
                      onChangeDraft((prev) => ({ ...prev, name: e.target.value }))
                    }
                    placeholder="Alex Rivera"
                    className="w-full min-h-[44px] px-4 py-3 bg-[#101114] border border-[#C7A96B]/20 text-sm text-[#F4F2ED] placeholder:text-[#A7A7A5]/85 focus:border-[#C7A96B]"
                  />
                </div>
                <div className="space-y-2">
                  <label
                    htmlFor="inquiry-email"
                    className="block font-mono text-xs uppercase tracking-[0.16em] text-[#A7A7A5]"
                  >
                    Email Address
                  </label>
                  <input
                    id="inquiry-email"
                    type="email"
                    value={email}
                    onChange={(e) =>
                      onChangeDraft((prev) => ({ ...prev, email: e.target.value }))
                    }
                    placeholder="alex@company.com"
                    className="w-full min-h-[44px] px-4 py-3 bg-[#101114] border border-[#C7A96B]/20 text-sm text-[#F4F2ED] placeholder:text-[#A7A7A5]/85 focus:border-[#C7A96B]"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="inquiry-brief"
                  className="block font-mono text-xs uppercase tracking-[0.16em] text-[#A7A7A5]"
                >
                  Project Brief
                </label>
                <textarea
                  id="inquiry-brief"
                  rows={4}
                  value={brief}
                  onChange={(e) =>
                    onChangeDraft((prev) => ({ ...prev, brief: e.target.value }))
                  }
                  placeholder="Outline your workflows, goals, or technical requirements..."
                  className="w-full px-4 py-3 bg-[#101114] border border-[#C7A96B]/20 text-sm text-[#F4F2ED] placeholder:text-[#A7A7A5]/85 focus:border-[#C7A96B] resize-none"
                />
              </div>

              <div className="pt-2 space-y-4 border-t border-[#C7A96B]/15">
                <p className="text-xs font-mono text-[#E6D5A7]">
                  Ready to send — choose a channel below:
                </p>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    id="inquiry-whatsapp-btn"
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#C7A96B] text-[#101114] font-mono text-xs uppercase tracking-[0.14em] font-medium hover:bg-[#E6D5A7] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Send on WhatsApp</span>
                  </a>

                  <a
                    id="inquiry-email-btn"
                    href={mailtoHref}
                    className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-3 border border-[#C7A96B]/40 bg-[#202226] text-[#F4F2ED] font-mono text-xs uppercase tracking-[0.14em] hover:border-[#C7A96B] hover:text-[#E6D5A7] transition-colors"
                  >
                    <Mail className="w-4 h-4 text-[#C7A96B]" />
                    <span>Send by email</span>
                  </a>

                  <button
                    id="inquiry-copy-btn"
                    type="button"
                    onClick={handleCopyBrief}
                    className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-3 border border-[#C7A96B]/25 bg-[#101114] text-[#A7A7A5] font-mono text-xs uppercase tracking-[0.14em] hover:border-[#C7A96B] hover:text-[#F4F2ED] transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#E6D5A7]" />
                        <span className="text-[#E6D5A7]">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy brief</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="pt-1 flex items-center justify-between text-xs text-[#A7A7A5]">
                  <a
                    href={BRAND_INFO.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-mono hover:text-[#E6D5A7] transition-colors"
                  >
                    <GitHubIcon className="w-4 h-4 text-[#C7A96B]" />
                    <span>GitHub Profile</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
