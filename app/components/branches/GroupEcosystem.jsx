'use client';

import { motion } from 'framer-motion';
import { Network, ArrowDown, Building2, Building, Layers3 } from 'lucide-react';

const GROUP_COMPANIES = [
  {
    name: 'AIMS Sales and Services Pvt. Ltd.',
    icon: Building2,
    tag: 'GROUP COMPANY',
  },
  {
    name: 'AIMS Corporation',
    icon: Building,
    tag: 'GROUP COMPANY',
  },
  {
    name: 'AEON Infra Solutions',
    icon: Layers3,
    tag: 'GROUP COMPANY',
  },
];

export default function GroupEcosystem() {
  return (
    <section className="py-12 sm:py-20 lg:py-24 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-10 sm:mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1A4A75]/5 border border-[#1A4A75]/10 mb-3">
            <Network className="w-3.5 h-3.5 text-[#1A4A75]" />

            <span className="text-[#1A4A75] text-[10px] font-bold tracking-widest uppercase">
              AIMS Group
            </span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#1A4A75] tracking-tight">
            Group{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1A4A75] via-[#DFA01F] to-[#F1B030]">
              Companies
            </span>
          </h2>

          <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed mt-3 sm:mt-4 max-w-xl mx-auto">
            A group of companies working across sales, services, infrastructure,
            and related business activities.
          </p>
        </motion.div>

        {/* Group Structure */}
        <div className="max-w-4xl mx-auto flex flex-col items-center">

          {/* Main Group Card */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="w-full sm:w-96 bg-[#1A4A75] text-white border-2 border-[#F1B030] rounded-md p-5 sm:p-6 text-center shadow-xl relative z-10"
          >
            <span className="text-[10px] font-bold text-[#F1B030] tracking-widest uppercase block mb-1.5 sm:mb-2">
              MAIN GROUP
            </span>

            <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight">
              AIMS Group of Companies
            </h3>
          </motion.div>

          {/* Connector Line & Arrow */}
          <div className="my-3 sm:my-4 text-[#F1B030] flex flex-col items-center">
            <span className="w-0.5 h-6 sm:h-8 bg-slate-300 block" />
            <ArrowDown className="w-5 h-5 text-[#1A4A75] my-1" />
            <span className="w-0.5 h-6 sm:h-8 bg-slate-300 block" />
          </div>

          {/* Companies Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 w-full">

            {GROUP_COMPANIES.map((company, index) => {
              const Icon = company.icon;

              return (
                <motion.div
                  key={company.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.1,
                  }}
                  className="bg-slate-50 border border-slate-200 rounded-md p-5 sm:p-6 text-center shadow-md hover:border-[#F1B030] hover:shadow-lg transition-all group"
                >

                  <div className="w-10 h-10 rounded-md bg-[#1A4A75] text-[#F1B030] flex items-center justify-center mx-auto mb-3 sm:mb-4 shadow-sm group-hover:scale-105 transition-transform">
                    <Icon className="w-5 h-5" />
                  </div>

                  <span className="text-[10px] font-bold text-[#1A4A75] tracking-widest uppercase block mb-1.5 sm:mb-2">
                    {company.tag}
                  </span>

                  <h4 className="font-extrabold text-[#1A4A75] text-sm sm:text-base leading-snug">
                    {company.name}
                  </h4>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}