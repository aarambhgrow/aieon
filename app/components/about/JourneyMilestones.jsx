'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

// Real milestone data to be supplied by the client.
const MILESTONES = [
  { year: '2015', title: 'Foundation & Inception', description: 'Established with a core vision to revolutionize industrial manufacturing and sustainable engineering.' },
  { year: '2018', title: 'Global Market Expansion', description: 'Successfully scaled our operations internationally, establishing robust supply chains across borders.' },
  { year: '2021', title: 'Advanced Technological Shift', description: 'Integrated next-generation digital infrastructure and automated precision workflows into plant production.' },
  { year: '2024', title: 'Enterprise Milestone', description: 'Recognized as a leading corporate entity with record-breaking output and uncompromising quality standards.' },
];

export default function JourneyMilestones() {
  const hasMilestones = MILESTONES.length > 0;
  const [hoveredIndex, setHoveredIndex] = useState(null);

  return (
    <section className="relative py-20 sm:py-16 border-b border-slate-200 overflow-hidden bg-white">

      {/* Light Background Image with Very Subtle Opacity */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat pointer-events-none opacity-10"
        style={{ backgroundImage: `url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2000&auto=format&fit=crop')` }}
      />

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
              Corporate Evolution
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-[family-name:var(--font-manrope)] font-[800] text-2xl sm:text-3xl text-[#1A4A75] leading-[1.2] tracking-[-0.02em] mb-3"
          >
            Milestones That Defined Our{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1a4a75] via-[#DFA01F] to-[#F1B030]">
              Path
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-[family-name:var(--font-inter)] text-slate-600 text-[13px] sm:text-[14px] leading-relaxed"
          >
            An uninterrupted corporate blueprint mapping our breakthroughs, expansions, and operational growth over time.
          </motion.p>
        </div>

        {hasMilestones ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {MILESTONES.map((m, idx) => {
              const isHovered = hoveredIndex === idx;
              return (
                <motion.div
                  key={m.year}
                  onMouseEnter={() => setHoveredIndex(idx)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className={`relative p-6 sm:p-7 rounded-md border transition-all duration-500 flex flex-col justify-between min-h-[320px] overflow-hidden backdrop-blur-sm ${isHovered
                      ? 'bg-[#0F2D4A] border-[#0F2D4A] shadow-xl -translate-y-1.5 text-white'
                      : 'bg-white/80 border-slate-200/80 text-[#0F2D4A]'
                    }`}
                >
                  {/* Subtle Background Accent Glow */}
                  <div className={`absolute -top-10 -right-10 w-28 h-28 bg-[#F1B030]/15 rounded-full blur-xl transition-opacity duration-500 pointer-events-none ${isHovered ? 'opacity-100' : 'opacity-0'}`} />

                  {/* Top Header metadata */}
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <span className={`text-[9px] font-bold tracking-[0.2em] uppercase px-2.5 py-0.5 rounded-full transition-colors ${isHovered ? 'bg-white/10 text-[#F1B030]' : 'bg-[#1A4A75]/10 text-[#1A4A75]'
                        }`}>
                        Phase 0{idx + 1}
                      </span>

                      <span className={`font-mono text-[11px] font-bold transition-colors ${isHovered ? 'text-white/40' : 'text-slate-400'}`}>
                        // {m.year}
                      </span>
                    </div>

                    <span className={`font-[family-name:var(--font-fraunces)] text-4xl sm:text-5xl font-bold block mb-3 transition-colors ${isHovered ? 'text-[#F1B030]' : 'text-[#0F2D4A]'
                      }`}>
                      {m.year}
                    </span>

                    <h3 className={`font-[family-name:var(--font-manrope)] text-sm sm:text-base font-[800] tracking-tight mb-2 transition-colors ${isHovered ? 'text-white' : 'text-[#0F2D4A]'
                      }`}>
                      {m.title}
                    </h3>
                  </div>

                  <div>
                    <p className={`font-[family-name:var(--font-inter)] text-[12px] sm:text-[13px] leading-relaxed transition-colors mb-5 ${isHovered ? 'text-slate-300' : 'text-slate-600'
                      }`}>
                      {m.description}
                    </p>

                    <div className={`pt-3.5 border-t flex items-center justify-between transition-colors ${isHovered ? 'border-white/15' : 'border-slate-200'
                      }`}>
                      <span className={`text-[9px] font-bold tracking-widest uppercase transition-colors ${isHovered ? 'text-white/60' : 'text-slate-400'
                        }`}>
                        Record
                      </span>
                      <div className={`w-5 h-5 rounded-full flex items-center justify-center transition-all ${isHovered ? 'bg-[#F1B030] text-[#0F2D4A]' : 'bg-slate-200 text-slate-500'
                        }`}>
                        <svg className="w-2.5 h-2.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 12h14M12 5l7 7-7 7" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        ) : (
          /* Empty Placeholder State */
          <div className="py-16 bg-white/80 border border-slate-200/80 rounded-md text-center px-6 backdrop-blur-sm">
            <h3 className="font-[family-name:var(--font-manrope)] text-[#0F2D4A] font-bold text-base mb-1">
              Architectural Grid Awaiting Data
            </h3>
            <p className="text-slate-500 font-[family-name:var(--font-inter)] text-[12px] max-w-sm mx-auto">
              Milestone entries will populate this multi-column matrix automatically.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}