"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useCompany } from "../../context/CompanyContext";

export default function Hero() {
  const { currentCompanyId, currentCompany } = useCompany();

  const getHeroSlaMetrics = () => {
    switch (currentCompanyId) {
      case "aims-sales":
        return [
          { value: "99.4%", label: "Fleet Operating Uptime" },
          { value: "< 4h", label: "Field Breakdown Response" },
          { value: "100%", label: "Genuine OEM Assemblies" },
          { value: "24/7", label: "Diagnostic Van Fleet" },
        ];
      case "aims-corp":
        return [
          { value: "100%", label: "ExxonMobil Certified" },
          { value: "< 24h", label: "Statewide Bulk Tanker Supply" },
          { value: "38%", label: "Avg Friction & Wear Reduction" },
          { value: "24/7", label: "Technical Oil Diagnostics" },
        ];
      case "aeon-infra":
        return [
          { value: "60-Ton", label: "PROPEL Heavy EV Dumpers" },
          { value: "380+", label: "Crushing Plants Engineered" },
          { value: "100%", label: "Zero-Emission Operations" },
          { value: "24/7", label: "Quarry Production Support" },
        ];
      default: // aims-group
        return [
          { value: "99.4%", label: "Guaranteed Fleet Uptime" },
          { value: "< 4h", label: "Rapid Field Dispatch Window" },
          { value: "100%", label: "OEM Factory Certified Spares" },
          { value: "24/7", label: "Statewide Emergency Support" },
        ];
    }
  };

  const heroMetrics = getHeroSlaMetrics();

  return (
    <section className="relative h-[100dvh] min-h-[640px] max-h-[1080px] w-full flex flex-col justify-between overflow-hidden bg-[#07131D] pt-20 sm:pt-24 pb-4 sm:pb-6 border-b border-white/10 select-none">
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-95 transition-all duration-1000 scale-100"
          style={{ backgroundImage: `url(/images/h-bg.png)` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#07131D]/80 via-[#07131D]/50 to-transparent pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#07131D]/60 via-transparent to-transparent pointer-events-none" />
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-[#1A4A75]/20 rounded-full blur-[140px] pointer-events-none" />
      </div>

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
              <motion.h1
                initial={{ opacity: 0, y: 35 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem] font-heading font-bold uppercase tracking-tight text-white leading-[1.08] mb-4 drop-shadow-2xl"
              >
                {currentCompany.heroTitle}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, x: -25 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
                className="text-sm sm:text-base lg:text-lg text-slate-200 leading-relaxed mb-6 max-w-2xl font-normal drop-shadow-md"
              >
                {currentCompany.heroDesc}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, scale: 0.92, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3, ease: "easeOut" }}
                className="flex flex-wrap items-center gap-4"
              >
                <Link
                  href="/services"
                  className="bg-[#F1B030] hover:bg-[#ffc658] text-[#07131D] px-8 sm:px-9 py-3.5 sm:py-4 rounded-full font-heading font-bold text-xs sm:text-sm tracking-widest uppercase transition-all shadow-2xl hover:shadow-amber-500/30 flex items-center justify-center gap-2.5 cursor-pointer hover:-translate-y-0.5 active:translate-y-0"
                >
                  <span>Explore Technical Fleet &amp; Catalog</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <Link
                  href="/contact"
                  className="bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/25 text-white px-7 sm:px-8 py-3.5 sm:py-4 rounded-full font-heading font-bold text-xs sm:text-sm tracking-widest uppercase transition-all text-center hover:-translate-y-0.5 active:translate-y-0 shadow-lg"
                >
                  Schedule Consultation
                </Link>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="mt-6 flex flex-wrap items-center gap-4 text-xs font-mono text-slate-300"
              >
                <div className="flex items-center gap-1.5 bg-[#07131D]/80 backdrop-blur-md px-3 py-1 rounded-full border border-white/15">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Statewide Gujarat Operations Active</span>
                </div>
                <span className="text-slate-400">|</span>
                <span className="text-[#F1B030] font-bold">Authorized OEM Warranty Backed</span>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full pt-4 sm:pt-6">
        <div className="pt-3 sm:pt-4 border-t border-white/15">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentCompanyId}
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-8"
            >
              {heroMetrics.map((stat, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.1 * idx }}
                  className="flex flex-col text-left"
                >
                  <span className="text-xl sm:text-2xl lg:text-3xl font-heading font-bold text-white tracking-tight drop-shadow">
                    {stat.value}
                  </span>
                  <span className="text-xs sm:text-sm text-slate-300 font-medium mt-0.5">{stat.label}</span>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
