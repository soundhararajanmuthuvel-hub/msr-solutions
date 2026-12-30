import { motion } from 'framer-motion';
import { Code2, Layers, Workflow } from 'lucide-react';
import { CAPABILITIES, type CapabilityRow } from '../data/portfolio';

function CapabilityIcon({ name }: { name: CapabilityRow['iconName'] }) {
  const cls = 'w-5 h-5 text-[#C7A96B] transition-transform duration-300 group-hover:scale-110';
  if (name === 'code') return <Code2 className={cls} strokeWidth={1.5} />;
  if (name === 'layers') return <Layers className={cls} strokeWidth={1.5} />;
  return <Workflow className={cls} strokeWidth={1.5} />;
}

export function Capabilities() {
  return (
    <section
      id="capabilities"
      className="relative bg-[#17181B] py-24 md:py-36 border-t border-[#C7A96B]/12"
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
            02 / WHAT I DO
          </span>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-[-0.03em] text-[#F4F2ED]">
            From interface to infrastructure.
          </h2>
        </motion.div>

        {/* Three Sophisticated Service Rows */}
        <div className="border-t border-[#C7A96B]/20">
          {CAPABILITIES.map((cap, idx) => (
            <motion.div
              key={cap.index}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.6,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group relative border-b border-[#C7A96B]/20 py-10 md:py-14 px-2 md:px-6 transition-colors duration-300 hover:bg-[#202226]/55"
            >
              {/* Subtle left gold indicator on hover */}
              <div
                aria-hidden="true"
                className="absolute left-0 top-0 bottom-0 w-[2px] bg-[#C7A96B] scale-y-0 group-hover:scale-y-100 transition-transform duration-300 origin-top"
              />

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Index & Icon */}
                <div className="lg:col-span-2 flex items-center gap-4">
                  <span className="font-mono text-sm tracking-[0.18em] text-[#C7A96B]">
                    {cap.index}
                  </span>
                  <div className="w-10 h-10 border border-[#C7A96B]/25 bg-[#101114] flex items-center justify-center group-hover:border-[#C7A96B]/60 transition-colors">
                    <CapabilityIcon name={cap.iconName} />
                  </div>
                </div>

                {/* Title & Subtitle */}
                <div className="lg:col-span-5 space-y-2.5">
                  <h3 className="font-display text-2xl md:text-3xl font-semibold tracking-[-0.02em] text-[#F4F2ED] group-hover:text-[#E6D5A7] transition-colors">
                    {cap.title}
                  </h3>
                  <p className="text-sm md:text-base text-[#A7A7A5] leading-relaxed max-w-md">
                    {cap.subtitle}
                  </p>
                </div>

                {/* Deliverables */}
                <div className="lg:col-span-5">
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3">
                    {cap.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2.5 text-sm text-[#F4F2ED]/85 group-hover:text-[#F4F2ED] transition-colors"
                      >
                        <span className="w-1.5 h-1.5 bg-[#C7A96B]/70 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
