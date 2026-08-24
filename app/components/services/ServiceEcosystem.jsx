'use client';

import { motion } from 'framer-motion';
import { ShoppingCart, Wrench, Settings } from 'lucide-react';

export default function ServiceEcosystem() {
  const blocks = [
    {
      title: 'Sales',
      description: 'Helping you select the right equipment and solution tailored specifically to your operational requirements.',
      icon: ShoppingCart,
      badge: 'Expert Guidance'
    },
    {
      title: 'Service',
      description: 'Professional technical support and maintenance focused strictly on maximizing equipment reliability and uptime.',
      icon: Wrench,
      badge: 'Dedicated Support'
    },
    {
      title: 'Spare Parts',
      description: 'Genuine, high-grade parts designed to support long-term maintenance and peak operational performance.',
      icon: Settings,
      badge: 'Authentic Quality'
    }
  ];

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-white border-b border-slate-200 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1A4A75]/5 border border-[#1A4A75]/10 mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#F1B030]" />
            <span className="text-[#1A4A75] text-[10px] font-bold tracking-widest uppercase">
              Service Ecosystem
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#1A4A75] tracking-tight">
            Support That Keeps <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1a4a75] via-[#DFA01F] to-[#F1B030]">You Moving</span>
          </h2>
        </div>

        {/* Responsive Timeline & Card Container */}
        <div className="relative max-w-4xl mx-auto">
          {/* Continuous Track Line calibrated for mobile through desktop */}
          <div className="absolute left-6 sm:left-8 md:left-[39px] top-6 bottom-6 w-0.5 bg-gradient-to-b from-[#1A4A75]/20 via-[#F1B030]/40 to-[#1A4A75]/20" />

          <div className="space-y-6 sm:space-y-8 md:space-y-12">
            {blocks.map((b, idx) => {
              const Icon = b.icon;
              return (
                <motion.div
                  key={b.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="relative flex flex-row items-start md:items-center gap-4 sm:gap-6 group"
                >
                  {/* Responsive Icon Node */}
                  <div className="relative z-10 shrink-0">
                    <div className="w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-md sm:rounded-md bg-slate-900 border border-slate-800 text-[#F1B030] flex flex-col items-center justify-center shadow-md group-hover:scale-105 group-hover:border-[#F1B030]/50 transition-all duration-300">
                      <Icon className="w-5 h-5 sm:w-6 sm:h-6 mb-0.5 sm:mb-1" />
                      <span className="text-[8px] sm:text-[10px] font-mono text-slate-400 font-bold">
                        // 0{idx + 1}
                      </span>
                    </div>
                  </div>

                  {/* Responsive Content Card */}
                  <div className="flex-1 min-w-0 bg-slate-50/70 hover:bg-slate-50 border border-slate-200/80 hover:border-slate-300 rounded-md sm:rounded-md p-4 sm:p-6 transition-all duration-300">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 sm:gap-2 mb-2">
                      <h3 className="text-base sm:text-lg lg:text-xl font-bold text-[#1A4A75] truncate">
                        {b.title}
                      </h3>
                      <span className="self-start sm:self-auto text-[9px] sm:text-[10px] font-bold tracking-widest uppercase px-2.5 py-0.5 sm:py-1 rounded-full bg-white text-[#1A4A75] border border-slate-200 shadow-2xs">
                        {b.badge}
                      </span>
                    </div>
                    <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-medium">
                      {b.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}