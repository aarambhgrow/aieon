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
    <section className="py-16 lg:py-18 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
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

        {/* Clean, Modern List/Timeline Structure with Connecting Accent */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical subtle track line for desktop view */}
          <div className="hidden md:block absolute left-[39px] top-8 bottom-8 w-0.5 bg-gradient-to-b from-[#1A4A75]/20 via-[#F1B030]/40 to-[#1A4A75]/20" />

          <div className="space-y-8 md:space-y-12">
            {blocks.map((b, idx) => {
              const Icon = b.icon;
              return (
                <motion.div
                  key={b.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="relative flex flex-col md:flex-row items-start md:items-center gap-6 group"
                >
                  {/* Icon & Number Badge Node */}
                  <div className="flex items-center gap-4 md:block relative z-10">
                    <div className="w-20 h-20 rounded-md bg-slate-900 border border-slate-800 text-[#F1B030] flex flex-col items-center justify-center shadow-lg group-hover:scale-105 group-hover:border-[#F1B030]/50 transition-all duration-300 shrink-0">
                      <Icon className="w-6 h-6 mb-1" />
                      <span className="text-[10px] font-mono text-slate-400 font-bold">// 0{idx + 1}</span>
                    </div>
                  </div>

                  {/* Content Block (Clean row design instead of standard boxed card) */}
                  <div className="flex-1 bg-slate-50/70 hover:bg-slate-50 border border-slate-200/80 hover:border-slate-300 rounded-md p-6 transition-all duration-300">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                      <h3 className="text-lg lg:text-xl font-bold text-[#1A4A75]">
                        {b.title}
                      </h3>
                      <span className="self-start sm:self-auto text-[10px] font-bold tracking-widest uppercase px-2.5 py-1 rounded-full bg-white text-[#1A4A75] border border-slate-200 shadow-2xs">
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