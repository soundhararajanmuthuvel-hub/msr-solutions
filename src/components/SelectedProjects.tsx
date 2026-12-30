import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolio';
import { ProjectSchematic } from './ProjectSchematic';

interface SelectedProjectsProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function SelectedProjects({ onSelectProject }: SelectedProjectsProps) {
  return (
    <section
      id="work"
      className="relative bg-[#101114] py-24 md:py-36 border-t border-[#C7A96B]/12"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 md:mb-20"
        >
          <div className="space-y-4">
            <span className="font-mono text-xs uppercase tracking-[0.26em] text-[#C7A96B] block">
              01 / SELECTED BUILDS
            </span>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-[-0.03em] text-[#F4F2ED]">
              Work with a purpose.
            </h2>
          </div>
          <p className="max-w-sm text-sm md:text-base text-[#A7A7A5] leading-relaxed">
            Purpose-built software systems designed around operational clarity,
            structured data, and dependable execution.
          </p>
        </motion.div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {PROJECTS.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.65,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group bg-[#202226] gold-border-subtle gold-border-hover flex flex-col justify-between overflow-hidden"
            >
              <div>
                {/* Custom Architectural Visual Representation */}
                <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-[#C7A96B]/15 bg-[#17181B]">
                  <div className="w-full h-full transition-transform duration-700 ease-out group-hover:scale-[1.03]">
                    <ProjectSchematic type={project.schematicType} />
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-7 md:p-9 space-y-5">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-3">
                      <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#C7A96B]">
                        {project.category}
                      </p>
                      <span className="font-mono text-[10px] tracking-[0.2em] text-[#A7A7A5]">
                        PROJECT {project.index}
                      </span>
                    </div>
                    <h3 className="font-display text-2xl md:text-3xl font-semibold tracking-[-0.02em] text-[#F4F2ED] group-hover:text-[#E6D5A7] transition-colors duration-300">
                      {project.name}
                    </h3>
                  </div>

                  <p className="text-sm md:text-[15px] leading-relaxed text-[#A7A7A5]">
                    {project.description}
                  </p>

                  {/* Technology Stack */}
                  <div className="flex flex-wrap gap-2 pt-1">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 bg-[#17181B] border border-[#C7A96B]/15 font-mono text-[11px] text-[#A7A7A5] tracking-wide"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Footer / Explore Project Interaction */}
              <div className="px-7 md:px-9 pb-7 md:pb-8 pt-2">
                <div className="gold-hairline mb-5 opacity-60" />
                <button
                  id={`explore-${project.id}`}
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="w-full flex items-center justify-between text-left font-mono text-xs uppercase tracking-[0.18em] text-[#E6D5A7] hover:text-[#F4F2ED] transition-colors cursor-pointer"
                >
                  <span>Explore project</span>
                  <span className="w-8 h-8 border border-[#C7A96B]/30 flex items-center justify-center group-hover:bg-[#C7A96B] group-hover:border-[#C7A96B] group-hover:text-[#101114] transition-all duration-300">
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
