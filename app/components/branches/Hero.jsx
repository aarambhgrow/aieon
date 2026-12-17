'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Phone, MapPin } from 'lucide-react';
import { useCompany } from '../../context/CompanyContext';

export default function BranchesHero() {
  const { currentCompanyId, currentCompany } = useCompany();

  const STATS = [
    { value: '06', label: 'Flagship Regional Hubs', sub: 'Physical Engineering Depots' },
    { value: '33', label: 'Districts Covered', sub: '100% Gujarat Statewide Reach' },
    { value: '< 2h', label: 'Average Highway SLA', sub: 'Emergency Breakdown Dispatch' },
    { value: '99.4%', label: 'Machine Fleet Uptime', sub: 'Verified Engineering Contracts' },
  ];

  const scrollToConsole = (e) => {
    e.preventDefault();
    const elem = document.getElementById('facility-console');
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section className="relative h-[100dvh] min-h-[640px] max-h-[1080px] w-full flex flex-col justify-between overflow-hidden bg-[#07131D] text-white pt-20 sm:pt-24 pb-4 sm:pb-6 border-b border-white/10 select-none">
      
      {/* Background Regional Visual with Vibrant High Visibility */}
      <div className="absolute inset-0 z-0">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-95 transition-all duration-1000 scale-100"
          style={{ backgroundImage: "url('/images/b-bg.png')" }}
        />
        {/* Softened directional gradient - keeping the Gujarat map / b-bg image clearly and vibrantly visible */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#07131D]/85 via-[#07131D]/55 to-transparent pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#07131D]/75 via-transparent to-[#07131D]/45 pointer-events-none" />
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-[#1A4A75]/25 rounded-full blur-[140px] pointer-events-none" />
      </div>

      {/* Main Content Area - Vertically Centered */}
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
              {/* 1. Eyebrow Badge drops in from top */}
              <motion.div
                initial={{ opacity: 0, y: -25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
                className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#07131D]/80 backdrop-blur-md border border-[#F1B030]/40 text-[#F1B030] text-xs font-mono font-bold tracking-wider uppercase mb-5 sm:mb-6 shadow-xl"
              >
                <span className="w-2 h-2 rounded-full bg-[#F1B030] animate-pulse shadow-[0_0_8px_#F1B030]" />
                <span>STATEWIDE NETWORK // {currentCompany?.shortName || 'AIMS GROUP'}</span>
                <span className="text-white/40">|</span>
                <span className="text-white text-[11px] font-sans font-medium">Gujarat Infrastructure Grid</span>
              </motion.div>

              {/* 2. Main Title */}
              <motion.h1
                initial={{ opacity: 0, y: 35 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.35rem] font-heading font-bold uppercase tracking-tight text-white leading-[1.08] mb-4 sm:mb-5 drop-shadow-2xl"
              >
                Statewide Facilities &amp; <br />
                <span className="text-[#F1B030]">Field Engineering Depots</span>
              </motion.h1>

              {/* 3. Subtitle Description */}
              <motion.p
                initial={{ opacity: 0, x: -25 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
                className="text-sm sm:text-base lg:text-lg text-slate-200 leading-relaxed mb-6 sm:mb-8 max-w-2xl font-normal drop-shadow-md"
              >
                6 strategic hubs delivering OEM parts, certified engineers, and emergency dispatch along all major Gujarat industrial corridors.
              </motion.p>

              {/* 4. Action CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, scale: 0.92, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3, ease: 'easeOut' }}
                className="flex flex-wrap items-center gap-4"
              >
                <a
                  href="#facility-console"
                  onClick={scrollToConsole}
                  className="bg-[#F1B030] hover:bg-[#ffc658] text-[#07131D] px-8 sm:px-9 py-3.5 sm:py-4 rounded-full font-heading font-bold text-xs sm:text-sm tracking-widest uppercase transition-all shadow-2xl hover:shadow-amber-500/30 flex items-center justify-center gap-2.5 cursor-pointer hover:-translate-y-0.5 active:translate-y-0"
                >
                  <MapPin className="w-4 h-4" />
                  <span>Locate Nearest Branch</span>
                  <ArrowRight className="w-4 h-4" />
                </a>

                <a
                  href={`tel:${currentCompany?.contactPhone ? currentCompany.contactPhone.replace(/\s+/g, '') : '18004197999'}`}
                  className="bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/25 text-white px-7 sm:px-8 py-3.5 sm:py-4 rounded-full font-heading font-bold text-xs sm:text-sm tracking-widest uppercase transition-all text-center flex items-center justify-center gap-2.5 hover:-translate-y-0.5 active:translate-y-0 shadow-lg"
                >
                  <Phone className="w-4 h-4 text-[#F1B030]" />
                  <span>24/7 Dispatch Desk</span>
                </a>
              </motion.div>
            </motion.div>
          </AnimatePresence>

        </div>
      </div>

      {/* Bottom Live Network Telemetry Strip */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 w-full mb-2 sm:mb-4">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.4 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 p-3.5 sm:p-5 rounded-md bg-white/[0.04] border border-white/10 backdrop-blur-md shadow-2xl"
        >
          {STATS.map((stat, sIdx) => (
            <div key={sIdx} className="p-2 sm:p-3 border-l-2 border-[#F1B030]">
              <span className="text-xl sm:text-2xl lg:text-3xl font-heading font-bold text-white block">
                {stat.value}
              </span>
              <span className="text-[11px] sm:text-xs font-heading font-bold uppercase text-[#F1B030] block mt-0.5">
                {stat.label}
              </span>
              <span className="text-[10px] sm:text-[11px] text-slate-400 font-sans block mt-0.5">
                {stat.sub}
              </span>
            </div>
          ))}
        </motion.div>
      </div>

    </section>
  );
}
