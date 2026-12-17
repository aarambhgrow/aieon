'use client';

import Link from 'next/link';
import { ArrowRight, Phone, ShieldCheck, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCompany } from '../../context/CompanyContext';

export default function AboutHero() {
  const { currentCompanyId, currentCompany } = useCompany();

  const scrollToOverview = (e) => {
    e.preventDefault();
    const elem = document.getElementById('overview');
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section className="relative h-[100dvh] min-h-[600px] max-h-[1080px] w-full flex flex-col justify-between overflow-hidden bg-[#07131D] text-white pt-20 sm:pt-24 pb-4 sm:pb-6 border-b border-white/10 select-none">
      
      {/* Background Graphic with Softened Directional Illumination */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-95 transition-all duration-1000 scale-100"
          style={{ backgroundImage: 'url(/images/a-bg.png)' }}
        />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#07131D]/85 via-[#07131D]/55 to-transparent pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#07131D]/75 via-transparent to-[#07131D]/45 pointer-events-none" />
        <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] bg-[#1A4A75]/25 rounded-full blur-[140px] pointer-events-none" />
      </div>

      {/* Main Content Area - Vertically Centered */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 w-full my-auto">
        <div className="max-w-4xl text-left">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentCompanyId}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
            >
              {/* Eyebrow Badge */}
              <motion.div
                initial={{ opacity: 0, y: -25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
                className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#07131D]/80 backdrop-blur-md border border-[#F1B030]/40 text-[#F1B030] text-xs font-mono font-bold tracking-wider uppercase mb-5 sm:mb-6 shadow-xl"
              >
                <span className="w-2 h-2 rounded-full bg-[#F1B030] animate-pulse shadow-[0_0_8px_#F1B030]" />
                <span>ABOUT {currentCompany.shortName.toUpperCase()}</span>
                <span className="text-white/40">|</span>
                <span className="text-white text-[11px] font-sans font-medium">Gujarat Industrial Conglomerate</span>
              </motion.div>

              {/* H1 SEO Headline */}
              <motion.h1
                initial={{ opacity: 0, y: 35 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.35rem] font-heading font-bold uppercase tracking-tight text-white leading-[1.08] mb-4 sm:mb-5 drop-shadow-2xl"
              >
                Engineering <span className="text-[#F1B030]">Industrial Reliability</span> Across Gujarat.
              </motion.h1>

              {/* High-Impact SEO Description */}
              <motion.p
                initial={{ opacity: 0, x: -25 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
                className="text-sm sm:text-base lg:text-lg text-slate-200 leading-relaxed mb-6 sm:mb-8 max-w-2xl font-normal drop-shadow-md"
              >
                Authorized partner for Komatsu earthmoving equipment, L&amp;T machinery, ExxonMobil lubricants, Propel plants, and PROPEL EV heavy commercial transport across Gujarat.
              </motion.p>

              {/* Action Cluster */}
              <motion.div
                initial={{ opacity: 0, scale: 0.92, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3, ease: 'easeOut' }}
                className="flex flex-wrap items-center gap-4"
              >
                <a
                  href="#overview"
                  onClick={scrollToOverview}
                  className="bg-[#F1B030] hover:bg-[#ffc658] text-[#07131D] px-8 sm:px-9 py-3.5 sm:py-4 rounded-full font-heading font-bold text-xs sm:text-sm tracking-widest uppercase transition-all shadow-2xl hover:shadow-amber-500/30 flex items-center justify-center gap-2.5 cursor-pointer hover:-translate-y-0.5 active:translate-y-0"
                >
                  <span>Explore Group Dossier</span>
                  <ArrowRight className="w-4 h-4" />
                </a>

                <Link
                  href="/contact"
                  className="bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/25 text-white px-7 sm:px-8 py-3.5 sm:py-4 rounded-full font-heading font-bold text-xs sm:text-sm tracking-widest uppercase transition-all text-center hover:-translate-y-0.5 active:translate-y-0 shadow-lg"
                >
                  Consult Leadership
                </Link>

                <a
                  href={`tel:${currentCompany.contactPhone.replace(/\s+/g, '')}`}
                  className="hidden sm:inline-flex items-center gap-2.5 text-slate-200 hover:text-[#F1B030] text-xs font-mono font-bold pl-3 transition-colors"
                >
                  <div className="w-9 h-9 rounded-full bg-white/15 backdrop-blur-md flex items-center justify-center text-[#F1B030] shadow-md">
                    <Phone className="w-4 h-4" />
                  </div>
                  <span>{currentCompany.contactPhone}</span>
                </a>
              </motion.div>

              {/* Trust Badges */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="mt-6 sm:mt-8 flex flex-wrap items-center gap-4 text-xs font-mono text-slate-300"
              >
                <div className="flex items-center gap-1.5 bg-[#07131D]/80 backdrop-blur-md px-3 py-1 rounded-full border border-white/15">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  <span>ISO 9001:2015 Certified</span>
                </div>
                <span className="text-slate-400">|</span>
                <a 
                  href="#heritage" 
                  className="hover:text-[#F1B030] transition-colors flex items-center gap-1.5 bg-amber-500/10 hover:bg-amber-500/20 px-3 py-1 rounded-full border border-[#F1B030]/30 text-[#F1B030] font-bold"
                >
                  <span>38+ Years Heritage (L&amp;T Ripples Featured)</span>
                </a>
                <span className="text-slate-400 hidden md:inline">|</span>
                <span className="text-slate-300 hidden md:inline">6 Strategic Facilities</span>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Bottom Subtle Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 w-full pt-2">
        <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 pt-2 border-t border-white/10">
          <div className="hidden sm:flex items-center gap-2">
            <span className="text-[#F1B030] font-bold">ALLIANCES:</span>
            <span>KOMATSU • L&amp;T • EXXONMOBIL • PROPEL • ASCENSO • PROPEL EV</span>
          </div>

          <a
            href="#overview"
            onClick={scrollToOverview}
            className="inline-flex items-center gap-1.5 text-slate-300 hover:text-[#F1B030] transition-colors cursor-pointer ml-auto"
          >
            <span>SCROLL TO READ OVERVIEW</span>
            <ChevronDown className="w-3.5 h-3.5 animate-bounce" />
          </a>
        </div>
      </div>

    </section>
  );
}
