import { motion } from 'framer-motion';
import { PROCESS_STEPS } from '../data/portfolio';

export function ProcessSection() {
  return (
    <section
      id="process"
      className="relative bg-[#17181B] py-24 md:py-32 border-t border-[#C7A96B]/12"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-4 mb-16 md:mb-20"
        >
          <span className="font-mono text-xs uppercase tracking-[0.26em] text-[#C7A96B] block">
            04 / HOW IT COMES TOGETHER
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-[-0.025em] text-[#F4F2ED]">
            A disciplined path from brief to production.
          </h2>
        </motion.div>

        {/* Four-Step Horizontal Process */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[#C7A96B]/20 border border-[#C7A96B]/20">
          {PROCESS_STEPS.map((step, idx) => (
            <motion.div
              key={step.index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.55,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group bg-[#17181B] hover:bg-[#202226] p-8 md:p-9 transition-colors duration-300 flex flex-col justify-between min-h-[230px]"
            >
              <div className="flex items-center justify-between mb-8">
                <span className="font-mono text-xs tracking-[0.22em] text-[#C7A96B]">
                  {step.index}
                </span>
                <span className="h-[1px] w-10 bg-[#C7A96B]/30 group-hover:w-14 group-hover:bg-[#E6D5A7] transition-all duration-300" />
              </div>

              <div className="space-y-3">
                <h3 className="font-display text-xl font-semibold tracking-[0.04em] text-[#F4F2ED] group-hover:text-[#E6D5A7] transition-colors">
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#A7A7A5]">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
