import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';
import { ProjectSchematic } from './ProjectSchematic';
import { lockBackgroundScroll, unlockBackgroundScroll } from '../utils/scrollLock';
import { useFocusTrap } from '../utils/useFocusTrap';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onStartSimilar: (projectName: string) => void;
}

export function ProjectModal({
  project,
  onClose,
  onStartSimilar,
}: ProjectModalProps) {
  const modalRef = useRef<HTMLDivElement | null>(null);

  useFocusTrap(Boolean(project), modalRef, onClose);

  useEffect(() => {
    if (!project) return;
    lockBackgroundScroll();
    return () => {
      unlockBackgroundScroll();
    };
  }, [project]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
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
            className="relative w-full max-w-3xl bg-[#17181B] border border-[#C7A96B]/30 shadow-2xl overflow-hidden my-auto"
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between px-6 sm:px-8 py-5 border-b border-[#C7A96B]/15 bg-[#101114]/70">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs tracking-[0.2em] text-[#C7A96B]">
                  PROJECT {project.index}
                </span>
                <span className="text-[#C7A96B]/40">/</span>
                <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#A7A7A5]">
                  {project.category}
                </span>
              </div>

              <button
                id="project-modal-close"
                type="button"
                aria-label="Close project details"
                onClick={onClose}
                className="min-w-[44px] min-h-[44px] flex items-center justify-center text-[#A7A7A5] hover:text-[#F4F2ED] border border-[#C7A96B]/20 hover:border-[#C7A96B]/60 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Schematic Banner */}
            <div className="aspect-[16/8] w-full bg-[#101114] border-b border-[#C7A96B]/15">
              <ProjectSchematic type={project.schematicType} />
            </div>

            {/* Content */}
            <div className="p-6 sm:p-8 space-y-7">
              <div className="space-y-3">
                <h3
                  id="project-modal-title"
                  className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-[#F4F2ED]"
                >
                  {project.name}
                </h3>
                <p className="text-base leading-relaxed text-[#A7A7A5]">
                  {project.architectureSummary}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                <div className="p-5 bg-[#202226] border border-[#C7A96B]/15 space-y-3">
                  <h4 className="font-mono text-xs uppercase tracking-[0.22em] text-[#C7A96B]">
                    Core System Modules
                  </h4>
                  <ul className="space-y-2.5">
                    {project.coreModules.map((mod) => (
                      <li
                        key={mod}
                        className="flex items-start gap-2.5 text-sm text-[#F4F2ED]/90"
                      >
                        <span className="w-1.5 h-1.5 bg-[#C7A96B] mt-2 shrink-0" />
                        <span>{mod}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-5 bg-[#202226] border border-[#C7A96B]/15 space-y-4">
                  <div className="space-y-2">
                    <h4 className="font-mono text-xs uppercase tracking-[0.22em] text-[#C7A96B]">
                      Engineering Focus
                    </h4>
                    <p className="text-sm leading-relaxed text-[#A7A7A5]">
                      {project.engineeringFocus}
                    </p>
                  </div>

                  <div className="space-y-2 pt-1">
                    <h4 className="font-mono text-xs uppercase tracking-[0.22em] text-[#C7A96B]">
                      Technology Stack
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 bg-[#17181B] border border-[#C7A96B]/20 font-mono text-xs text-[#E6D5A7]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-4 border-t border-[#C7A96B]/15">
                <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#A7A7A5]">
                  Built by MSR SOLUTIONS
                </span>
                <button
                  type="button"
                  onClick={() => {
                    const name = project.name;
                    onClose();
                    onStartSimilar(name);
                  }}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#C7A96B] text-[#101114] font-mono text-xs uppercase tracking-[0.16em] font-medium hover:bg-[#E6D5A7] transition-colors cursor-pointer"
                >
                  <span>Discuss a Similar Build</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
