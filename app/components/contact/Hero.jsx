'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Phone, CheckCircle2 } from 'lucide-react';
import { useCompany } from '../../context/CompanyContext';

export default function ContactHero() {
  const { currentCompanyId, currentCompany } = useCompany();

  return (
    <section className="relative h-[100dvh] min-h-[600px] max-h-[1080px] w-full flex flex-col justify-center overflow-hidden bg-[#07131D] pt-20 sm:pt-24 pb-8 sm:pb-12 border-b border-white/10 select-none">
      
      {/* Background Contact Visual with Softened Directional Illumination */}
      <div className="absolute inset-0 z-0">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-95 transition-all duration-1000 scale-100"
          style={{ backgroundImage: `url('/images/c-bg.png')` }}
        />
        {/* Softened luminous directional gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#07131D]/85 via-[#07131D]/55 to-transparent pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#07131D]/70 via-transparent to-[#07131D]/40 pointer-events-none" />
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-[#1A4A75]/25 rounded-full blur-[140px] pointer-events-none" />
      </div>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full my-auto">
        <div className="max-w-4xl text-left">
          
          <AnimatePresence mode="wait">
            <motion.div
              key={currentCompanyId}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
            >
              {/* 1. ANIMATION FROM TOP: Eyebrow Badge drops in from top */}
              <motion.div
                initial={{ opacity: 0, y: -30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#07131D]/80 backdrop-blur-md border border-[#F1B030]/40 text-[#F1B030] text-xs font-mono font-bold tracking-wider uppercase mb-5 sm:mb-6 shadow-xl"
              >
                <span className="w-2 h-2 rounded-full bg-[#F1B030] animate-pulse shadow-[0_0_8px_#F1B030]" />
                <span>COMMERCIAL &amp; FIELD DESK // {currentCompany.shortName}</span>
                <span className="text-white/40">|</span>
                <span className="text-white text-[11px] font-sans font-medium">Direct Engineering Desk</span>
              </motion.div>

              {/* 2. ANIMATION FROM BOTTOM: Headline */}
              <motion.h1
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.5rem] font-heading font-bold uppercase tracking-tight text-white leading-[1.08] mb-4 sm:mb-5 drop-shadow-2xl"
              >
                Direct Access To <br className="hidden sm:inline" />
                <span className="text-[#F1B030]">Industrial Equipment</span> &amp; Field Support.
              </motion.h1>

              {/* 3. ANIMATION FROM LEFT: Clean Description slides in from left */}
              <motion.p
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
                className="text-sm sm:text-base lg:text-lg text-slate-200 leading-relaxed mb-6 sm:mb-8 max-w-2xl font-normal drop-shadow-md"
              >
                Connect directly with engineering heads for machinery sales, ExxonMobil lubricants, genuine spare parts, and 24/7 emergency field assistance.
              </motion.p>

              {/* 4. ANIMATION SCALE POP: High-Contrast Luxury Action Cluster */}
              <motion.div
                initial={{ opacity: 0, scale: 0.92, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3, ease: "easeOut" }}
                className="flex flex-wrap items-center gap-4"
              >
                <a
                  href={`tel:${currentCompany.contactPhone.replace(/\s+/g, '')}`}
                  className="bg-[#F1B030] hover:bg-[#ffc658] text-[#07131D] px-8 sm:px-9 py-3.5 sm:py-4 rounded-full font-heading font-bold text-xs sm:text-sm tracking-widest uppercase transition-all shadow-2xl hover:shadow-amber-500/30 flex items-center justify-center gap-2.5 cursor-pointer hover:-translate-y-0.5 active:translate-y-0"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call 24/7 Helpline: {currentCompany.contactPhone}</span>
                </a>

                <a
                  href="#quick-enquiry"
                  className="bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/25 text-white px-7 sm:px-8 py-3.5 sm:py-4 rounded-full font-heading font-bold text-xs sm:text-sm tracking-widest uppercase transition-all text-center hover:-translate-y-0.5 active:translate-y-0 shadow-lg"
                >
                  Submit Technical RFP
                </a>
              </motion.div>

              {/* Operational Status Chips */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="mt-6 sm:mt-8 flex flex-wrap items-center gap-4 text-xs font-mono text-slate-300"
              >
                <div className="flex items-center gap-1.5 bg-[#07131D]/80 backdrop-blur-md px-3 py-1 rounded-full border border-white/15">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Direct Hotline Monitored 24/7/365</span>
                </div>
                <span className="text-slate-400">|</span>
                <span className="text-[#F1B030] font-bold">Standard 4-Hour Response SLA</span>
              </motion.div>

            </motion.div>
          </AnimatePresence>

        </div>
      </div>

    </section>
  );
}
