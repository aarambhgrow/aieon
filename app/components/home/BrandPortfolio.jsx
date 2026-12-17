'use client';

import { motion } from 'framer-motion';
import { Sparkles, CheckCircle2 } from 'lucide-react';
import { useCompany } from '../../context/CompanyContext';

export default function BrandPortfolio() {
  const { currentCompany } = useCompany();
  const brands = currentCompany.brands || [
    'L&T Construction Equipment',
    'Komatsu',
    'Propel Industries',
    'ExxonMobil Lubricants',
    'ASCENSO Tyres',
    'PROPEL EV',
  ];

  return (
    <section className="py-12 sm:py-16 bg-[#F8FAFC] border-b border-slate-200/80 relative overflow-hidden">
      
      {/* Background Blueprint Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000005_1px,transparent_1px),linear-gradient(to_bottom,#00000005_1px,transparent_1px)] bg-[size:3rem_3rem] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* ANIMATION FROM LEFT: Asymmetric Header slides in from Left */}
        <motion.div 
          key={`${currentCompany.id}-brand-header`}
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-10 gap-6 pb-5 border-b border-slate-200"
        >
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-[#0B2545]/10 border border-[#0B2545]/20 text-[#0B2545] text-[10px] font-mono tracking-widest uppercase mb-2.5 font-bold">
              <Sparkles className="w-3 h-3 text-[#D97706]" />
              <span>{currentCompany.shortName} {"// OEM ALLIANCES"}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-heading font-bold uppercase tracking-tight text-[#07131D] leading-tight">
              Engineered by Global Giants. <br className="hidden sm:block" />
              <span className="text-[#D97706]">Authorized Dealership &amp; Engineering Quality.</span>
            </h2>
          </div>

          <div className="md:max-w-xs pb-1 border-l-2 border-[#D97706] pl-4">
            <p className="text-[11px] sm:text-xs text-slate-600 font-medium leading-relaxed">
              Forging strategic partnerships with premier Japanese and multinational powerhouses to deliver heavy-duty operational uptime.
            </p>
          </div>
        </motion.div>

        {/* ANIMATION FROM RIGHT: Ticker Capsule slides in from Right */}
        <motion.div 
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
          className="relative w-full overflow-hidden py-4 sm:py-5 bg-[#07131D] border border-slate-800 rounded-sm shadow-xl"
        >
          {/* Side Fade Gradients */}
          <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-r from-[#07131D] to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-l from-[#07131D] to-transparent z-10 pointer-events-none" />

          <motion.div 
            key={`${currentCompany.id}-marquee`}
            className="flex items-center gap-8 sm:gap-12 whitespace-nowrap w-max will-change-transform"
            animate={{ x: ["0%", "-50%"] }}
            transition={{
              duration: 25,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            {[...brands, ...brands, ...brands, ...brands].map((brand, idx) => (
              <div 
                key={idx} 
                className="flex items-center gap-8 sm:gap-12 group cursor-default"
              >
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#F1B030] shrink-0" />
                  <span className="text-sm sm:text-base lg:text-lg font-heading font-bold tracking-wide uppercase text-white group-hover:text-[#F1B030] transition-colors">
                    {brand}
                  </span>
                </div>
                <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#F1B030] shrink-0 shadow-[0_0_6px_#F1B030]" />
              </div>
            ))}
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
}