'use client';

import { motion } from 'framer-motion';
import { ShieldCheck, Cpu, Layers, Users, Zap } from 'lucide-react';

const STEPS = [
  {
    num: '01',
    title: 'Instant Logging',
    desc: 'Backend captures specs and assigns priority ticket ID.',
    icon: Cpu,
  },
  {
    num: '02',
    title: 'Engineering Review',
    desc: 'Machinery experts evaluate layout & technical feasibility.',
    icon: Layers,
  },
  {
    num: '03',
    title: 'Direct Consultation',
    desc: 'Designated lead reaches out with customized estimates.',
    icon: Users,
  },
  {
    num: '04',
    title: 'Mobilization',
    desc: 'Finalize logistics and dispatch certified equipment.',
    icon: Zap,
  },
];

export default function EnquiryExpectations() {
  return (
    <section className="py-16 lg:py-20 bg-gradient-to-b from-slate-50 via-white to-slate-100 text-[#1A4A75] relative overflow-hidden border-b border-slate-200">
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.04] pointer-events-none bg-[radial-gradient(#1A4A75_1px,transparent_1px)] [background-size:32px_32px]"
      />
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#1A4A75]/5 rounded-full blur-[160px] pointer-events-none"
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="text-center max-w-3xl mx-auto mb-12 lg:mb-20"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1A4A75]/10 border border-[#1A4A75]/20 mb-3.5 shadow-xs"
          >
            <ShieldCheck className="w-3.5 h-3.5 text-[#F1B030]" />
            <span className="text-[10px] font-bold tracking-widest uppercase text-[#1A4A75]">
              Executive Service Pipeline
            </span>
          </motion.div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#1A4A75] tracking-tight leading-snug">
            The Precision{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1A4A75] via-[#DFA01F] to-[#F1B030]">
              Workflow
            </span>
          </h2>

          <p className="text-xs sm:text-sm font-medium text-[#64748B] mt-3 leading-relaxed max-w-xl mx-auto">
            An ultra-refined, multi-stage protocol engineered to transition your high-value industrial requirements into seamless execution.
          </p>
        </motion.div>

        <div className="max-w-5xl mx-auto">
          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute left-[31px] top-12 bottom-12 w-[2px] bg-gradient-to-b from-[#1A4A75]/20 via-[#F1B030]/40 to-[#1A4A75]/20 lg:hidden"
            />
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-8 left-16 right-16 h-[2px] bg-gradient-to-r from-slate-200 via-[#1A4A75]/30 to-slate-200 z-0"
            />
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 lg:gap-6 relative z-10">
              {STEPS.map((step, idx) => {
                const Icon = step.icon;
                return (
                  <motion.div
                    key={step.num}
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-50px' }}
                    transition={{
                      duration: 0.5,
                      delay: idx * 0.12,
                      ease: 'easeOut',
                    }}
                    whileHover={{ y: -4 }}
                    className="flex flex-row lg:flex-col items-start lg:items-center text-left lg:text-center gap-5 lg:gap-0 group"
                  >
                    {/* Step Icon & Number Badge */}
                    <div className="relative shrink-0 lg:mb-5">
                      <motion.div
                        whileHover={{ scale: 1.05 }}
                        transition={{
                          type: 'spring',
                          stiffness: 300,
                          damping: 20,
                        }}
                        className="w-16 h-16 rounded-md bg-white border border-slate-200/90 shadow-lg shadow-slate-200/50 flex items-center justify-center text-[#1A4A75] group-hover:bg-[#1A4A75] group-hover:text-[#F1B030] group-hover:border-[#1A4A75] transition-colors duration-300 relative z-10"
                      >
                        <Icon className="w-6 h-6" />
                      </motion.div>
                      <span className="absolute -bottom-2 -right-2 bg-[#1A4A75] text-[#F1B030] text-[10px] font-mono font-extrabold px-2 py-0.5 rounded-md shadow-md z-20 group-hover:bg-[#F1B030] group-hover:text-[#1A4A75] transition-colors">
                        {step.num}
                      </span>
                    </div>

                    <div className="space-y-1 pt-1 lg:pt-0">
                      <h3 className="text-sm font-extrabold text-[#1A4A75] group-hover:text-[#DFA01F] transition-colors leading-tight">
                        {step.title}
                      </h3>

                      <p className="text-[11px] sm:text-xs font-medium text-[#64748B] leading-relaxed max-w-xs">
                        {step.desc}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}