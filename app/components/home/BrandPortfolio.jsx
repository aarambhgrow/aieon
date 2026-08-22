'use client';

import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

export default function BrandPortfolio() {
  const brands = [
    "L&T Construction Equipment",
    "Komatsu",
    "Propel Industries",
    "ExxonMobil Lubricants",
    "ASCENSO Tyres",
    "PROPEL EV"
  ];

  return (
    <section className="py-16 sm:py-16 bg-white">
      
      {/* Background ambient lighting glow matching logo accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] sm:w-[600px] h-[150px] sm:h-[200px] bg-[#1a4a75]/5 blur-[90px] sm:blur-[120px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Modern Asymmetric Editorial Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-10 gap-6"
        >
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-[#1a4a75] text-[11px] font-semibold tracking-wide mb-3">
              <Sparkles className="w-3 h-3 text-[#F1B030]" />
              <span>Industry-Leading Ecosystem</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#1a4a75] tracking-tight leading-snug">
              Engineered by Giants. <br className="hidden sm:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1a4a75] via-[#DFA01F] to-[#F1B030]">
                Backed by Expertise.
              </span>
            </h2>
          </div>

          <div className="md:max-w-xs pb-1 border-l-2 border-[#F1B030] pl-4">
            <p className="text-[11px] sm:text-xs text-slate-500 font-medium leading-relaxed">
              Forging elite alliances with global powerhouses to deliver uncompromising heavy-duty operational performance.
            </p>
          </div>
        </motion.div>

        {/* Seamless Modern Editorial Ticker / Marquee Stream */}
        <div className="relative w-full overflow-hidden py-4 sm:py-5 bg-slate-50/70 border-y border-slate-200/85 rounded-sm">
          {/* Side Fade Gradients (Responsive width for mobile screens) */}
          <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-r from-slate-50 to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-l from-slate-50 to-transparent z-10 pointer-events-none" />

          <motion.div 
            className="flex items-center gap-8 sm:gap-10 whitespace-nowrap w-max will-change-transform"
            animate={{ x: ["0%", "-50%"] }}
            transition={{
              duration: 25,
              repeat: Infinity,
              ease: "linear"
            }}
          >
            {[...brands, ...brands, ...brands].map((brand, idx) => (
              <div 
                key={idx} 
                className="flex items-center gap-8 sm:gap-10 group cursor-default"
              >
                <span className="text-sm sm:text-base lg:text-lg font-bold tracking-tight text-slate-600 group-hover:text-[#1a4a75] transition-colors">
                  {brand}
                </span>
                <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#F1B030] shrink-0 shadow-sm" />
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}