'use client';

import { motion } from 'framer-motion';

export default function JourneyMilestones() {
  return (
    <section className="relative py-20 sm:py-16 border-b border-slate-200 overflow-hidden bg-white">

      {/* Background Image — Keep */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat pointer-events-none opacity-10"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2000&auto=format&fit=crop')",
        }}
      />

      {/* Soft Overlay */}
      <div className="absolute inset-0 bg-white/20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <div className="max-w-3xl mb-12 sm:mb-16">

          <motion.div
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#1A4A75]/5 border border-[#1A4A75]/10 mb-3"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#F1B030]" />

            <span className="text-[#1A4A75] text-[10px] font-bold tracking-[0.2em] uppercase">
              Company History
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-[family-name:var(--font-manrope)] font-[800] text-2xl sm:text-3xl text-[#1A4A75] leading-[1.2] tracking-[-0.02em] mb-3"
          >
            Our Journey &{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1a4a75] via-[#DFA01F] to-[#F1B030]">
              Evolution
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-[family-name:var(--font-inter)] text-slate-600 text-[13px] sm:text-[14px] leading-relaxed"
          >
            Our company history reflects a journey of continuous growth,
            industrial expertise, and long-term partnerships.
          </motion.p>

        </div>

        {/* History Placeholder */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-md border border-slate-200 bg-white/80 backdrop-blur-sm"
        >

          {/* Accent Line */}
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-[#1A4A75] via-[#DFA01F] to-[#F1B030]" />

          <div className="px-6 py-12 sm:px-12 sm:py-16 text-center">

            <div className="mx-auto mb-5 w-12 h-12 rounded-full bg-[#1A4A75]/5 border border-[#1A4A75]/10 flex items-center justify-center">
              <svg
                className="w-5 h-5 text-[#1A4A75]"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.8}
                  d="M12 8v4l3 2m6-2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>

            <h3 className="font-[family-name:var(--font-manrope)] text-[#0F2D4A] font-[800] text-lg sm:text-xl mb-3">
              Our Story Is Being Updated
            </h3>

            <p className="max-w-xl mx-auto font-[family-name:var(--font-inter)] text-[12px] sm:text-[13px] leading-relaxed text-slate-500">
              Our company milestones and historical achievements are currently
              being finalized. Verified information will be added here once
              confirmed by the company.
            </p>

            {/* Future Timeline Indicator */}
            <div className="mt-8 flex items-center justify-center gap-3">
              <span className="w-2 h-2 rounded-full bg-[#1A4A75]" />
              <span className="w-16 sm:w-24 h-px bg-slate-200" />
              <span className="w-2 h-2 rounded-full bg-[#DFA01F]" />
              <span className="w-16 sm:w-24 h-px bg-slate-200" />
              <span className="w-2 h-2 rounded-full bg-[#F1B030]" />
            </div>

            <p className="mt-4 text-[9px] font-bold tracking-[0.2em] uppercase text-slate-400">
              Verified Milestones Coming Soon
            </p>

          </div>
        </motion.div>

      </div>
    </section>
  );
}