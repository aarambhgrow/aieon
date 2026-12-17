'use client';

import { motion } from 'framer-motion';
import { CheckCircle2, ArrowRight, ShieldCheck, FileText, Zap } from 'lucide-react';
import Link from 'next/link';

export default function PropelEV() {
  const offerings = ['Authorized EV Dealership', 'High-Speed Megawatt Charging Infrastructure', 'Complete Fleet Battery Warranty'];
  const specs = [
    { label: 'Payload Capacity', value: '60 Metric Tons Heavy Mining' },
    { label: 'Powertrain', value: 'Battery-Electric Dual Permanent Magnet' },
    { label: 'Energy Recovery', value: 'Heavy Duty Regenerative Braking' },
    { label: 'Operating Costs', value: 'Up to 60% Reduction vs Diesel' },
  ];

  return (
    <section id="propel-ev" className="py-16 lg:py-24 bg-slate-50 border-b border-slate-200 overflow-hidden scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
          
          {/* Left Content */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 order-2 lg:order-1"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-emerald-500/10 border border-emerald-500/20 text-emerald-800 text-[10px] font-mono tracking-widest uppercase mb-4 font-bold">
              <Zap className="w-3.5 h-3.5 text-emerald-600" />
              <span>AEON INFRA SOLUTIONS // ZERO-EMISSION MINING MOBILITY</span>
            </div>

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-heading font-bold uppercase tracking-tight text-[#07131D] mb-4">
              PROPEL EV <span className="text-emerald-600">60-Ton Electric Dumpers</span>
            </h2>

            <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-6 font-normal">
              Pioneering commercial clean energy in Indian mining, PROPEL EV heavy electric dump trucks deliver zero tailpipe emissions, massive instantaneous torque, regenerative power recovery on downhill hauls, and up to 60% savings in operating costs compared to diesel.
            </p>

            {/* Technical Specifications Matrix */}
            <div className="bg-white border border-slate-200/90 rounded-md p-5 mb-6 shadow-sm">
              <span className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest block mb-3">
                {"// TECHNICAL SPECIFICATION SHEET:"}
              </span>
              <div className="grid grid-cols-2 gap-3">
                {specs.map((sp, idx) => (
                  <div key={idx} className="bg-slate-50 p-3 rounded-md border border-slate-200/70 shadow-xs">
                    <span className="text-[10px] text-slate-500 font-medium block truncate uppercase tracking-wider">{sp.label}</span>
                    <span className="text-sm text-[#07131D] font-heading font-bold block truncate mt-0.5">{sp.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Core Offerings */}
            <div className="mb-7">
              <div className="flex flex-wrap gap-2">
                {offerings.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200 text-[#07131D] text-xs font-semibold shadow-xs">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    {item}
                  </div>
                ))}
              </div>
            </div>

            {/* Action Buttons - Rounded Full Signature Pills */}
            <div className="flex flex-wrap items-center gap-3">
              <Link 
                href="/contact" 
                className="bg-[#07131D] hover:bg-[#1A4A75] text-[#F1B030] px-7 py-3.5 rounded-full font-heading font-bold text-xs uppercase tracking-wider transition-all shadow-md flex items-center gap-2 group cursor-pointer hover:-translate-y-0.5"
              >
                <span>Request EV TCO Sizing</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              
              <Link 
                href="/contact" 
                className="inline-flex items-center gap-2 text-xs font-heading font-bold uppercase tracking-wider text-[#07131D] hover:text-[#D97706] px-6 py-3.5 border border-slate-300 rounded-full hover:bg-white transition-colors"
              >
                <FileText className="w-4 h-4 text-[#F1B030]" />
                <span>EV Technical Dossier</span>
              </Link>
            </div>

          </motion.div>

          {/* Right Visual Card with Real Crisp Image */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 relative order-1 lg:order-2"
          >
            <div className="relative rounded-md overflow-hidden shadow-2xl border border-slate-200 aspect-[16/11] bg-slate-100 group">
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                style={{ backgroundImage: `url('/images/service6.png')` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#07131D]/70 via-transparent to-transparent pointer-events-none" />
              
              <div className="absolute top-5 left-5">
                <span className="px-4 py-1.5 rounded-full bg-emerald-600 text-white text-xs font-mono font-bold tracking-wider uppercase backdrop-blur-md shadow-lg border border-emerald-400/30">
                  PROPEL EV Clean Mobility
                </span>
              </div>

              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between text-white">
                <div className="flex items-center gap-2 text-xs font-semibold">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>Zero Tailpipe Emissions</span>
                </div>
                <span className="text-emerald-400 text-xs font-mono font-bold">{"// SPEC-06"}</span>
              </div>
            </div>
            
            <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-emerald-500/15 rounded-full blur-3xl -z-10 pointer-events-none" />
          </motion.div>

        </div>
      </div>
    </section>
  );
}
