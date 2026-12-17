'use client';

import { motion } from 'framer-motion';
import { Network, ArrowDown, Building2, ShieldCheck, Layers3, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { useCompany } from '../../context/CompanyContext';

export default function GroupEcosystem() {
  const { currentCompanyId } = useCompany();

  const GROUP_COMPANIES = [
    {
      id: 'aims-sales',
      name: 'AIMS Sales and Services Pvt. Ltd.',
      icon: Building2,
      tag: 'DIVISION 01',
      sector: 'Heavy Machinery & Earthmoving Fleet',
      desc: 'Authorized dealership for Komatsu & L&T construction equipment, factory-certified preventive maintenance, and computerized OEM spare parts warehousing.',
      brands: 'Komatsu Earthmovers • L&T Construction Equipment',
    },
    {
      id: 'aims-corp',
      name: 'AIMS Corporation',
      icon: ShieldCheck,
      tag: 'DIVISION 02',
      sector: 'Industrial Lubricants & Fluids',
      desc: 'Authorized ExxonMobil synthetic industrial oils, heavy-duty engine lubricants, specialized greases, and Mobil ServSM predictive laboratory oil testing.',
      brands: 'ExxonMobil Industrial • Mobil DTE • Mobil Delvac',
    },
    {
      id: 'aeon-infra',
      name: 'AEON Infra Solutions',
      icon: Layers3,
      tag: 'DIVISION 03',
      sector: 'Crushing Infrastructure, Tyres & Clean EV',
      desc: 'Propel aggregate crushing and screening plants, severe-duty ASCENSO OTR tyres, and PROPEL EV 60-Ton heavy commercial battery-electric mining haulers.',
      brands: 'Propel Crushers • ASCENSO OTR Tyres • PROPEL EV',
    },
  ];

  return (
    <section id="ecosystem" className="py-16 sm:py-24 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="text-center max-w-3xl mx-auto mb-14 sm:mb-20"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-[#0B2545]/10 border border-[#0B2545]/20 text-[#0B2545] text-[10px] font-mono tracking-widest uppercase mb-4 font-bold">
            <Network className="w-3.5 h-3.5 text-[#D97706]" />
            <span>CORPORATE HIERARCHY &amp; LOGISTICS ALLIANCE</span>
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-heading font-bold uppercase tracking-tight text-[#07131D] mb-3">
            AIMS Group <span className="text-[#D97706]">Industrial Architecture</span>
          </h2>

          <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto font-normal">
            Strategic corporate holding framework uniting specialized industrial divisions across heavy equipment, industrial lubrication, aggregate infrastructure, and green commercial mobility.
          </p>
        </motion.div>

        {/* Group Structure Hierarchy */}
        <div className="max-w-5xl mx-auto flex flex-col items-center">

          {/* MAIN GROUP HOLDING CARD */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className={`w-full max-w-lg bg-[#07131D] text-white border-2 rounded-sm p-8 text-center shadow-2xl relative z-10 transition-all duration-300 ${
              currentCompanyId === 'aims-group'
                ? 'border-[#F1B030] ring-4 ring-[#F1B030]/20'
                : 'border-white/15'
            }`}
          >
            <div className="flex items-center justify-between mb-4">
              <span className="text-[10px] font-mono font-bold text-[#F1B030] tracking-widest uppercase bg-white/10 px-3 py-1 rounded-full border border-white/10">
                PARENT CONGLOMERATE // HOLDING HQ
              </span>

              {currentCompanyId === 'aims-group' && (
                <span className="inline-flex items-center gap-1.5 text-[10px] font-mono font-bold text-[#F1B030] bg-[#F1B030]/10 px-3 py-1 rounded-full border border-[#F1B030]/40">
                  <span className="w-2 h-2 rounded-full bg-[#F1B030] animate-pulse" />
                  Active Selection
                </span>
              )}
            </div>

            <h3 className="text-2xl sm:text-3xl font-heading font-bold uppercase tracking-tight mb-2 text-white">
              AIMS Group of Companies
            </h3>
            
            <p className="text-xs sm:text-sm text-slate-300 font-normal leading-relaxed mb-4">
              Apex governance coordinating statewide heavy machinery, synthetic lubricants, crushing infrastructure, and zero-emission electric mobility across 6 facilities in Gujarat.
            </p>

            <div className="pt-4 border-t border-white/15 flex items-center justify-center gap-2 text-xs text-[#F1B030] font-mono font-bold">
              <span>ISO 9001:2015 AUDITED • STATEWIDE LOGISTICS DISPATCH</span>
            </div>
          </motion.div>

          {/* Vertical Architectural Connecting Line */}
          <div className="w-0.5 h-12 bg-gradient-to-b from-[#F1B030] to-slate-300 my-1 relative">
            <ArrowDown className="w-4 h-4 text-[#F1B030] absolute -bottom-2 left-1/2 -translate-x-1/2" />
          </div>

          {/* SUBSIDIARY OPERATIONAL GRID */}
          <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-6 pt-6">
            {GROUP_COMPANIES.map((comp, idx) => {
              const Icon = comp.icon;
              const isSelected = currentCompanyId === comp.id;

              return (
                <motion.div
                  key={comp.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.15 }}
                  className={`bg-slate-50 border rounded-sm p-7 flex flex-col justify-between transition-all duration-300 relative group hover:shadow-xl ${
                    isSelected
                      ? 'border-[#D97706] ring-2 ring-[#D97706]/20 bg-amber-50/20'
                      : 'border-slate-200/90 hover:border-slate-300'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <span className="text-[10px] font-mono font-bold text-slate-500 tracking-wider uppercase bg-white px-2.5 py-1 rounded-full border border-slate-200">
                        {comp.tag}
                      </span>
                      
                      <div className="w-10 h-10 rounded-sm bg-white border border-slate-200 flex items-center justify-center text-[#07131D] group-hover:bg-[#07131D] group-hover:text-[#F1B030] transition-colors shadow-xs">
                        <Icon className="w-5 h-5" />
                      </div>
                    </div>

                    <h4 className="text-xl font-heading font-bold uppercase tracking-tight text-[#07131D] mb-2">
                      {comp.name}
                    </h4>

                    <span className="text-xs font-mono font-bold text-[#D97706] block mb-3">
                      {comp.sector}
                    </span>

                    <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-6 font-normal">
                      {comp.desc}
                    </p>
                  </div>

                  <div>
                    <div className="p-3 rounded-sm bg-white border border-slate-200/80 mb-5 text-[11px] font-mono text-slate-600">
                      <span className="text-[9px] font-bold text-slate-400 block uppercase mb-0.5">{"// AUTHORIZED DIRECT BRANDS:"}</span>
                      {comp.brands}
                    </div>

                    <Link
                      href="/services"
                      className="inline-flex items-center gap-1.5 text-xs font-heading font-bold uppercase tracking-wider text-[#07131D] hover:text-[#D97706] group-hover:translate-x-1 transition-all"
                    >
                      <span>Explore Technical Fleet</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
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
