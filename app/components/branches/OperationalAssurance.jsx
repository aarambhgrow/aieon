'use client';

import { motion } from 'framer-motion';
import { 
  Wrench, 
  ShieldAlert, 
  Award, 
  FileCheck2, 
  PhoneCall, 
  Phone,
  CheckCircle2,
  Sparkles
} from 'lucide-react';
import Link from 'next/link';

const ACCREDITATIONS = [
  {
    icon: Award,
    title: 'ISO 9001:2015 Certification',
    subtitle: 'Quality Management System',
    description: 'Audited processes covering specialized tooling calibration, precision hydraulic rebuilds, and standardized maintenance workflows.',
    tag: 'GLOBAL ACCREDITATION',
  },
  {
    icon: Wrench,
    title: 'Authorized OEM Service Center',
    subtitle: 'Komatsu & L&T Standards',
    description: 'Factory-trained technicians utilizing OEM specialized diagnosis instruments, component dynamometers, and manufacturer rebuild manuals.',
    tag: 'MANUFACTURER BACKED',
  },
  {
    icon: ShieldAlert,
    title: 'Mobil Serv℠ Oil Analysis Lab',
    subtitle: 'ExxonMobil Predictive Testing',
    description: 'Certified oil sampling providing spectral wear analysis, contamination diagnostics, and remaining fluid life projections for heavy fleets.',
    tag: 'PREDICTIVE DIAGNOSTICS',
  },
  {
    icon: FileCheck2,
    title: 'Statewide Rapid Dispatch Protocol',
    subtitle: 'Direct Site Mobilization',
    description: 'Direct engineer routing coordinated via regional dispatch desks ensuring priority emergency support across all 33 Gujarat districts.',
    tag: 'REGIONAL COORDINATION',
  },
];

export default function OperationalAssurance() {
  return (
    <section className="py-16 sm:py-24 bg-white text-slate-900 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0B2545]/10 border border-[#0B2545]/20 text-[#0B2545] text-[10px] font-mono tracking-widest uppercase mb-3 font-bold">
            <Sparkles className="w-3.5 h-3.5 text-[#D97706]" />
            <span>OPERATIONAL ACCREDITATION &amp; WORKFLOW STANDARDS</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-heading font-bold uppercase tracking-tight text-[#07131D] mb-3">
            Certified Engineering <span className="text-[#D97706]">Compliance</span>
          </h2>

          <p className="text-slate-600 text-xs sm:text-sm md:text-base leading-relaxed font-normal max-w-2xl mx-auto">
            Rigorous quality certifications, manufacturer-backed tooling, and certified diagnostic protocols powering operations across Western India.
          </p>
        </div>

        {/* 4 Architectural Standards Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
          {ACCREDITATIONS.map((item, pIdx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={pIdx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: pIdx * 0.08 }}
                className="bg-slate-50 border border-slate-200/90 rounded-md p-6 text-left hover:bg-slate-100/80 hover:border-slate-300 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-11 h-11 rounded-md bg-[#0B2545] text-[#F1B030] flex items-center justify-center shadow-sm">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#D97706] bg-[#D97706]/10 px-2 py-0.5 rounded">
                      {item.tag}
                    </span>
                  </div>

                  <h3 className="text-base font-heading font-bold text-[#07131D] mb-1">
                    {item.title}
                  </h3>

                  <span className="text-xs font-mono font-semibold text-[#0B2545] block mb-2">
                    {item.subtitle}
                  </span>

                  <p className="text-xs text-slate-600 font-sans leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-200/70 flex items-center gap-1.5 text-[11px] font-mono font-medium text-slate-500">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Factory Protocol Standard</span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* 24/7 Breakdown Dispatch Box */}
        <div className="rounded-md bg-gradient-to-r from-[#07131D] via-[#0B2545] to-[#07131D] text-white p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 border border-white/10 shadow-xl">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-md bg-[#F1B030] text-[#07131D] flex items-center justify-center shrink-0 shadow-md">
              <PhoneCall className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <span className="inline-block text-[11px] font-mono font-bold tracking-widest uppercase text-[#F1B030] mb-1">
                EMERGENCY DISPATCH DESK // ALL 6 HUBS
              </span>
              <h3 className="text-xl sm:text-2xl font-heading font-bold text-white">
                Equipment Down? Reach Regional Technical Control
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-xl">
                Direct hotline routed to nearest on-duty engineers in Ahmedabad, Vadodara, Surat, Rajkot, Bhuj, and Chikhali.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href="tel:18004197999"
              className="bg-[#F1B030] hover:bg-[#ffc658] text-[#07131D] px-6 py-3 rounded-full font-heading font-bold text-xs uppercase tracking-wider flex items-center gap-2 transition-all shadow-lg hover:-translate-y-0.5"
            >
              <Phone className="w-4 h-4" />
              <span>1800-419-7999</span>
            </a>

            <Link
              href="/contact"
              className="bg-white/10 hover:bg-white/20 border border-white/20 text-white px-5 py-3 rounded-full font-heading font-bold text-xs uppercase tracking-wider transition-all hover:-translate-y-0.5"
            >
              Contact Support
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
}
