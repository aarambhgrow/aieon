'use client';

import { motion } from 'framer-motion';
import { ArrowUpRight, Cpu, ShieldCheck, Layers } from 'lucide-react';

const COMPANIES = [
  {
    name: 'AIMS Sales & Services',
    legal: 'Pvt. Ltd.',
    category: 'Operations & Field Maintenance',
    desc: 'Heavy equipment distribution and 24/7 industrial engineering support across regional energy grids.',
    icon: Cpu,
    tag: '01'
  },
  {
    name: 'AIMS Corporation',
    legal: 'Enterprise',
    category: 'Corporate Advisory & Strategy',
    desc: 'Official client-approved core business consultation, fiscal structuring, and regulatory management.',
    icon: ShieldCheck,
    tag: '02'
  },
  {
    name: 'AEON Infra Solutions',
    legal: 'Solutions',
    category: 'Infrastructure & Engineering',
    desc: 'Next-gen structural development and high-scale civil engineering designed for future resilience.',
    icon: Layers,
    tag: '03'
  }
];

export default function GroupCompanies() {
  return (
    <section className="py-16 lg:py-20 bg-slate-950 text-white border-b border-slate-800 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Compact Modern Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6 border-b border-slate-800 pb-8">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-xl"
          >
            <span className="text-[10px] font-mono tracking-widest uppercase text-[#F1B030] block mb-2">
              // CORPORATE SYNERGY
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              A Group Built for <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-[#DFA01F] to-[#F1B030]">Growth</span>
            </h2>
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-slate-400 text-xs sm:text-sm font-light max-w-md"
          >
            Unified specialist entities orchestrating high-performance infrastructure, advisory, and industrial distribution.
          </motion.p>
        </div>

        {/* Sleek Minimalist Horizontal Row Layout (Non-clickable rows) */}
        <div className="flex flex-col divide-y divide-slate-800/80">
          {COMPANIES.map((comp, idx) => {
            const Icon = comp.icon;
            return (
              <motion.div
                key={comp.name}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="py-6 lg:py-8 group flex flex-col lg:flex-row lg:items-center justify-between gap-6 hover:bg-slate-900/40 px-4 rounded-xl transition-all"
              >
                {/* Left: Index & Name */}
                <div className="flex items-center gap-6 lg:w-1/3">
                  <span className="text-xs font-mono text-slate-500 group-hover:text-[#F1B030] transition-colors">
                    {comp.tag}
                  </span>
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400 block mb-0.5">
                      {comp.category}
                    </span>
                    <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-[#F1B030] transition-colors flex items-center gap-2">
                      {comp.name} <span className="text-xs font-normal text-slate-500 font-mono">({comp.legal})</span>
                    </h3>
                  </div>
                </div>

                {/* Middle: Description */}
                <div className="lg:w-1/2">
                  <p className="text-slate-400 text-xs sm:text-sm font-light leading-relaxed">
                    {comp.desc}
                  </p>
                </div>

                {/* Right: Icon & Arrow Action */}
                <div className="flex items-center justify-end lg:justify-end gap-4 lg:w-auto pt-4 lg:pt-0 border-t border-slate-900 lg:border-t-0">
                  <div className="w-9 h-9 rounded-lg bg-slate-900 border border-slate-800 text-[#F1B030] flex items-center justify-center group-hover:bg-[#F1B030] group-hover:text-slate-950 transition-all">
                    <Icon className="w-4 h-4" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}