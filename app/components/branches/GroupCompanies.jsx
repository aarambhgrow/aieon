'use client';

import { motion } from 'framer-motion';
import { Cpu, ShieldCheck, Layers, ArrowRight, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { useCompany } from '../../context/CompanyContext';

export default function GroupCompanies() {
  const { currentCompanyId } = useCompany();

  const COMPANIES = [
    {
      id: 'aims-sales',
      name: 'AIMS Sales and Services Pvt. Ltd.',
      category: 'Machinery & After-Sales Engineering',
      specialty: 'Komatsu Earthmovers, L&T Equipment & 24/7 Field Maintenance',
      desc: 'AIMS Sales and Services Pvt. Ltd. supports mining and civil contractors with authorized Komatsu & L&T machinery, certified field engineers, and 100% authentic OEM spare parts warehouses across Gujarat.',
      icon: Cpu,
      tag: '01',
      brands: 'Komatsu Equipment • L&T Construction Equipment',
      image: 'https://images.unsplash.com/photo-1541888946425-d0fbb18615f8?auto=format&fit=crop&w=1200&q=80',
    },
    {
      id: 'aims-corp',
      name: 'AIMS Corporation',
      category: 'Industrial Lubrication & Fluids',
      specialty: 'Authorized ExxonMobil Lubricants & Mobil ServSM Testing',
      desc: 'AIMS Corporation delivers ExxonMobil premium synthetic lubricants, hydraulic oils, and laboratory-certified Mobil ServSM fluid analysis to prevent catastrophic machine downtime and reduce plant friction.',
      icon: ShieldCheck,
      tag: '02',
      brands: 'ExxonMobil Lubricants • Mobil DTE • Mobil Delvac • Mobilgrease',
      image: 'https://images.unsplash.com/photo-1574689049597-7e6df3db04ef?auto=format&fit=crop&w=1200&q=80',
    },
    {
      id: 'aeon-infra',
      name: 'AEON Infra Solutions',
      category: 'Crushing Infrastructure, Tyres & Clean EV',
      specialty: 'Propel Aggregate Crushers, ASCENSO Tyres & PROPEL EV',
      desc: 'AEON Infra Solutions delivers complete static and mobile rock crushing plants, severe-terrain ASCENSO off-highway tyres, and revolutionary PROPEL EV 60-Ton battery-electric zero-emission mining haulers.',
      icon: Layers,
      tag: '03',
      brands: 'Propel Industries • ASCENSO OTR Tyres • PROPEL EV Commercial',
      image: 'https://images.unsplash.com/photo-1513828583688-c52646db42da?auto=format&fit=crop&w=1200&q=80',
    },
  ];

  return (
    <section id="companies" className="py-16 sm:py-24 bg-slate-50 border-b border-slate-200 relative overflow-hidden">
      
      {/* Background ambient lighting */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#1A4A75]/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-[#F1B030]/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 pb-6 border-b border-slate-200">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1A4A75]/10 border border-[#1A4A75]/20 text-[#1A4A75] text-[11px] font-mono tracking-widest uppercase mb-3 font-bold">
              <Sparkles className="w-3.5 h-3.5 text-[#F1B030]" />
              <span>Group Subsidiaries &amp; Ecosystem</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold text-[#0B2545] tracking-tight leading-snug">
              Three Specialized Divisions. <span className="text-[#D97706]">One Unified Standard.</span>
            </h2>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-slate-600 text-xs sm:text-sm font-normal max-w-md"
          >
            The AIMS Group of Companies brings together specialized businesses working across heavy earthmoving, lubricants, aggregate infrastructure, and green EV mobility.
          </motion.p>
        </div>

        {/* Companies Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
          {COMPANIES.map((comp, idx) => {
            const Icon = comp.icon;
            const isSelected = currentCompanyId === comp.id;

            return (
              <motion.div
                key={comp.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                whileHover={{ y: -6 }}
                className={`group bg-white rounded-sm overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300 flex flex-col justify-between border ${
                  isSelected
                    ? 'border-2 border-[#D97706] ring-4 ring-[#D97706]/15 shadow-xl'
                    : 'border-slate-200/90 hover:border-[#1A4A75]/40'
                }`}
              >
                {/* Visual Top Preview */}
                <div className="relative aspect-[16/9] overflow-hidden bg-slate-900">
                  <div 
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                    style={{ backgroundImage: `url(${comp.image})` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />

                  <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full bg-white/95 text-[#0B2545] text-[10px] font-bold uppercase tracking-wider backdrop-blur-md shadow-sm border border-slate-200/50">
                      {comp.category}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#0B2545]/85 text-[#F1B030] text-[10px] font-mono font-bold">
                      {comp.tag}
                    </span>
                  </div>

                  {isSelected && (
                    <span className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-[#F1B030] text-[#07131D] text-[10px] font-extrabold uppercase tracking-wider shadow-md">
                      Current Perspective
                    </span>
                  )}
                </div>

                {/* Body Content */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <div className="p-2 rounded-sm bg-[#1A4A75]/10 text-[#1A4A75]">
                        <Icon className="w-4 h-4 text-[#1A4A75]" />
                      </div>
                      <span className="text-[11px] font-mono font-bold text-slate-500">
                        {comp.specialty}
                      </span>
                    </div>

                    <h3 className="text-lg font-heading font-bold text-[#0B2545] group-hover:text-[#1A4A75] transition-colors mb-2 leading-snug">
                      {comp.name}
                    </h3>

                    <p className="text-xs text-slate-600 leading-relaxed mb-4">
                      {comp.desc}
                    </p>

                    <div className="p-3 bg-slate-50 rounded-sm border border-slate-100 mb-4 text-[11px] font-semibold text-slate-700">
                      <span className="text-[9px] font-mono font-bold uppercase tracking-wider text-slate-400 block mb-1">
                        FLAGSHIP BRAND ALLIANCES:
                      </span>
                      {comp.brands}
                    </div>
                  </div>

                  {/* Footer Link */}
                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-[11px] text-slate-500 font-medium">
                      OEM Dealership Standard
                    </span>

                    <Link
                      href="/services"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm text-xs font-heading font-bold uppercase tracking-wider bg-slate-100 text-slate-700 hover:bg-[#0B2545] hover:text-[#F1B030] transition-all"
                    >
                      <span>Explore Fleet</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>

              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}