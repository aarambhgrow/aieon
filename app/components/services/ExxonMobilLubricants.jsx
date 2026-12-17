'use client';

import { motion } from 'framer-motion';
import { CheckCircle2, ArrowRight, ShieldCheck, FileText } from 'lucide-react';
import Link from 'next/link';

export default function ExxonMobilLubricants() {
  const offerings = ['Authorized Bulk Distribution', 'Mobil ServSM Oil Analysis', 'Custom Plant Lubrication Surveys'];
  const specs = [
    { label: 'Synthetic Range', value: 'Mobil SHC, DTE 10 Excel, Delvac' },
    { label: 'Viscosity Grades', value: 'ISO VG 32 to 680 Synthetic' },
    { label: 'Fluid Diagnostics', value: 'Laboratory Spectrometric Audits' },
    { label: 'Bulk Deliveries', value: 'Doorstep Dedicated Tankers' },
  ];

  return (
    <section id="exxonmobil" className="py-16 lg:py-24 bg-white border-b border-slate-200 overflow-hidden scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
          
          {/* Left Visual Card with Real Crisp Image */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 relative"
          >
            <div className="relative rounded-md overflow-hidden shadow-2xl border border-slate-200 aspect-[16/11] bg-slate-100 group">
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                style={{ backgroundImage: `url('/images/s4.jpg')` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#07131D]/70 via-transparent to-transparent pointer-events-none" />
              
              <div className="absolute top-5 left-5">
                <span className="px-4 py-1.5 rounded-full bg-[#07131D]/85 text-[#F1B030] text-xs font-mono font-bold tracking-wider uppercase backdrop-blur-md shadow-lg border border-white/10">
                  ExxonMobil Authorized
                </span>
              </div>

              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between text-white">
                <div className="flex items-center gap-2 text-xs font-semibold">
                  <ShieldCheck className="w-4 h-4 text-[#F1B030]" />
                  <span>Mobil ServSM Lab Certified</span>
                </div>
                <span className="text-[#F1B030] text-xs font-mono font-bold">{"// SPEC-03"}</span>
              </div>
            </div>
            
            <div className="absolute -bottom-6 -left-6 w-48 h-48 bg-[#F1B030]/15 rounded-full blur-3xl -z-10 pointer-events-none" />
          </motion.div>

          {/* Right Content */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#0B2545]/10 border border-[#0B2545]/20 text-[#0B2545] text-[10px] font-mono tracking-widest uppercase mb-4 font-bold">
              <span className="w-1.5 h-1.5 rounded-full bg-[#F1B030]" />
              <span>AIMS CORPORATION // FLUID ENGINEERING</span>
            </div>

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-heading font-bold uppercase tracking-tight text-[#07131D] mb-4">
              ExxonMobil <span className="text-[#D97706]">Industrial Lubricants &amp; Greases</span>
            </h2>

            <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-6 font-normal">
              AIMS Corporation delivers world-renowned ExxonMobil synthetic industrial oils and greases. Our fluid engineers help reduce friction, optimize component longevity, and lower operating temperatures across continuous industrial plants.
            </p>

            {/* Technical Specifications Matrix */}
            <div className="bg-slate-50 border border-slate-200/90 rounded-md p-5 mb-6">
              <span className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest block mb-3">
                {"// TECHNICAL SPECIFICATION SHEET:"}
              </span>
              <div className="grid grid-cols-2 gap-3">
                {specs.map((sp, idx) => (
                  <div key={idx} className="bg-white p-3 rounded-md border border-slate-200/70 shadow-xs">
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
                  <div key={idx} className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 border border-slate-200 text-[#07131D] text-xs font-semibold">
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
                <span>Request Oil Audit &amp; Supply</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              
              <Link 
                href="/contact" 
                className="inline-flex items-center gap-2 text-xs font-heading font-bold uppercase tracking-wider text-[#07131D] hover:text-[#D97706] px-6 py-3.5 border border-slate-300 rounded-full hover:bg-slate-50 transition-colors"
              >
                <FileText className="w-4 h-4 text-[#F1B030]" />
                <span>Lubricant Dossier</span>
              </Link>
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
}
