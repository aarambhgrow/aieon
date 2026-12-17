'use client';

import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import Hero from '../components/services/Hero';
import LTEquipment from '../components/services/LTEquipment';
import KomatsuEquipment from '../components/services/KomatsuEquipment';
import PropelIndustries from '../components/services/PropelIndustries';
import ExxonMobilLubricants from '../components/services/ExxonMobilLubricants';
import AscensoTyres from '../components/services/AscensoTyres';
import PropelEV from '../components/services/PropelEV';
import ServiceEcosystem from '../components/services/ServiceEcosystem';
import CallToAction from '../components/layout/CTA';
import { useCompany } from '../context/CompanyContext';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

export default function ServicesPage() {
  const { currentCompanyId, currentCompany } = useCompany();

  // Determine which sections to show based on active company
  const showAimsSales = currentCompanyId === 'aims-group' || currentCompanyId === 'aims-sales';
  const showAimsCorp = currentCompanyId === 'aims-group' || currentCompanyId === 'aims-corp';
  const showAeonInfra = currentCompanyId === 'aims-group' || currentCompanyId === 'aeon-infra';

  return (
    <div className="bg-white min-h-screen text-slate-900 font-sans">
      <Header />

      <main className="min-h-screen">
        <Hero />

        {/* Informative Division Ribbon with Signature Rounded-Full Pills */}
        <section id="services-list" className="py-4 bg-[#07131D] border-b border-white/10 text-white sticky top-[72px] lg:top-[96px] z-30 shadow-2xl backdrop-blur-md bg-opacity-95 scroll-mt-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-3">
              
              <div className="flex items-center gap-2.5">
                <span className="w-2 h-2 rounded-full bg-[#F1B030] animate-pulse" />
                <span className="text-xs font-mono uppercase tracking-wider text-slate-400 font-bold">
                  Active Division:
                </span>
                <span className="text-sm font-heading font-bold uppercase tracking-wide text-white">
                  {currentCompany.name}
                </span>
                <span className="hidden sm:inline-block text-[10px] font-mono text-[#F1B030] bg-white/10 px-2.5 py-0.5 rounded-full border border-white/10">
                  {currentCompany.badge}
                </span>
              </div>

              {/* In-Page Quick Jump Links */}
              <div className="flex flex-wrap items-center justify-center gap-2 text-[11px] font-heading uppercase tracking-wider font-semibold">
                {showAimsSales && (
                  <>
                    <a href="#komatsu" className="px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-[#F1B030] hover:text-[#07131D] text-slate-200 transition-all flex items-center gap-1">
                      <span>Komatsu</span> <ArrowUpRight className="w-3 h-3" />
                    </a>
                    <a href="#lt-equipment" className="px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-[#F1B030] hover:text-[#07131D] text-slate-200 transition-all flex items-center gap-1">
                      <span>L&amp;T Road Fleet</span> <ArrowUpRight className="w-3 h-3" />
                    </a>
                  </>
                )}
                {showAimsCorp && (
                  <a href="#exxonmobil" className="px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-[#F1B030] hover:text-[#07131D] text-slate-200 transition-all flex items-center gap-1">
                    <span>ExxonMobil Fluids</span> <ArrowUpRight className="w-3 h-3" />
                  </a>
                )}
                {showAeonInfra && (
                  <>
                    <a href="#propel-industries" className="px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-[#F1B030] hover:text-[#07131D] text-slate-200 transition-all flex items-center gap-1">
                      <span>Propel Crushers</span> <ArrowUpRight className="w-3 h-3" />
                    </a>
                    <a href="#ascenso-tyres" className="px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-[#F1B030] hover:text-[#07131D] text-slate-200 transition-all flex items-center gap-1">
                      <span>ASCENSO Tyres</span> <ArrowUpRight className="w-3 h-3" />
                    </a>
                    <a href="#propel-ev" className="px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-[#F1B030] hover:text-[#07131D] text-slate-200 transition-all flex items-center gap-1">
                      <span>PROPEL EV 60T</span> <ArrowUpRight className="w-3 h-3" />
                    </a>
                  </>
                )}
              </div>

            </div>
          </div>
        </section>

        {/* Dynamic Division Content with Framer Motion AnimatePresence */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentCompanyId}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
          >
            {/* AIMS SALES AND SERVICES PVT. LTD. SECTIONS */}
            {showAimsSales && (
              <div id="aims-sales-division">
                <div className="bg-[#1A4A75] text-white py-5 px-4 text-center border-b border-white/10">
                  <span className="text-[10px] font-mono tracking-widest uppercase text-[#F1B030] font-bold block mb-1">
                    GROUP COMPANY 01 // MACHINERY DIVISION
                  </span>
                  <h2 className="text-lg sm:text-xl font-heading font-bold uppercase tracking-wider">
                    AIMS Sales &amp; Services Pvt. Ltd. — Heavy Equipment Portfolio
                  </h2>
                </div>
                <LTEquipment />
                <KomatsuEquipment />
                <ServiceEcosystem />
              </div>
            )}

            {/* AIMS CORPORATION SECTIONS */}
            {showAimsCorp && (
              <div id="aims-corp-division">
                <div className="bg-[#0F2D4A] text-white py-5 px-4 text-center border-b border-white/10">
                  <span className="text-[10px] font-mono tracking-widest uppercase text-[#F1B030] font-bold block mb-1">
                    GROUP COMPANY 02 // LUBRICANTS &amp; FLUIDS DIVISION
                  </span>
                  <h2 className="text-lg sm:text-xl font-heading font-bold uppercase tracking-wider">
                    AIMS Corporation — ExxonMobil Lubricants &amp; Engineered Fluids
                  </h2>
                </div>
                <ExxonMobilLubricants />
              </div>
            )}

            {/* AEON INFRA SOLUTIONS SECTIONS */}
            {showAeonInfra && (
              <div id="aeon-infra-division">
                <div className="bg-[#07131D] text-white py-5 px-4 text-center border-b border-white/10">
                  <span className="text-[10px] font-mono tracking-widest uppercase text-[#F1B030] font-bold block mb-1">
                    GROUP COMPANY 03 // INFRASTRUCTURE, CRUSHING &amp; EV MOBILITY
                  </span>
                  <h2 className="text-lg sm:text-xl font-heading font-bold uppercase tracking-wider">
                    AEON Infra Solutions — Crushing Plants, OTR Tyres &amp; PROPEL EV
                  </h2>
                </div>
                <PropelIndustries />
                <AscensoTyres />
                <PropelEV />
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Call to Action */}
        <CallToAction 
          badge="ENGINEERING &amp; OVERHAUL SERVICES"
          headline={<>Schedule Certified Overhauls &amp; <span className="text-[#F1B030]">Genuine Parts Dispatch</span></>}
          description="Request customized preventive maintenance contracts, hydraulic dyno calibrations, Mobil ServSM oil testing, or emergency field flying-squad deployment."
          actionText="Book Engineering Service"
          actionLink="/contact"
        />
      </main>

      <Footer />
    </div>
  );
}
