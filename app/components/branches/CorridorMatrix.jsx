'use client';

import { motion } from 'framer-motion';
import { Navigation, ArrowRight } from 'lucide-react';
import Link from 'next/link';

const CORRIDORS = [
  {
    num: '01',
    highway: 'NH-47',
    name: 'Central Industrial Corridor',
    route: 'Sanathal-Changodar • Ahmedabad HQ • North Gujarat',
    desc: 'Primary state artery hosting our central spares depot. Rapid mobilization of Komatsu mining excavators and L&T machinery.',
    sla: '< 2 Hours Dispatch',
    anchorHub: 'Ahmedabad Corporate HQ'
  },
  {
    num: '02',
    highway: 'NH-48',
    name: 'Golden Corridor Belt',
    route: 'Vadodara Petrochemical • Bharuch • Chikhali',
    desc: 'Western India’s manufacturing spine. Coordinates bulk ExxonMobil lubricants, fluid lab analysis, and rapid mobile service vans.',
    sla: '< 2 Hours Dispatch',
    anchorHub: 'Vadodara & Chikhali Depots'
  },
  {
    num: '03',
    highway: 'NH-53',
    name: 'Deepwater Port & Coastal Belt',
    route: 'Surat Hazira Port • Coastal Infrastructure',
    desc: 'Severe-duty marine and coastal operations. Supplies heavy wheel loaders, material handling excavators, and marine greases to Hazira port.',
    sla: '< 3 Hours Dispatch',
    anchorHub: 'Surat Regional Port Hub'
  },
  {
    num: '04',
    highway: 'NH-27',
    name: 'Saurashtra & Kutch Mining Belt',
    route: 'Rajkot Shapar • Morbi • Mundra Port • Bhuj',
    desc: 'Extreme-duty mineral corridor. Deploys PROPEL EV 60T electric dumpers, ASCENSO OTR tyres, and Propel aggregate crushing plants.',
    sla: '< 4 Hours Dispatch',
    anchorHub: 'Rajkot & Bhuj Hubs'
  },
];

export default function CorridorMatrix() {
  return (
    <section className="py-16 sm:py-24 bg-slate-50 text-slate-900 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 pb-6 border-b border-slate-200">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0B2545]/10 border border-[#0B2545]/20 text-[#0B2545] text-[10px] font-mono tracking-widest uppercase mb-3 font-bold">
              <Navigation className="w-3.5 h-3.5 text-[#D97706]" />
              <span>GUJARAT LOGISTICS ARTERIES // 4 HIGHWAY CORRIDORS</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-heading font-bold uppercase tracking-tight text-[#07131D]">
              Statewide Arteries &amp; <span className="text-[#D97706]">Logistics Corridors</span>
            </h2>
          </div>

          <p className="text-slate-600 text-xs sm:text-sm font-normal max-w-md leading-relaxed">
            Our 6 operational facilities are strategically anchored along Gujarat’s key highway corridors to guarantee rapid breakdown assistance and same-day spares dispatch.
          </p>
        </div>

        {/* 4 Corridor Matrix Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {CORRIDORS.map((corridor, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="bg-white border border-slate-200/90 rounded-md p-5 sm:p-6 shadow-xs hover:shadow-lg hover:border-[#D97706]/60 transition-all flex flex-col justify-between group"
            >
              <div>
                {/* Highway Badge */}
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-mono font-bold px-2.5 py-1 rounded bg-[#07131D] text-[#F1B030]">
                    {corridor.highway}
                  </span>

                  <span className="text-[10px] font-mono text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200 font-semibold">
                    {corridor.sla}
                  </span>
                </div>

                <h3 className="text-lg font-heading font-bold uppercase tracking-tight text-[#07131D] group-hover:text-[#D97706] transition-colors mb-1.5">
                  {corridor.name}
                </h3>

                <p className="text-[11px] font-mono text-[#D97706] mb-3">
                  {corridor.route}
                </p>

                <p className="text-xs text-slate-600 font-normal leading-relaxed mb-4">
                  {corridor.desc}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                <span className="text-slate-500 font-sans text-[11px]">
                  Anchor: <strong className="text-slate-800 font-medium">{corridor.anchorHub}</strong>
                </span>

                <Link
                  href="/contact#quick-enquiry"
                  className="text-[#D97706] group-hover:translate-x-1 transition-transform"
                  aria-label="Dispatch enquiry"
                >
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
